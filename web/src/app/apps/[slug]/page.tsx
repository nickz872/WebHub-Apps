// One page per app, like /apps/webhub-hire/.
//
// Milestone 2 sets the layout: a preview, who it's for, its status, privacy,
// support and one primary action. The wording is sample text until Milestone 4,
// when each product's published details come from Supabase.

import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { StatusPill } from "@/components/ui/StatusPill";
import { getProduct, primaryAction, products } from "@/lib/catalogue";
import { accentColour } from "@/lib/accents";
import { site } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

// Build a page for every app in the catalogue.
export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const product = getProduct((await params).slug);
  return { title: product?.name ?? "App not found" };
}

export default async function ProductPage({ params }: Props) {
  const product = getProduct((await params).slug);
  if (!product) notFound();
  const accent = accentColour[product.accent];

  // The small facts down the side of the page
  const facts = [
    { label: "Who it's for", value: product.audience },
    {
      label: "Privacy",
      value: "A plain summary of what this app keeps, and for how long, will appear here before launch.",
    },
    {
      label: "Support",
      value: (
        <a href={`mailto:${site.contactEmail}`} className="font-semibold text-action underline-offset-4 hover:underline">
          {site.contactEmail}
        </a>
      ),
    },
  ];

  return (
    <article style={{ "--accent": accent } as React.CSSProperties} className="py-10 sm:py-16">
      <nav aria-label="Breadcrumb" className="text-sm text-mist">
        <Link href="/apps/" className="transition hover:text-ink">
          Our apps
        </Link>
        <span aria-hidden="true" className="mx-2 text-line">
          /
        </span>
        <span aria-current="page" className="text-ink">
          {product.name}
        </span>
      </nav>

      <div className="mt-10 grid items-start gap-10 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
        {/* Words and the one action come first, above the preview on phones */}
        <div>
          <StatusPill status={product.status} />
          <h1 className="display mt-6">{product.name}</h1>
          <p className="lead mt-5 max-w-[30em]">{product.summary}</p>
          <div className="mt-9">
            <Button href={product.destination}>{primaryAction(product.status)}</Button>
          </div>

          <dl className="surface mt-12 divide-y divide-line-soft rounded-[24px]">
            {facts.map((fact) => (
              <div key={fact.label} className="grid gap-1 p-6 sm:grid-cols-[9rem_1fr] sm:gap-6">
                <dt className="text-xs font-bold uppercase tracking-[0.18em] text-haze sm:pt-1">{fact.label}</dt>
                <dd className="text-[15px] leading-relaxed text-mist">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* The preview: a real picture where we have one, otherwise a framed placeholder */}
        <figure className="chrome-edge sheen relative overflow-hidden rounded-[32px] p-3 shadow-[0_0_70px_color-mix(in_srgb,var(--accent)_16%,transparent)]">
          <div className="relative grid aspect-[5/4] place-items-center overflow-hidden rounded-[24px] bg-[radial-gradient(ellipse_at_50%_40%,color-mix(in_srgb,var(--accent)_22%,transparent),transparent_70%),#070917]">
            {product.preview ? (
              <img
                src={product.preview}
                alt={`${product.name} preview`}
                width={1000}
                height={797}
                className="h-full w-full animate-[float_7s_ease-in-out_infinite_alternate] object-contain mix-blend-screen"
              />
            ) : (
              <img src="/mark.svg" alt="" width={140} height={100} className="w-28 opacity-80 sm:w-36" />
            )}
          </div>
          <figcaption className="relative z-[2] px-3 pb-1 pt-4 text-sm text-mist">
            {product.preview ? `${product.name}` : "Screenshots arrive with the catalogue in Milestone 4."}
          </figcaption>
        </figure>
      </div>
    </article>
  );
}
