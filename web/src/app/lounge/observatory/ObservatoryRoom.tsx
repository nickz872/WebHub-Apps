"use client";

// The Observatory, as a first look for Milestone 2.
//
// A tall window onto a slowly turning galaxy, with the chrome W faintly reflected
// in the glass. Nothing talks, nothing pops up. Sound starts off.
// Visitors can turn sound on, dim the room, stop all motion, or hide the controls.
// Milestone 6 opens it properly to guests.

import { useState } from "react";
import { StarField } from "@/components/effects/StarField";
import { SoundToggle } from "@/components/effects/SoundToggle";
import { MotionToggle } from "@/components/effects/MotionToggle";

export function ObservatoryRoom() {
  const [dim, setDim] = useState(false);
  const [controlsHidden, setControlsHidden] = useState(false);

  return (
    // data-keep-clear: the chat button steps aside while the room fills the bottom of the screen,
    // so nothing prompts visitors here and the room controls stay clear.
    <div data-keep-clear className="chrome-edge relative overflow-hidden rounded-[36px] p-2 sm:p-3">
      <div className="relative h-[min(78svh,820px)] min-h-[520px] overflow-hidden rounded-[28px] bg-[#02030a]">
        {/* Warm pools of light that soften the midnight blue */}
        <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_70%,#3a1d6655,transparent_55%),radial-gradient(ellipse_at_75%_25%,#123a6655,transparent_50%),radial-gradient(ellipse_at_60%_95%,#6a2a4a33,transparent_45%)]" />

        {/* The slowly turning galaxy */}
        <div aria-hidden="true" className="absolute inset-0">
          <StarField spin={0.25} twinkle density={1.8} />
        </div>

        {/* The chrome W, reflected faintly in the window */}
        <img
          src="/orbit.webp"
          alt=""
          width={1254}
          height={1254}
          className="pointer-events-none absolute -right-[10%] top-1/2 w-[70%] max-w-[720px] -translate-y-1/2 opacity-[0.13] mix-blend-screen [mask-image:radial-gradient(ellipse_60%_50%,black_50%,transparent_100%)] sm:opacity-[0.16]"
        />

        {/* Window bars and a soft glass glare */}
        <div aria-hidden="true" className="sheen absolute inset-0">
          <div className="absolute inset-y-0 left-1/3 w-px bg-white/[0.06]" />
          <div className="absolute inset-y-0 left-2/3 w-px bg-white/[0.06]" />
        </div>

        {/* Dimming lowers everything but the sky */}
        <div
          className={`relative z-10 flex h-full flex-col justify-between p-6 transition-opacity duration-700 sm:p-10 ${dim ? "opacity-25" : "opacity-100"}`}
        >
          <div>
            <p className="eyebrow">The Observatory</p>
            <h1 className="mt-5 max-w-[18em] text-[clamp(26px,3vw,44px)] font-bold leading-tight tracking-[-0.045em]">
              Welcome to the Lounge. Stay as long as you like.
            </h1>
          </div>

          {controlsHidden ? (
            <button
              type="button"
              onClick={() => setControlsHidden(false)}
              className="self-start rounded-full px-3 py-2 text-sm font-semibold text-mist/70 transition hover:text-ink"
            >
              Show controls
            </button>
          ) : (
            <div role="group" aria-label="Room controls" className="flex flex-wrap items-center gap-2">
              <SoundToggle />
              <button
                type="button"
                onClick={() => setDim(!dim)}
                aria-pressed={dim}
                className="glass rounded-full px-4 py-2.5 text-[13px] font-semibold transition hover:-translate-y-0.5 hover:border-[#aaaaff]"
              >
                {dim ? "Lights up" : "Dim the room"}
              </button>
              <MotionToggle />
              <button
                type="button"
                onClick={() => setControlsHidden(true)}
                className="rounded-full px-4 py-2.5 text-[13px] font-semibold text-mist transition hover:text-ink"
              >
                Hide controls
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
