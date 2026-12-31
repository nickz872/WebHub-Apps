// One page per app, like /apps/webhub-hire/.
// Milestone 4 adds the real preview, audience, privacy and support details.

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { Placeholder } from "@/components/ui/Placeholder";
import { getProduct, primaryAction, products } from "@/lib/catalogue";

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

  return (
    <Placeholder title={product.name} milestone={4}>
      <p>{product.summary}</p>
      <div className="mt-8">
        <Button href={product.destination}>{primaryAction(product.status)}</Button>
      </div>
    </Placeholder>
  );
}
