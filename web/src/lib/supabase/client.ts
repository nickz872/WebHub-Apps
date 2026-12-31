// The Supabase connection. It needs two settings (see .env.example).
// If they are missing, getSupabase() returns null and pages fall back to
// placeholder content, so the site still builds and runs without a database.

import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import type { Database } from "./types";

let cached: SupabaseClient<Database> | null = null;

export function getSupabase(): SupabaseClient<Database> | null {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return null;

  if (!cached) cached = createClient<Database>(url, key);
  return cached;
}

export const isSupabaseConfigured = () => getSupabase() !== null;
