// One page per app, like /apps/webhub-hire/.
//
// Everything on this page comes from the app's PUBLISHED details in the
// catalogue (Supabase, or the backup copy in lib/catalogue-seed.ts).
// A draft app has no page: its address shows "not found" until it's published.

import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { StatusPill } from "@/components/ui/StatusPill";
import { SaveAppButtons } from "@/components/SaveAppButtons";
import { BetaRequestForm } from "@/components/forms/BetaRequestForm";
import { getProduct, getProducts, primaryAction } from "@/lib/catalogue";
import { accentColour } from "@/lib/accents";
import { site } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

// Kept and refreshed at most every 5 minutes, or right after a publish.
export const revalidate = 300;

// Build a page for every published app. An app published later gets its page
// on its first visit, without a new deployment.
export async function generateStaticParams() {
  return (await getProducts()).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const product = await getProduct((await params).slug);
  if (!product) return { title: "App not found" };
  return { title: product.name, description: product.summary };
}

const linkStyle = "font-semibold text-action underline-offset-4 hover:underline";

export default async function ProductPage({ params }: Props) {
  const product = await getProduct((await params).slug);
  if (!product) notFound();
  const accent = accentColour[product.accent];

  // Support: the app's own support page if it has one, otherwise our support form (Milestone 7).
  const support = product.supportUrl ? (
    <a href={product.supportUrl} className={linkStyle}>
      Get help with {product.name}
    </a>
  ) : (
    <>
      <Link href={`/support/?app=${product.slug}`} className={linkStyle}>
        Get help with {product.name}
      </Link>{" "}
      or write to{" "}
      <a href={`mailto:${site.contactEmail}`} className={linkStyle}>
        {site.contactEmail}
      </a>
    </>
  );

  // An app in beta takes requests right on this page, further down.
  const inBeta = product.status === "beta";

  // The small facts down the side of the page. Empty ones say plainly that they're coming.
  const facts = [
    { label: "Who it's for", value: product.audience ?? "Coming soon." },
    { label: "Where it stands", value: product.statusLabel ?? "See the label above." },
    ...(product.offerTerms ? [{ label: "The offer", value: product.offerTerms }] : []),
    {
      label: "Privacy",
      value:
        product.privacyNote ??
        "A plain summary of what this app keeps, and for how long, will appear here before launch.",
    },
    { label: "Support", value: support },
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
          <StatusPill status={product.status} label={product.statusLabel} />
          <h1 className="display mt-6">{product.name}</h1>
          <p className="lead mt-5 max-w-[30em]">{product.summary}</p>
          {product.description && (
            <p className="mt-5 max-w-[34em] text-[16px] leading-relaxed text-mist">{product.description}</p>
          )}
          <div className="mt-9">
            <Button href={inBeta ? "#beta" : product.destination}>{primaryAction(product.status)}</Button>
          </div>
          {/* Save and release alerts for signed-in customers (Milestone 5) */}
          <SaveAppButtons slug={product.slug} name={product.name} />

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
                alt={product.previewAlt ?? `${product.name} preview`}
                width={1000}
                height={797}
                className="h-full w-full animate-[float_7s_ease-in-out_infinite_alternate] object-contain mix-blend-screen"
              />
            ) : (
              <img src="/mark.svg" alt="" width={140} height={100} className="w-28 opacity-80 sm:w-36" />
            )}
          </div>
          <figcaption className="relative z-[2] px-3 pb-1 pt-4 text-sm text-mist">
            {product.preview ? product.name : "A screenshot will appear here once one is published."}
          </figcaption>
        </figure>
      </div>

      {inBeta && (
        <section id="beta" aria-labelledby="beta-title" className="mt-20 scroll-mt-24 border-t border-line-soft pt-16">
          <p className="eyebrow">Beta</p>
          <h2 id="beta-title" className="heading mt-5">
            Request beta access
          </h2>
          <p className="lead mt-4 max-w-[34em]">
            Tell us about your business. Nicolas reviews every request and replies by email.
          </p>
          <div className="mt-10 max-w-[760px]">
            <BetaRequestForm appSlug={product.slug} appName={product.name} offerTerms={product.offerTerms} />
          </div>
        </section>
      )}
    </article>
  );
}
