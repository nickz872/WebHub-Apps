"use client";

// One switch for motion across the whole site.
//
// Motion is "still" when either:
//  - the visitor's device asks for reduced motion, or
//  - they pressed the motion button in the header (we remember that choice).
//
// Still mode sets data-motion="still" on <html>; globals.css then stops every
// CSS animation, and our canvas effects check useStill() and draw one still frame.

import { useSyncExternalStore } from "react";

import { MOTION_STORAGE_KEY as STORAGE_KEY } from "./motionBoot";
const CHANGE_EVENT = "webhub-motion-change";

function deviceWantsLessMotion(): boolean {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function visitorChoseStill(): boolean {
  return document.documentElement.dataset.motion === "still";
}

/** True when animations should stop. Safe to call only in the browser. */
export function isStill(): boolean {
  return deviceWantsLessMotion() || visitorChoseStill();
}

/** The visitor's own choice from the header button. */
export function setVisitorStill(still: boolean) {
  if (still) document.documentElement.dataset.motion = "still";
  else delete document.documentElement.dataset.motion;
  try {
    localStorage.setItem(STORAGE_KEY, still ? "still" : "moving");
  } catch {
    // Private browsing can block storage. The choice still works for this visit.
  }
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

function subscribe(onChange: () => void) {
  const query = window.matchMedia("(prefers-reduced-motion: reduce)");
  query.addEventListener("change", onChange);
  window.addEventListener(CHANGE_EVENT, onChange);
  return () => {
    query.removeEventListener("change", onChange);
    window.removeEventListener(CHANGE_EVENT, onChange);
  };
}

/** React hook: re-renders when motion is switched on or off. */
export function useStill(): boolean {
  // On the server we can't know, so we assume still (draws one calm frame).
  return useSyncExternalStore(subscribe, isStill, () => true);
}

/** React hook: just the visitor's own button choice (for the button's label). */
export function useVisitorStill(): boolean {
  return useSyncExternalStore(subscribe, visitorChoseStill, () => false);
}
