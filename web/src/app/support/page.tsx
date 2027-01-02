// /support/: get help with an app, an account or anything else (Milestone 7).
// /support/?app=webhub-hire picks the app in advance (app pages link here).

import type { Metadata } from "next";
import { getProducts } from "@/lib/catalogue";
import { site } from "@/lib/site";
import { SupportForm } from "@/components/forms/SupportForm";
import { AskBoreallis } from "@/components/AskBoreallis";

export const metadata: Metadata = { title: "Get help" };

type Props = { searchParams: Promise<{ app?: string }> };

export default async function SupportPage({ searchParams }: Props) {
  const [{ app }, products] = await Promise.all([searchParams, getProducts()]);
  return (
    <div className="grid gap-12 py-16 sm:py-24 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
      <div>
        <p className="eyebrow">Support</p>
        <h1 className="display mt-6">Get help</h1>
        <p className="lead mt-6 max-w-[26em]">
          Tell us what you need and you&apos;ll get a reference number. Nicolas replies by email.
        </p>
        <p className="mt-6 max-w-[30em] leading-relaxed text-mist">
          For a quick question about our apps, Boreallis can answer right away. <AskBoreallis />
        </p>
        <p className="mt-4 max-w-[30em] leading-relaxed text-mist">
          You can also write to{" "}
          <a href={`mailto:${site.contactEmail}`} className="font-semibold text-action underline-offset-4 hover:underline">
            {site.contactEmail}
          </a>
          .
        </p>
      </div>
      <SupportForm apps={products.map((p) => ({ slug: p.slug, name: p.name }))} initialApp={app} />
    </div>
  );
}
