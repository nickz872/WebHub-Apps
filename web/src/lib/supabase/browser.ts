// The Supabase connection used in the browser for signing in (Milestone 5).
//
// lib/supabase/client.ts is for reading the public catalogue on the server and
// never keeps a session. This one keeps the customer signed in (Supabase stores
// the session in the browser) and finishes the sign-in when they come back
// from the email link.
//
// It uses the same two public settings as the catalogue. Row-level security in
// supabase/migrations/0003_accounts.sql makes sure each customer can only
// reach their own rows, so the public key is safe here.

import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import type { Database } from "./types";

let cached: SupabaseClient<Database> | null = null;

export function getBrowserSupabase(): SupabaseClient<Database> | null {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key || typeof window === "undefined") return null;

  if (!cached) {
    cached = createClient<Database>(url, key, {
      auth: {
        persistSession: true, // stay signed in between visits
        detectSessionInUrl: true, // finish signing in when the email link brings them back
        flowType: "pkce", // the safer sign-in link flow: the link only works in the browser that asked for it
        storageKey: "webhub-auth", // kept apart from NickBot's own browser session
      },
    });
  }
  return cached;
}
