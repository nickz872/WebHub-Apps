// The server's private connection to Supabase, used ONLY to save forms
// (app/api/requests/route.ts). Never import this into a page or component
// that runs in the browser.
//
// It needs the private key SUPABASE_SERVICE_ROLE_KEY (or Supabase's newer
// "secret" key, SUPABASE_SECRET_KEY) set in Vercel. Without it this returns
// null, and the forms say plainly that nothing was sent.

import { createClient, type SupabaseClient } from "@supabase/supabase-js";

let cached: SupabaseClient | null = null;

export function getServerSupabase(): SupabaseClient | null {
  if (typeof window !== "undefined") return null; // never in a browser
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_SECRET_KEY;
  if (!url || !key) return null;
  if (!cached) cached = createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } });
  return cached;
}
