// POST /api/requests: saves a beta request, a project enquiry or a support ticket.
//
// What it checks, in order:
//   1. The form was sent from this website.
//   2. It's small, it isn't the hidden "company" trap that only bots fill in,
//      and it wasn't sent within 2 seconds of the page opening.
//   3. This visitor hasn't sent too many forms (5 a minute, 20 a day).
//   4. Every field passes the same checks the browser ran (lib/requests/rules.ts),
//      and the app exists in the published catalogue (beta: it must be in beta).
//   5. It saves through submit_webhub_request() in Supabase, which also spots
//      duplicates and limits each email address (supabase/migrations/0004_requests.sql).
//
// Only a confirmed save returns ok with a reference number. Anything else
// returns an error, and the form tells the visitor nothing was sent.
// What visitors write is never logged.

import { cleanFields, checkFields, type RequestResult } from "@/lib/requests/rules";
import { getServerSupabase } from "@/lib/supabase/server";
import { getProducts } from "@/lib/catalogue";
import { makeLimiter, noStore, sameSite, visitorIp } from "@/lib/server/guard";

const MAX_BODY = 20_000;
const MIN_MS_ON_PAGE = 2_000;
const tooMany = makeLimiter(5, 20, 2_000);

const fail = (status: number, error: Extract<RequestResult, { ok: false }>["error"], fields?: object) =>
  noStore(status, { ok: false, error, ...(fields ? { fields } : {}) });

export async function POST(request: Request) {
  if (!sameSite(request)) return noStore(403, { ok: false, error: "failed" });

  const raw = await request.text();
  if (raw.length > MAX_BODY) return fail(413, "invalid");
  let body: Record<string, unknown>;
  try {
    body = JSON.parse(raw);
  } catch {
    return fail(400, "invalid");
  }
  if (!body || typeof body !== "object") return fail(400, "invalid");

  // The hidden trap field: people never see it, so only bots fill it in.
  if (typeof body.company === "string" && body.company.trim()) return fail(400, "invalid");
  const openedAt = Number(body.openedAt);
  if (!Number.isFinite(openedAt) || Date.now() - openedAt < MIN_MS_ON_PAGE) return fail(400, "too_fast");

  const fields = cleanFields(body);
  if (!fields) return fail(400, "invalid");
  const errors = checkFields(fields);

  // The app has to be one visitors can see. A beta request needs an app that's in beta.
  if (fields.appSlug) {
    const product = (await getProducts().catch(() => [])).find((p) => p.slug === fields.appSlug);
    if (!product) errors.appSlug = "Choose one of our apps.";
    else if (fields.kind === "beta" && product.status !== "beta") errors.appSlug = `${product.name} isn't taking beta requests.`;
  }
  if (Object.keys(errors).length) return fail(400, "invalid", errors);

  if (tooMany(visitorIp(request))) return fail(429, "too_many");

  const supabase = getServerSupabase();
  if (!supabase) return fail(503, "not_connected");

  const { data, error } = await supabase.rpc("submit_webhub_request", {
    p_kind: fields.kind,
    p_name: fields.name,
    p_email: fields.email,
    p_message: fields.message,
    p_app_slug: fields.appSlug ?? null,
    p_business_name: fields.businessName ?? null,
    p_website: fields.website ?? null,
    p_subject: fields.subject ?? null,
    p_audience: fields.audience ?? null,
    p_news_opt_in: fields.newsOptIn ?? false,
  });

  if (error) {
    if (error.code === "P0429") return fail(429, "too_many");
    // The function or table isn't there yet: same as not connected.
    if (error.code === "PGRST202" || error.code === "42883" || error.code === "42P01") return fail(503, "not_connected");
    console.error("Request not saved", error.code); // the code only, never what the visitor wrote
    return fail(502, "failed");
  }

  const row = Array.isArray(data) ? data[0] : data;
  if (!row?.reference) return fail(502, "failed");
  return noStore(200, { ok: true, reference: row.reference, duplicate: !!row.duplicate, kind: fields.kind });
}
