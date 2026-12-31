"use client";

// The sign-in box: type an email, get a one-time link.
// The first time someone uses the link, Supabase creates their account.
// On previews (never on the live site) there's also a sample account to look around with.

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { buttonClass } from "@/components/ui/Button";
import { useAccount } from "@/lib/useAccount";
import { demoAllowed, startDemo } from "@/lib/account";

export function SignInForm() {
  const account = useAccount();
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [sending, setSending] = useState(false);
  const [sentTo, setSentTo] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    const address = email.trim();
    if (!/^\S+@\S+\.\S+$/.test(address)) {
      setError("Add an email address like name@example.com.");
      return;
    }
    if (!account.store) return;
    setSending(true);
    setError(null);
    try {
      await account.store.sendSignInLink(address);
      setSentTo(address);
    } catch (e) {
      // Supabase limits how many links one address can ask for in a short time.
      const message = e instanceof Error ? e.message : "";
      setError(
        /rate|seconds/i.test(message)
          ? "We just sent a link. Please wait a minute before asking for another."
          : "We couldn't send the link just now. Please try again in a moment.",
      );
    } finally {
      setSending(false);
    }
  }

  function tryDemo() {
    startDemo();
    router.push("/account/");
  }

  const demoButton = demoAllowed && (
    <div className="mt-8 border-t border-line-soft pt-6">
      <p className="text-sm text-mist">Preview only: look around My WebHub without signing in. Nothing is saved online.</p>
      <button type="button" onClick={tryDemo} className={`${buttonClass("glass")} mt-4`}>
        Use a sample account
      </button>
    </div>
  );

  // Already signed in
  if (account.status === "signed-in") {
    return (
      <div className="surface rounded-[28px] p-8 sm:p-10">
        <h2 className="heading">You&apos;re signed in</h2>
        <p className="lead mt-4">as {account.email}</p>
        <Link href="/account/" className={`${buttonClass("primary")} mt-8`}>
          Open My WebHub
        </Link>
      </div>
    );
  }

  // The link is on its way
  if (sentTo) {
    return (
      <div role="status" className="surface rounded-[28px] p-8 sm:p-10">
        <p className="eyebrow">Check your email</p>
        <h2 className="heading mt-5">Your link is on its way</h2>
        <p className="mt-4 max-w-[34em] leading-relaxed text-mist">
          We sent a sign-in link to <strong className="font-bold text-ink">{sentTo}</strong>. Open it on this device,
          in this browser. It works once and expires after an hour.
        </p>
        <button type="button" onClick={() => setSentTo(null)} className={`${buttonClass("glass")} mt-8`}>
          Use a different email
        </button>
      </div>
    );
  }

  // Sign-in isn't switched on (no database settings) and there's no sample account
  if (account.status === "unavailable") {
    return (
      <div className="surface rounded-[28px] p-8 sm:p-10">
        <h2 className="heading">Sign-in is coming soon</h2>
        <p className="mt-4 leading-relaxed text-mist">Please check back shortly.</p>
        {demoButton}
      </div>
    );
  }

  return (
    // data-keep-clear tells the chat button to move out of the way of this form
    <form onSubmit={submit} noValidate data-keep-clear className="surface rounded-[28px] p-8 sm:p-10">
      <label htmlFor="email" className="text-sm font-semibold text-haze">
        Email address
      </label>
      <input
        id="email"
        name="email"
        type="email"
        autoComplete="email"
        inputMode="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? "email-error" : "email-help"}
        className="field mt-3 w-full"
        placeholder="name@example.com"
      />
      {error ? (
        <p id="email-error" role="alert" className="mt-3 text-sm font-semibold text-[#f9b8fc]">
          {error}
        </p>
      ) : (
        <p id="email-help" className="mt-3 text-sm text-mist">
          We use it only to sign you in. Product news is a separate choice you can make in My WebHub.
        </p>
      )}
      <button
        type="submit"
        disabled={sending || account.status === "loading"}
        className={`${buttonClass("primary")} mt-8 disabled:opacity-60`}
      >
        {sending ? "Sending…" : "Email me a sign-in link"}
      </button>
      {demoButton}
    </form>
  );
}
