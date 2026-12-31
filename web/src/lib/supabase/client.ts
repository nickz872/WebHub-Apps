// The Supabase connection. It needs two settings (see .env.example).
// If they are missing, getSupabase() returns null and pages fall back to
// the backup content, so the site still builds and runs without a database.

import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import type { Database } from "./types";

let cached: SupabaseClient<Database> | null = null;

// Every database read is tagged "catalogue" and kept for up to 5 minutes,
// so pages stay fast and /api/revalidate-catalogue/ can refresh them on demand.
// (These numbers match CATALOGUE_TAG and CATALOGUE_REFRESH_SECONDS in lib/catalogue.ts.)
const cachedFetch: typeof fetch = (input, init) =>
  fetch(input, { ...init, next: { tags: ["catalogue"], revalidate: 300 } });

export function getSupabase(): SupabaseClient<Database> | null {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return null;

  if (!cached) {
    cached = createClient<Database>(url, key, {
      auth: { persistSession: false }, // the website only reads public data
      global: { fetch: cachedFetch },
    });
  }
  return cached;
}

export const isSupabaseConfigured = () => getSupabase() !== null;
