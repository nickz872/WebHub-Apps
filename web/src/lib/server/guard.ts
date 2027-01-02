// Small protections shared by the server routes that visitors can call
// (Boreallis's chat and the forms).
//
// These are a first line of defence. Each server copy counts on its own and
// forgets on restart, so the hosting firewall and the spending limit on the
// AI account still matter.

/** True only when the request came from a page on this same website. */
export function sameSite(request: Request): boolean {
  // Browsers always send Origin on a POST, so this keeps other websites from using the route.
  let origin: string | undefined;
  try {
    origin = new URL(request.headers.get("origin") ?? "").host;
  } catch {
    return false;
  }
  return !!origin && origin === (request.headers.get("x-forwarded-host") || request.headers.get("host"));
}

/** The visitor's address as Vercel reports it. */
export const visitorIp = (request: Request) => request.headers.get("x-real-ip") || "unknown";

/** A limit per visitor per minute and per day, plus a limit for everyone per day. */
export function makeLimiter(perMinute: number, perDay: number, everyonePerDay: number) {
  const seen = new Map<string, { count: number; recent: number[] }>();
  let day = "";
  let total = 0;
  return function tooMany(ip: string, now = Date.now()): boolean {
    const today = new Date(now).toISOString().slice(0, 10);
    if (today !== day) {
      day = today;
      total = 0;
      seen.clear();
    }
    const v = seen.get(ip) ?? { count: 0, recent: [] };
    v.recent = v.recent.filter((t) => now - t < 60_000);
    if (total >= everyonePerDay || v.count >= perDay || v.recent.length >= perMinute) return true;
    v.recent.push(now);
    v.count++;
    total++;
    seen.set(ip, v);
    return false;
  };
}

export const noStore = (status: number, body: unknown) =>
  Response.json(body, { status, headers: { "Cache-Control": "no-store" } });
