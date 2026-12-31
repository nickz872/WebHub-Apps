// /apps/: the whole catalogue, plus launch news.
// Everything here comes from the published catalogue (Supabase, or the backup copy).

import type { Metadata } from "next";
import Link from "next/link";
import { ProductCard } from "@/components/ProductCard";
import { getProducts } from "@/lib/catalogue";

export const metadata: Metadata = { title: "Our apps" };

// Kept and refreshed at most every 5 minutes, or right after a publish.
export const revalidate = 300;

// Show a date like "January 15, 2027", without shifting it by time zone.
function formatDate(isoDate: string) {
  return new Date(`${isoDate}T12:00:00Z`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}

export default async function AppsPage() {
  const products = await getProducts();
  const news = products.filter((p) => p.announcement);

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

      {/* Launch news: any app with an announcement in its published details */}
      {news.length > 0 && (
        <section aria-labelledby="news-title" className="mt-20">
          <h2 id="news-title" className="heading">
            Launch news
          </h2>
          <ul className="mt-8 grid gap-4">
            {news.map((p) => (
              <li key={p.slug} className="surface rounded-[24px] p-6 sm:p-7">
                {p.announcedOn && (
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-haze">
                    <time dateTime={p.announcedOn}>{formatDate(p.announcedOn)}</time>
                  </p>
                )}
                <p className="mt-2 text-[17px] leading-relaxed text-ink">{p.announcement}</p>
                <Link
                  href={`/apps/${p.slug}/`}
                  className="mt-3 inline-block text-[15px] font-semibold text-action underline-offset-4 hover:underline"
                >
                  About {p.name}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
