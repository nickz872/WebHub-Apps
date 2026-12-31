// One app in the catalogue, styled like the project cards on today's homepage:
// a dark glass card with a soft coloured glow, its status, a summary and one action.

import Link from "next/link";
import { primaryAction, type Product } from "@/lib/catalogue";
import { accentColour } from "@/lib/accents";
import { StatusPill } from "@/components/ui/StatusPill";

export function ProductCard({ product }: { product: Product }) {
  const accent = accentColour[product.accent];

  return (
    <article
      style={{ "--accent": accent } as React.CSSProperties}
      className="group relative flex flex-col rounded-[24px] border border-[#b8caff35] bg-[radial-gradient(ellipse_at_12%_0%,color-mix(in_srgb,var(--accent)_14%,transparent),transparent_65%),#101224] p-7 transition duration-300 focus-within:border-[var(--accent)] hover:border-[var(--accent)] hover:shadow-[0_0_28px_color-mix(in_srgb,var(--accent)_14%,transparent)] sm:p-8"
    >
      <StatusPill status={product.status} label={product.statusLabel} />
      <h3 className="mt-6 text-[22px] font-bold tracking-[-0.04em] text-ink">
        {/* The whole card is clickable through this link's ::after layer. */}
        <Link href={`/apps/${product.slug}/`} className="outline-none after:absolute after:inset-0 after:rounded-[24px] focus-visible:after:outline focus-visible:after:outline-2 focus-visible:after:outline-offset-4 focus-visible:after:outline-action">
          {product.name}
        </Link>
      </h3>
      <p className="mt-3 mb-8 text-[15px] leading-relaxed text-mist">{product.summary}</p>
      <p className="mt-auto inline-flex items-center gap-2 text-[15px] font-semibold text-[var(--accent)]">
        {primaryAction(product.status)}
        <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4 fill-none stroke-current stroke-2 transition group-hover:translate-x-1">
          <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </p>
    </article>
  );
}
