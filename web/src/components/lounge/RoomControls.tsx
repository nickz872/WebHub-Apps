"use client";

// The small row of room controls that every Lounge room shares:
// sound (off until pressed), which soundscape, dim the room, stop all motion,
// and hide the controls entirely.

import { SoundToggle } from "@/components/effects/SoundToggle";
import { MotionToggle } from "@/components/effects/MotionToggle";
import { setSoundscape, soundscapes, useSoundPlaying, useSoundscape } from "@/lib/ambientSound";

type Props = {
  dim: boolean;
  onDim: (dim: boolean) => void;
  hidden: boolean;
  onHide: (hidden: boolean) => void;
  /** Show the soundscape choice (only once the sound is on). */
  chooseSound?: boolean;
};

const pill =
  "glass rounded-full px-4 py-2.5 text-[13px] font-semibold transition hover:-translate-y-0.5 hover:border-[#aaaaff]";

export function RoomControls({ dim, onDim, hidden, onHide, chooseSound = true }: Props) {
  const playing = useSoundPlaying();
  const scape = useSoundscape();

  if (hidden) {
    return (
      <button
        type="button"
        onClick={() => onHide(false)}
        className="self-start rounded-full px-3 py-2 text-sm font-semibold text-mist/70 transition hover:text-ink"
      >
        Show controls
      </button>
    );
  }

  return (
    <div role="group" aria-label="Room controls" className="flex flex-wrap items-center gap-2">
      <SoundToggle />
      {chooseSound && playing && (
        <label className="glass flex items-center gap-2 rounded-full py-1 pl-4 pr-2 text-[13px] font-semibold">
          <span className="text-mist">Sound</span>
          <select
            value={scape}
            onChange={(e) => setSoundscape(e.target.value as typeof scape)}
            className="rounded-full bg-night-2 px-2 py-1.5 text-ink"
          >
            {soundscapes.map((s) => (
              <option key={s.id} value={s.id}>
                {s.label}
              </option>
            ))}
          </select>
        </label>
      )}
      <button type="button" onClick={() => onDim(!dim)} aria-pressed={dim} className={pill}>
        {dim ? "Lights up" : "Dim the room"}
      </button>
      <MotionToggle />
      <button
        type="button"
        onClick={() => onHide(true)}
        className="rounded-full px-4 py-2.5 text-[13px] font-semibold text-mist transition hover:text-ink"
      >
        Hide controls
      </button>
    </div>
  );
}
