// /sign-in/: sign in to My WebHub with a one-time link sent by email (Milestone 5).
// No passwords. Browsing apps and sending an enquiry never need an account.

import type { Metadata } from "next";
import { SignInForm } from "./SignInForm";

export const metadata: Metadata = { title: "Sign in" };

export default function SignInPage() {
  return (
    <div className="grid gap-12 py-16 sm:py-24 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
      <div>
        <p className="eyebrow">My WebHub</p>
        <h1 className="display mt-6">Sign in</h1>
        <p className="lead mt-6 max-w-[26em]">
          Save apps, follow releases and check on your requests. We email you a link, so there&apos;s no password to
          remember.
        </p>
        <p className="mt-6 max-w-[30em] leading-relaxed text-mist">
          You don&apos;t need an account to explore our apps or start a project.
        </p>
      </div>
      <SignInForm />
    </div>
  );
}
