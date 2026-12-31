// /account/: My WebHub, the customer's own dashboard (Milestone 5).
//
// The page frame is built on the server with the published app list, so app
// names and links match the catalogue. Everything personal loads in the
// browser after sign-in, straight from Supabase, where row-level security
// shows each customer only their own rows.

import type { Metadata } from "next";
import { getProducts } from "@/lib/catalogue";
import { MyWebHub } from "./MyWebHub";

export const metadata: Metadata = { title: "My WebHub" };

// Refreshed with the catalogue, at most every 5 minutes.
export const revalidate = 300;

export default async function AccountPage() {
  const products = (await getProducts()).map((p) => ({
    slug: p.slug,
    name: p.name,
    summary: p.summary,
    destination: p.destination,
  }));
  return <MyWebHub products={products} />;
}
