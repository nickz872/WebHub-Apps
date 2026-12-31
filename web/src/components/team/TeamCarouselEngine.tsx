"use client";

// Brings the team carousel to life once the page is in the browser.
// The real work is in carousel.ts; this only starts it and stops it again
// when the visitor leaves the page.

import { useEffect, useRef } from "react";
import { startCarousel } from "./carousel";

export function TeamCarouselEngine() {
  const marker = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const team = marker.current?.closest<HTMLElement>("#team");
    if (!team) return;
    return startCarousel(team);
  }, []);

  return <span ref={marker} hidden />;
}
