// The full catalogue at /apps/. Milestone 4 reads it from Supabase.

import type { Metadata } from "next";
import { ProductCard } from "@/components/ProductCard";
import { Placeholder } from "@/components/ui/Placeholder";
import { products } from "@/lib/catalogue";

export const metadata: Metadata = { title: "Our apps" };

export default function AppsPage() {
  return (
    <>
      <Placeholder title="Our apps" milestone={4}>
        Every WebHub app, with what it does, who it&apos;s for and what you can do next.
      </Placeholder>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {products.map((product) => (
          <ProductCard key={product.slug} product={product} />
        ))}
      </div>
    </>
  );
}
