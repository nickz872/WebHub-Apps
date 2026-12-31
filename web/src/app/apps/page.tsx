// /apps/: the whole catalogue. Milestone 4 adds filtering and launch news.

import type { Metadata } from "next";
import { ProductCard } from "@/components/ProductCard";
import { products } from "@/lib/catalogue";

export const metadata: Metadata = { title: "Our apps" };

export default function AppsPage() {
  return (
    <div className="py-16 sm:py-24">
      <p className="eyebrow">The catalogue</p>
      <h1 className="display mt-6">Our apps</h1>
      <p className="lead mt-5 max-w-[34em]">What each app does, where it stands and what to do next.</p>
      <div className="mt-12 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {products.map((product) => (
          <ProductCard key={product.slug} product={product} />
        ))}
      </div>
    </div>
  );
}
