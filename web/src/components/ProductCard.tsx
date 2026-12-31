// One app in the catalogue: name, one-line summary and its single action.

import Link from "next/link";
import { primaryAction, type Product } from "@/lib/catalogue";

const statusLabel = {
  available: "Available",
  beta: "In beta",
  in_development: "In development",
} as const;

export function ProductCard({ product }: { product: Product }) {
  return (
    <article className="rounded-3xl border border-line bg-glass p-6">
      <p className="text-xs font-bold uppercase tracking-[0.2em] text-highlight">{statusLabel[product.status]}</p>
      <h3 className="mt-3 text-xl font-bold text-ink">
        <Link href={`/apps/${product.slug}/`} className="hover:text-action">
          {product.name}
        </Link>
      </h3>
      <p className="mt-2 text-mist">{product.summary}</p>
      <p className="mt-4 text-sm font-semibold text-action">{primaryAction(product.status)}</p>
    </article>
  );
}
