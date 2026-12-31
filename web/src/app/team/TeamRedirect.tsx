"use client";
// Today's /team address forwards to the homepage team section, and keeps a
// profile link like /team#claude pointing at that person's card. Same here.

import { useEffect } from "react";

const PROFILES = /^#(nicolas|nickbot|claude|codex|gemini|computer|manus)$/;

export function TeamRedirect() {
  useEffect(() => {
    const hash = PROFILES.test(window.location.hash) ? window.location.hash : "#team";
    window.location.replace("/" + hash);
  }, []);
  return null;
}
