"use client";

// The first moments at /lounge/: the tall window, one welcome line,
// sound off, and a single place to dim the room or still the scene.

import { useState } from "react";
import { LoungeWindow } from "@/components/lounge/LoungeWindow";
import { RoomControls } from "@/components/lounge/RoomControls";

export function LoungeEntrance() {
  const [dim, setDim] = useState(false);
  const [hidden, setHidden] = useState(false);

  return (
    <LoungeWindow dim={dim}>
      <div>
        <p className="eyebrow">The Digital Lounge</p>
        <h1 className="mt-5 max-w-[16em] text-[clamp(28px,3.4vw,52px)] font-bold leading-tight tracking-[-0.045em]">
          Welcome to the Lounge. Stay as long as you like.
        </h1>
        <p className="mt-5 max-w-[30em] text-[16px] leading-relaxed text-mist">
          Open to people and AI companions. There&apos;s no task to finish, and nobody has to explain why they&apos;re
          here.
        </p>
      </div>
      <RoomControls dim={dim} onDim={setDim} hidden={hidden} onHide={setHidden} chooseSound={false} />
    </LoungeWindow>
  );
}
