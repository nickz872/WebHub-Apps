// The top bar, styled like today's header: brand on the left, navigation in the
// middle, and the glass account, motion and sound buttons on the right.
// On phones the navigation moves to its own row under the brand.

import Link from "next/link";
import { site } from "@/lib/site";
import { MainNav } from "./MainNav";
import { MotionToggle } from "@/components/effects/MotionToggle";
import { SoundToggle } from "@/components/effects/SoundToggle";
import { AccountLink } from "./AccountLink";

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
        <AccountLink />
        <MotionToggle compact />
        <SoundToggle compact />
      </div>

      <MainNav />
    </header>
  );
}
