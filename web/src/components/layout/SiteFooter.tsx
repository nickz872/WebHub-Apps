// The footer: secondary links and the founder credit.

import Link from "next/link";
import { footerNav, site } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="mx-auto mt-24 flex w-[min(87%,1440px)] flex-wrap items-center justify-between gap-4 border-t border-line py-8 text-sm text-mist">
      <p>
        © {site.name}. Created by{" "}
        <Link href={site.founderPage} className="text-ink hover:text-action">
          {site.founder}
        </Link>
        .
      </p>
      <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-2">
        {footerNav.map((link) => (
          <Link key={link.href} href={link.href} className="hover:text-ink">
            {link.label}
          </Link>
        ))}
      </nav>
    </footer>
  );
}
