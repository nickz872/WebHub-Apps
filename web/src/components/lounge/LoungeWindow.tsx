"use client";

// The tall Lounge window: a slowly turning galaxy behind glass, with the chrome W
// faintly reflected in it and warm pools of light. Every Lounge room looks out of it.
//
// - glow sets the colour of the light in the room ("night" blue, "fire" amber, "studio" violet).
// - dim lowers everything in front of the sky, so visitors can just watch.
// - children are the words and controls that sit on the glass.

import { StarField } from "@/components/effects/StarField";

const glows = {
  night:
    "bg-[radial-gradient(ellipse_at_30%_70%,#3a1d6655,transparent_55%),radial-gradient(ellipse_at_75%_25%,#123a6655,transparent_50%),radial-gradient(ellipse_at_60%_95%,#6a2a4a33,transparent_45%)]",
  fire: "bg-[radial-gradient(ellipse_at_50%_105%,#ff8a3d40,transparent_50%),radial-gradient(ellipse_at_20%_80%,#a8452a33,transparent_45%),radial-gradient(ellipse_at_80%_20%,#1d2a6644,transparent_50%)]",
  studio:
    "bg-[radial-gradient(ellipse_at_70%_80%,#aa80ff33,transparent_50%),radial-gradient(ellipse_at_20%_20%,#4ee9ff22,transparent_45%),radial-gradient(ellipse_at_50%_100%,#f28bfa22,transparent_45%)]",
};

type Props = {
  glow?: keyof typeof glows;
  dim?: boolean;
  /** Height of the window. Taller for the Observatory, shorter elsewhere. */
  size?: "tall" | "short";
  children?: React.ReactNode;
};

export function LoungeWindow({ glow = "night", dim = false, size = "tall", children }: Props) {
  const height = size === "tall" ? "h-[min(78svh,820px)] min-h-[520px]" : "h-[min(52svh,520px)] min-h-[380px]";

  return (
    // data-keep-clear: nothing else on the site pops up over the window.
    <div data-keep-clear className="chrome-edge relative overflow-hidden rounded-[36px] p-2 sm:p-3">
      <div className={`relative overflow-hidden rounded-[28px] bg-[#02030a] ${height}`}>
        {/* Warm pools of light that soften the midnight blue */}
        <div aria-hidden="true" className={`absolute inset-0 ${glows[glow]}`} />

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
          className={`relative z-10 flex h-full flex-col justify-between p-6 transition-opacity duration-700 sm:p-10 ${dim ? "opacity-25 hover:opacity-60 focus-within:opacity-100" : "opacity-100"}`}
        >
          {children}
        </div>
      </div>
    </div>
  );
}
