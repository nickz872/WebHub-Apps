// The top bar: brand mark on the left, main navigation in the middle.

import Link from "next/link";
import { mainNav, site } from "@/lib/site";

export function SiteHeader() {
  return (
    <header className="mx-auto flex w-[min(87%,1440px)] flex-wrap items-center justify-between gap-4 py-6">
      <Link href="/" className="flex items-center gap-3 text-xl font-extrabold tracking-tight">
        <img src="/mark.svg" alt="" width={40} height={40} />
        <span>
          WebHub<span className="font-medium"> Apps</span>
        </span>
        <span className="sr-only">{site.name} home</span>
      </Link>

      <nav aria-label="Main" className="flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold text-mist">
        {mainNav.map((link) => (
          <Link key={link.href} href={link.href} className="py-2 hover:text-ink">
            {link.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
