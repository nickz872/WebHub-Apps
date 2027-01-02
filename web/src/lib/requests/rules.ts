// The three forms a visitor can send, and the checks every one of them passes.
//
// The browser runs these checks so a visitor sees what to fix straight away.
// The server (app/api/requests/route.ts) runs the SAME checks again before
// saving, because anything sent from a browser can be changed.

export type RequestKind = "beta" | "project" | "support";

export type RequestFields = {
  kind: RequestKind;
  name: string;
  email: string;
  message: string; // the problem (project), what the business does (beta) or what went wrong (support)
  appSlug?: string; // which app (beta: required; support: optional)
  businessName?: string; // beta
  website?: string; // beta
  subject?: string; // support topic
  audience?: string; // project: who would use the app
  newsOptIn?: boolean; // separate from the request, unticked unless the visitor ticks it
};

export type FieldErrors = Partial<Record<keyof RequestFields, string>>;

// What comes back from the server.
export type RequestResult =
  | { ok: true; reference: string; duplicate: boolean; kind: RequestKind }
  | { ok: false; error: RequestError };

export type RequestError =
  | "invalid" // a field needs fixing
  | "too_fast" // sent within a couple of seconds of the page opening (looks like a bot)
  | "too_many" // too many forms from this connection or email for now
  | "not_connected" // the database isn't connected to this copy of the site yet
  | "failed"; // anything else: nothing was saved

export const supportTopics = [
  "A question about an app",
  "Something isn't working",
  "My account or sign-in",
  "Something else",
] as const;

const limits = { name: 200, email: 320, message: 4000, businessName: 200, website: 500, subject: 200, audience: 2000 };

const text = (v: unknown) => (typeof v === "string" ? v.trim() : "");

/** Tidies what the browser sent into plain, trimmed fields. Unknown keys are dropped. */
export function cleanFields(input: Record<string, unknown>): RequestFields | null {
  const kind = input.kind;
  if (kind !== "beta" && kind !== "project" && kind !== "support") return null;
  return {
    kind,
    name: text(input.name),
    email: text(input.email).toLowerCase(),
    message: text(input.message),
    appSlug: text(input.appSlug) || undefined,
    businessName: text(input.businessName) || undefined,
    website: text(input.website) || undefined,
    subject: text(input.subject) || undefined,
    audience: text(input.audience) || undefined,
    newsOptIn: input.newsOptIn === true,
  };
}

/** Friendly checks, each with a message that says how to fix it. Empty means all good. */
export function checkFields(f: RequestFields): FieldErrors {
  const errors: FieldErrors = {};
  const tooLong = (key: keyof typeof limits) => (f[key] ?? "").length > limits[key];

  if (f.kind === "project") {
    if (!f.message) errors.message = "Tell us a little about the problem you want to solve.";
    if (!f.audience) errors.audience = "Tell us who would use the app.";
  }
  if (f.kind === "beta") {
    if (!f.appSlug) errors.appSlug = "Choose the app you'd like to try.";
    if (!f.businessName) errors.businessName = "Add your business name.";
    if (f.website && !/^(https?:\/\/)?[^\s/]+\.[^\s]+$/i.test(f.website))
      errors.website = "Add a web address like yourbusiness.com, or leave it empty.";
    if (!f.message) errors.message = "Tell us in a sentence or two what your business does.";
  }
  if (f.kind === "support") {
    if (!f.subject || !(supportTopics as readonly string[]).includes(f.subject)) errors.subject = "Choose what you need help with.";
    if (!f.message) errors.message = "Tell us what happened, or what you'd like to know.";
  }
  if (!f.name) errors.name = "Add your name so we know who to reply to.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email)) errors.email = "Add an email address like name@example.com.";

  for (const key of Object.keys(limits) as (keyof typeof limits)[]) {
    if (!errors[key] && tooLong(key)) errors[key] = `Please keep this under ${limits[key]} characters.`;
  }
  return errors;
}
