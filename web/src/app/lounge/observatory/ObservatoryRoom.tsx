"use client";

// The Observatory: a tall window onto a slowly turning galaxy, with the chrome W
// faintly reflected in the glass. Nothing talks, nothing pops up. Sound starts off.
// Visitors can choose a soundscape, dim the room, stop all motion or hide the controls.
// Below the window, they can invite NickBot to invent constellations, if they like.

import { useEffect, useState } from "react";
import { setSoundscape } from "@/lib/ambientSound";
import { LoungeWindow } from "@/components/lounge/LoungeWindow";
import { RoomControls } from "@/components/lounge/RoomControls";
import { CompanionPanel } from "@/components/lounge/CompanionPanel";
import { LeaveRoom } from "../LeaveRoom";

export function ObservatoryRoom() {
  const [dim, setDim] = useState(false);
  const [hidden, setHidden] = useState(false);

  // The Observatory's own sound is the night sky. It only plays if the visitor turns sound on.
  useEffect(() => setSoundscape("night"), []);

  return (
    <>
      <LoungeWindow dim={dim}>
        <div>
          <p className="eyebrow">The Observatory</p>
          <h1 className="mt-5 max-w-[18em] text-[clamp(26px,3vw,44px)] font-bold leading-tight tracking-[-0.045em]">
            Welcome to the Lounge. Stay as long as you like.
          </h1>
        </div>
        <RoomControls dim={dim} onDim={setDim} hidden={hidden} onHide={setHidden} />
      </LoungeWindow>

      {/* When the controls are hidden, so is everything below the window: just the sky. */}
      {/* Hidden, not removed, so a conversation with NickBot carries on when the controls come back. */}
      <div hidden={hidden} className="mt-6 space-y-5">
        <CompanionPanel room="observatory" inviteLabel="Invite NickBot to invent constellations" />
        <LeaveRoom />
      </div>
    </>
  );
}
