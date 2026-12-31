"use client";

// The round chat button in the corner, where Boreallis will live (Milestone 7).
// For now it opens a preview panel only, so the look can be checked.
//
// It stays out of the way, as the brief asks:
//  - it hides while someone is typing in a form field, and
//  - it hides while anything marked data-keep-clear (forms, carousel controls)
//    is in the bottom part of the screen, where the button sits, and
//  - it doesn't appear in the Digital Lounge at all.

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

// Any button on the site can open the chat by sending this event
// (the "Try her now" button on /boreallis/ does).
export const OPEN_CHAT_EVENT = "webhub-open-chat";

export function ChatLauncher() {
  const [open, setOpen] = useState(false);
  const [typing, setTyping] = useState(false);
  const [blocked, setBlocked] = useState(false);
  const pathname = usePathname(); // re-check the page after moving to another one

  // Open when another part of the page asks.
  useEffect(() => {
    const openChat = () => setOpen(true);
    window.addEventListener(OPEN_CHAT_EVENT, openChat);
    return () => window.removeEventListener(OPEN_CHAT_EVENT, openChat);
  }, []);

  // Hide while a text field, menu or text box has focus.
  useEffect(() => {
    const isField = (el: EventTarget | null) => el instanceof HTMLElement && el.matches("input, textarea, select");
    const onFocusIn = (e: FocusEvent) => setTyping(isField(e.target));
    const onFocusOut = () => setTyping(false);
    document.addEventListener("focusin", onFocusIn);
    document.addEventListener("focusout", onFocusOut);
    return () => {
      document.removeEventListener("focusin", onFocusIn);
      document.removeEventListener("focusout", onFocusOut);
    };
  }, []);

  // Watch the bottom 18% of the screen for anything that must stay clear.
  useEffect(() => {
    const visible = new Set<Element>();
    const watcher = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.add(entry.target);
          else visible.delete(entry.target);
        }
        setBlocked(visible.size > 0);
      },
      { rootMargin: "-82% 0px 0px 0px" },
    );
    // Watch every marked element on the page, including ones that appear later
    // (for example the form coming back after "Try the form again").
    const watched = new Set<Element>();
    function scan() {
      document.querySelectorAll("[data-keep-clear]").forEach((el) => {
        if (!watched.has(el)) {
          watched.add(el);
          watcher.observe(el);
        }
      });
      // Forget elements that have left the page, so they can't keep the button hidden.
      for (const el of watched) {
        if (!el.isConnected) {
          watched.delete(el);
          visible.delete(el);
          watcher.unobserve(el);
        }
      }
      setBlocked(visible.size > 0);
    }
    scan();
    const pageChanges = new MutationObserver(scan);
    pageChanges.observe(document.body, { childList: true, subtree: true });

    return () => {
      pageChanges.disconnect();
      watcher.disconnect();
      setBlocked(false);
    };
  }, [pathname]);

  const hidden = (typing || blocked) && !open;

  // The Lounge has no product prompts, so the chat button stays out of its rooms.
  if (pathname.startsWith("/lounge")) return null;

  return (
    <div
      className={`fixed bottom-[max(16px,env(safe-area-inset-bottom))] right-4 z-40 flex flex-col items-end gap-3 transition-opacity duration-300 sm:right-6 ${
        hidden ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      {open && (
        <div
          id="chat-preview"
          role="dialog"
          aria-label="Boreallis chat preview"
          className="surface w-[min(88vw,340px)] rounded-[24px] p-5 shadow-[0_20px_60px_#00000080]"
        >
          <p className="eyebrow">Preview only</p>
          <p className="mt-3 text-[15px] leading-relaxed text-mist">
            Boreallis will answer questions here from Milestone 7. This panel shows the look.
          </p>
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="mt-4 text-sm font-semibold text-action underline-offset-4 hover:underline"
          >
            Close
          </button>
        </div>
      )}
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-controls="chat-preview"
        aria-label={open ? "Close chat preview" : "Open chat with Boreallis (preview)"}
        tabIndex={hidden ? -1 : 0}
        className="sheen grid h-14 w-14 place-items-center rounded-full bg-[linear-gradient(135deg,#4ee9ff,#629aff_45%,#aa80ff)] text-midnight shadow-[0_6px_28px_#4ee9ff40] transition hover:-translate-y-0.5"
      >
        <svg aria-hidden="true" viewBox="0 0 24 24" className="relative z-[2] h-6 w-6 fill-none stroke-current stroke-2">
          <path d="M5 18l-1.5 3.5L8 20a9 9 0 1 0-3-2z" strokeLinejoin="round" />
        </svg>
      </button>
    </div>
  );
}
