// POST /api/revalidate-catalogue/
//
// Call this right after publishing (or restoring) an app, and the homepage,
// /apps/ and every app page show the new details on their next visit,
// instead of waiting up to 5 minutes.
//
// It needs the secret CATALOGUE_REVALIDATE_SECRET (set in Vercel), sent in the
// header "x-revalidate-secret". The founder's Control Center will call it
// (Milestone 9). Until then it can be called from a Supabase database webhook
// on the webhub_app_versions table.

import { revalidateTag } from "next/cache";
import { CATALOGUE_TAG } from "@/lib/catalogue";

export async function POST(request: Request) {
  const secret = process.env.CATALOGUE_REVALIDATE_SECRET;
  if (!secret || request.headers.get("x-revalidate-secret") !== secret) {
    return Response.json({ refreshed: false, message: "Not allowed" }, { status: 401 });
  }

  // "max": visitors see the old page for a moment while the new one is built.
  revalidateTag(CATALOGUE_TAG, "max");
  return Response.json({ refreshed: true });
}
