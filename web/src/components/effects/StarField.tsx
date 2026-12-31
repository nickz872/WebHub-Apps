"use client";

// A canvas full of stars, ported from studio.js on today's site.
//
// - With no options it draws one still sky, exactly like the live homepage.
// - spin and twinkle make a slowly turning, softly twinkling galaxy (the Observatory).
// - In still mode (see lib/motion.ts) it always draws one frame and stops.
//
// The canvas fills whatever box it is placed in, so give that box a size.

import { useEffect, useRef } from "react";
import { useStill } from "@/lib/motion";

type Props = {
  /** How fast the sky turns, in turns per minute. 0 = no turning. */
  spin?: number;
  /** Let stars gently brighten and fade. */
  twinkle?: boolean;
  /** Stars per 1000 square pixels. Today's site uses about 0.47. */
  density?: number;
  className?: string;
};

type Star = { angle: number; radius: number; size: number; alpha: number; phase: number };

export function StarField({ spin = 0, twinkle = false, density = 0.47, className = "" }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const still = useStill();

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    let stars: Star[] = [];
    let width = 0;
    let height = 0;
    let frame = 0;

    // Scatter stars around the centre of the box. Stars are stored by angle and
    // distance from the centre so the whole sky can turn like a galaxy.
    function scatter() {
      const scale = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas!.clientWidth;
      height = canvas!.clientHeight;
      canvas!.width = width * scale;
      canvas!.height = height * scale;
      context!.setTransform(scale, 0, 0, scale, 0, 0);

      const reach = Math.hypot(width, height) / 2;
      const count = Math.round(((reach * 2) ** 2 * density) / 1000);
      stars = Array.from({ length: count }, () => ({
        angle: Math.random() * Math.PI * 2,
        radius: Math.sqrt(Math.random()) * reach,
        size: Math.random() ** 3 + 0.35,
        alpha: Math.random() * 0.65,
        phase: Math.random() * Math.PI * 2,
      }));
    }

    function draw(time: number) {
      const seconds = time / 1000;
      const turn = (spin / 60) * Math.PI * 2 * seconds;
      context!.clearRect(0, 0, width, height);
      for (const star of stars) {
        const x = width / 2 + Math.cos(star.angle + turn) * star.radius;
        const y = height / 2 + Math.sin(star.angle + turn) * star.radius;
        if (x < -2 || y < -2 || x > width + 2 || y > height + 2) continue;
        const glow = twinkle ? 0.7 + 0.3 * Math.sin(seconds * 1.3 + star.phase) : 1;
        context!.fillStyle = `rgba(165,192,255,${star.alpha * glow})`;
        context!.beginPath();
        context!.arc(x, y, star.size, 0, Math.PI * 2);
        context!.fill();
      }
    }

    const moving = !still && (spin > 0 || twinkle);
    function loop(time: number) {
      draw(time);
      frame = requestAnimationFrame(loop);
    }

    function start() {
      scatter();
      cancelAnimationFrame(frame);
      if (moving) frame = requestAnimationFrame(loop);
      else draw(0);
    }

    start();
    const resize = new ResizeObserver(start);
    resize.observe(canvas);
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
    };
  }, [spin, twinkle, density, still]);

  return <canvas ref={canvasRef} aria-hidden="true" className={`block h-full w-full ${className}`} />;
}
