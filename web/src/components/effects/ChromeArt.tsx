"use client";

// The chrome W with its glowing orbits, from today's homepage.
// It floats gently, catches a moving reflection, and tilts towards the mouse
// (the same tilt as studio.js). In still mode it simply sits still.

import { useRef } from "react";
import { isStill } from "@/lib/motion";

type Props = {
  src?: string;
  alt?: string;
  className?: string;
};

export function ChromeArt({
  src = "/orbit.webp",
  alt = "Chrome W surrounded by glowing planetary orbits",
  className = "",
}: Props) {
  const imageRef = useRef<HTMLImageElement>(null);

  // Tilt only for a real mouse, never on touch, and never in still mode.
  function tilt(event: React.PointerEvent) {
    const image = imageRef.current;
    if (!image || event.pointerType !== "mouse" || isStill()) return;
    const box = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - box.left) / box.width - 0.5;
    const y = (event.clientY - box.top) / box.height - 0.5;
    image.style.transform = `perspective(950px) rotateX(${-10 * y}deg) rotateY(${10 * x}deg) translate(${20 * x}px, ${20 * y}px)`;
  }

  function reset() {
    if (imageRef.current) imageRef.current.style.transform = "";
  }

  return (
    // mix-blend-screen lets the artwork's dark background melt into the page, as on today's site.
    <div onPointerMove={tilt} onPointerLeave={reset} className={`relative mix-blend-screen ${className}`}>
      {/* The float lives on the wrapper so it doesn't fight the mouse tilt. */}
      <div className="animate-[float_7s_ease-in-out_infinite_alternate]">
        <div className="sheen [mask-image:radial-gradient(ellipse_63%_53%,black_70%,transparent_100%)]">
          <img
            ref={imageRef}
            src={src}
            alt={alt}
            width={1254}
            height={1254}
            fetchPriority="high"
            className="block h-auto w-full transition-transform duration-700 ease-out"
          />
        </div>
      </div>
    </div>
  );
}
