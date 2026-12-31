// The app catalogue: where every page gets its list of apps.
//
// Where the details come from:
//   1. Supabase, when it's connected. Only PUBLISHED copies can be read
//      (row-level security in supabase/migrations/0002_catalogue.sql), so a
//      draft never reaches the website.
//   2. The backup copy in catalogue-seed.ts, when no database is connected.
//
// Caching: the pages are built once and kept. They refresh every 5 minutes at
// most, or right away when /api/revalidate-catalogue/ is called after a publish.
// If the database is down when a page refreshes, the error makes Next.js keep
// serving the last good page, so visitors still see the last published version.

import { getSupabase } from "./supabase/client";
import { seedProducts } from "./catalogue-seed";

export type ReleaseStatus = "available" | "beta" | "in_development";
export type Accent = "cyan" | "violet" | "magenta";

export type Product = {
  slug: string; // used in the address, like /apps/boreallis/
  name: string;
  summary: string; // one sentence for cards
  description: string | null; // a short paragraph for the app's page
  audience: string | null; // who the app is for
  status: ReleaseStatus; // decides the one action button
  statusLabel: string | null; // the studio's own words, like "Launching soon"
  destination: string; // where the app itself lives (each app keeps its own domain)
  preview: string | null; // a real screenshot, if we have one
  previewAlt: string | null;
  privacyNote: string | null; // empty means "not written yet"
  supportUrl: string | null; // empty means the studio's contact email
  offerTerms: string | null;
  announcement: string | null; // launch news
  announcedOn: string | null; // a date like 2027-01-15
  accent: Accent; // the colour of the card's glow
};

// The tag that /api/revalidate-catalogue/ refreshes.
export const CATALOGUE_TAG = "catalogue";

// How often pages refresh on their own, in seconds, even with no publish.
export const CATALOGUE_REFRESH_SECONDS = 300;

// Turn one database row into the shape the pages use.
function fromRow(row: {
  sort_order: number;
  slug: string;
  webhub_app_versions: {
    name: string;
    summary: string;
    description: string | null;
    audience: string | null;
    status: ReleaseStatus;
    status_label: string | null;
    destination: string;
    preview_url: string | null;
    preview_alt: string | null;
    privacy_note: string | null;
    support_url: string | null;
    offer_terms: string | null;
    announcement: string | null;
    announced_on: string | null;
    accent: Accent;
  }[];
}): Product | null {
  const v = row.webhub_app_versions[0];
  if (!v) return null; // no published copy: the app stays hidden
  return {
    slug: row.slug,
    name: v.name,
    summary: v.summary,
    description: v.description,
    audience: v.audience,
    status: v.status,
    statusLabel: v.status_label,
    destination: v.destination,
    preview: v.preview_url,
    previewAlt: v.preview_alt,
    privacyNote: v.privacy_note,
    supportUrl: v.support_url,
    offerTerms: v.offer_terms,
    announcement: v.announcement,
    announcedOn: v.announced_on,
    accent: v.accent,
  };
}

// Every published app, in the studio's chosen order.
export async function getProducts(): Promise<Product[]> {
  const supabase = getSupabase();
  if (!supabase) return seedProducts;

  const { data, error } = await supabase
    .from("webhub_apps")
    .select(
      "slug, sort_order, webhub_app_versions(name, summary, description, audience, status, status_label, destination, preview_url, preview_alt, privacy_note, support_url, offer_terms, announcement, announced_on, accent)",
    )
    .eq("webhub_app_versions.state", "published")
    .order("sort_order");

  if (error || !data) {
    // While building there's no earlier page to fall back on, so use the backup copy.
    if (process.env.NEXT_PHASE === "phase-production-build") {
      console.warn("Catalogue: database not reachable during build, using the backup copy.", error?.message);
      return seedProducts;
    }
    // While the site is running, throwing keeps the last good page on screen.
    throw new Error(`Catalogue: could not read apps from Supabase (${error?.message ?? "no data"})`);
  }

  return data.map(fromRow).filter((p): p is Product => p !== null);
}

// One published app, or undefined if there's no such app (or it's still a draft).
export async function getProduct(slug: string): Promise<Product | undefined> {
  return (await getProducts()).find((p) => p.slug === slug);
}

// The one action a visitor sees on a product, chosen by its release status.
export function primaryAction(status: ReleaseStatus): string {
  if (status === "available") return "Open app";
  if (status === "beta") return "Request beta access";
  return "Get updates";
}
