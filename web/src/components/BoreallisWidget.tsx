"use client";

// Boreallis's live chat, in the corner of every page (Milestone 7).
//
// It's the same widget as today's live site (public/boreallis.js: her glowing
// orb, voice and typed chat), talking to /api/agent in this app. This component:
//   - loads the widget once, after the page is ready,
//   - lets her answer buttons move between pages without reloading, so the
//     conversation stays open,
//   - hides her in the Digital Lounge, which has no product prompts.

import { useEffect, useState } from "react";
import Script from "next/script";
import { usePathname, useRouter } from "next/navigation";

declare global {
  interface Window {
    Boreallis?: { open(): void; close(): void };
  }
}

/** Opens the chat. Any button on the site can call this ("Try her now"). */
export function openBoreallis() {
  if (window.Boreallis) return window.Boreallis.open();
  // Still loading: try again for a few seconds.
  let tries = 0;
  const timer = window.setInterval(() => {
    tries++;
    if (window.Boreallis) {
      window.clearInterval(timer);
      window.Boreallis.open();
    } else if (tries > 30) window.clearInterval(timer);
  }, 200);
}

export function BoreallisWidget() {
  const pathname = usePathname();
  const router = useRouter();
  const inLounge = pathname.startsWith("/lounge");
  const [loaded, setLoaded] = useState(false);

  // Her answer buttons point to pages on this site; move there without a reload.
  useEffect(() => {
    const go = (e: Event) => {
      const href = (e as CustomEvent<string>).detail;
      if (typeof href === "string" && /^\/(?!\/)/.test(href)) {
        e.preventDefault();
        router.push(href);
      }
    };
    window.addEventListener("boreallis-navigate", go);
    return () => window.removeEventListener("boreallis-navigate", go);
  }, [router]);

  // Out of sight in the Lounge; back everywhere else.
  useEffect(() => {
    const apply = () => {
      const host = document.querySelector<HTMLElement>("boreallis-agent");
      if (!host) return false;
      if (inLounge) window.Boreallis?.close();
      host.style.display = inLounge ? "none" : "";
      return true;
    };
    if (apply()) return;
    const timer = window.setInterval(() => apply() && window.clearInterval(timer), 300);
    return () => window.clearInterval(timer);
  }, [inLounge, loaded]);

  // A first visit straight into the Lounge doesn't load her until they leave it.
  if (inLounge && !loaded) return null;
  return <Script src="/boreallis.js" strategy="afterInteractive" onLoad={() => setLoaded(true)} />;
}
