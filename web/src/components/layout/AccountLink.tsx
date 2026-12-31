"use client";

// The account link in the header: "Sign in" for visitors, "My WebHub" once signed in.
// Hidden while the site doesn't offer sign-in at all.

import Link from "next/link";
import { useAccount } from "@/lib/useAccount";

export function AccountLink() {
  const account = useAccount();
  if (account.status === "unavailable") return null;

  const signedIn = account.status === "signed-in";
  return (
    <Link
      href={signedIn ? "/account/" : "/sign-in/"}
      title={signedIn ? "My WebHub" : "Sign in"}
      className="glass inline-flex items-center gap-2 whitespace-nowrap rounded-full px-4 py-2.5 text-[13px] font-semibold transition hover:-translate-y-0.5 hover:border-[#aaaaff]"
    >
      <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4 fill-none stroke-current stroke-[1.8]">
        <circle cx="12" cy="8.5" r="3.5" />
        <path d="M5 19.5c1.4-3.2 4-4.8 7-4.8s5.6 1.6 7 4.8" strokeLinecap="round" />
      </svg>
      <span className="sr-only 2xl:not-sr-only">{signedIn ? "My WebHub" : "Sign in"}</span>
    </Link>
  );
}
