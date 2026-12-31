"use client";

// Lets anyone stop every animation on the site with one press,
// even if their device doesn't ask for reduced motion. The choice is remembered.

import { setVisitorStill, useStill, useVisitorStill } from "@/lib/motion";

export function MotionToggle({ compact = false }: { compact?: boolean }) {
  const chosenStill = useVisitorStill();
  const still = useStill();
  const deviceIsStill = still && !chosenStill;

  return (
    <button
      type="button"
      onClick={() => setVisitorStill(!chosenStill)}
      aria-pressed={!still}
      disabled={deviceIsStill}
      title={deviceIsStill ? "Your device asks for reduced motion, so the site stays still." : undefined}
      className="glass inline-flex items-center gap-2 whitespace-nowrap rounded-full px-4 py-2.5 text-[13px] font-semibold transition hover:-translate-y-0.5 hover:border-[#aaaaff] disabled:cursor-not-allowed disabled:opacity-70"
    >
      <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4 fill-none stroke-current stroke-[1.8]">
        {still ? (
          // Pause bars
          <path d="M9 6v12M15 6v12" strokeLinecap="round" />
        ) : (
          // A small orbit
          <>
            <circle cx="12" cy="12" r="3" />
            <ellipse cx="12" cy="12" rx="9" ry="4" transform="rotate(-20 12 12)" />
          </>
        )}
      </svg>
      <span className={compact ? "sr-only sm:not-sr-only" : ""}>{still ? "Motion off" : "Motion on"}</span>
    </button>
  );
}
