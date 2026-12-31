// The top bar, styled like today's header: brand on the left, navigation in the
// middle, and the glass motion and sound buttons on the right.
// On phones the navigation moves to its own row under the brand.

import Link from "next/link";
import { mainNav, site } from "@/lib/site";
import { MotionToggle } from "@/components/effects/MotionToggle";
import { SoundToggle } from "@/components/effects/SoundToggle";

export function SiteHeader() {
  return (
    <header className="relative z-20 mx-auto grid w-[min(87%,1440px)] grid-cols-[1fr_auto] items-center gap-y-3 py-5 lg:grid-cols-[1fr_auto_1fr] lg:py-7">
      <Link href="/" className="flex items-center gap-3 text-[19px] font-extrabold tracking-[-0.05em] sm:text-[23px]">
        <img src="/mark.svg" alt="" width={45} height={32} className="w-9 sm:w-[45px]" />
        <span>
          WebHub<span className="font-medium"> Apps</span>
        </span>
        <span className="sr-only">{site.name} home</span>
      </Link>

      <div className="flex items-center gap-2 justify-self-end lg:order-3">
        <MotionToggle compact />
        <SoundToggle compact />
      </div>

      <nav
        aria-label="Main"
        className="col-span-2 -mx-1 flex gap-x-6 overflow-x-auto px-1 text-sm font-semibold text-[#babaca] lg:col-span-1 lg:order-2 lg:gap-x-9"
      >
        {mainNav.map((link) => (
          <Link key={link.href} href={link.href} className="whitespace-nowrap py-2.5 transition hover:text-ink">
            {link.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
