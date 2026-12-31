"use client";

// The glass "Sound off / Sound on" pill from today's header.
// Sound starts off and only plays after a press (lib/ambientSound.ts).

import { toggleSound, useSoundPlaying } from "@/lib/ambientSound";

export function SoundToggle({ compact = false }: { compact?: boolean }) {
  const playing = useSoundPlaying();

  return (
    <button
      type="button"
      onClick={toggleSound}
      aria-pressed={playing}
      className="glass inline-flex items-center gap-2.5 whitespace-nowrap rounded-full px-4 py-2.5 text-[13px] font-semibold transition hover:-translate-y-0.5 hover:border-[#aaaaff]"
    >
      {/* Five little bars that dance while the sound plays */}
      <span aria-hidden="true" className="flex h-[18px] items-center gap-[2px]">
        {[5, 12, 17, 12, 5].map((height, i) => (
          <i
            key={i}
            style={{ height, animationDelay: `${-0.2 * i}s` }}
            className={`w-[2px] rounded bg-[#8fa8ff] ${playing ? "animate-[beat_.65s_ease-in-out_infinite_alternate]" : ""}`}
          />
        ))}
      </span>
      <span className={compact ? "sr-only sm:not-sr-only" : ""}>{playing ? "Sound on" : "Sound off"}</span>
    </button>
  );
}
