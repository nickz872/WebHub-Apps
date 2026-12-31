"use client";

// "Save" and "Release alerts" buttons on each app's page (Milestone 5).
// Signed out, they become one quiet link to sign in. Browsing never needs an account.

import { useEffect, useState } from "react";
import Link from "next/link";
import { buttonClass } from "@/components/ui/Button";
import { useAccount } from "@/lib/useAccount";

export function SaveAppButtons({ slug, name }: { slug: string; name: string }) {
  const account = useAccount();
  const [saved, setSaved] = useState<boolean | null>(null); // null: not known yet
  const [alerts, setAlerts] = useState<boolean | null>(null);
  const [message, setMessage] = useState<string | null>(null);

  // Once signed in, find out whether this app is already saved and has alerts on.
  useEffect(() => {
    if (account.status !== "signed-in") return;
    account.store
      .load()
      .then((d) => {
        setSaved(d.saved.includes(slug));
        setAlerts(d.alerts.includes(slug));
      })
      .catch(() => setMessage("Saving isn't available just now."));
  }, [account, slug]);

  if (account.status === "loading" || account.status === "unavailable") return null;

  if (account.status !== "signed-in") {
    return (
      <p className="mt-5 text-sm text-mist">
        <Link href="/sign-in/" className="font-semibold text-action underline-offset-4 hover:underline">
          Sign in
        </Link>{" "}
        to save {name} or get its release alerts.
      </p>
    );
  }

  const store = account.store;

  // Flip one setting: show it at once, then save; put it back if saving fails.
  async function flip(kind: "saved" | "alerts") {
    const now = kind === "saved" ? saved : alerts;
    if (now === null) return;
    const set = kind === "saved" ? setSaved : setAlerts;
    set(!now);
    try {
      await (kind === "saved" ? store.setSaved(slug, !now) : store.setAlert(slug, !now));
      setMessage(
        kind === "saved"
          ? !now ? `Saved to My WebHub.` : `Removed from My WebHub.`
          : !now ? `Release alerts on for ${name}.` : `Release alerts off for ${name}.`,
      );
    } catch {
      set(now);
      setMessage("That didn't save. Please try again.");
    }
  }

  return (
    <div className="mt-5">
      <div className="flex flex-wrap gap-3">
        <button type="button" aria-pressed={!!saved} disabled={saved === null} onClick={() => flip("saved")}
          className={`${buttonClass("glass")} disabled:opacity-60`}>
          {saved ? "Saved" : "Save"}
        </button>
        <button type="button" aria-pressed={!!alerts} disabled={alerts === null} onClick={() => flip("alerts")}
          className={`${buttonClass("glass")} disabled:opacity-60`}>
          {alerts ? "Release alerts on" : "Alert me about releases"}
        </button>
      </div>
      <p role="status" aria-live="polite" className="mt-3 min-h-5 text-sm text-mist">
        {message}
      </p>
    </div>
  );
}
