"use client";

// The Fireside: a warm room to sit in and talk. Text comes first.
// Today it's a private room: you, and NickBot if you invite it.
// Shared rooms with friends come later, by invitation (see the Lounge page).

import { useEffect, useState } from "react";
import { LoungeWindow } from "@/components/lounge/LoungeWindow";
import { RoomControls } from "@/components/lounge/RoomControls";
import { CompanionPanel } from "@/components/lounge/CompanionPanel";
import { setSoundscape } from "@/lib/ambientSound";
import { LeaveRoom } from "../LeaveRoom";

export function FiresideRoom() {
  const [dim, setDim] = useState(false);
  const [hidden, setHidden] = useState(false);

  // The Fireside's own sound is the hearth. It still only plays if the visitor turns sound on.
  useEffect(() => setSoundscape("hearth"), []);

  return (
    <>
      <LoungeWindow glow="fire" size="short" dim={dim}>
        <div>
          <p className="eyebrow">The Fireside</p>
          <h1 className="mt-5 max-w-[18em] text-[clamp(26px,3vw,44px)] font-bold leading-tight tracking-[-0.045em]">
            Pull up a chair.
          </h1>
          <p className="mt-4 max-w-[30em] text-[16px] leading-relaxed text-mist">
            Sit quietly, think out loud or invite NickBot to keep you company. Come and go whenever you like.
          </p>
        </div>
        <RoomControls dim={dim} onDim={setDim} hidden={hidden} onHide={setHidden} />
      </LoungeWindow>

      {/* Hidden, not removed, so a conversation with NickBot carries on when the controls come back. */}
      <div hidden={hidden} className="mt-6 space-y-5">
        <CompanionPanel room="fireside" inviteLabel="Invite NickBot to sit with you" />
        <p className="max-w-[40em] text-[14px] leading-relaxed text-haze">
          This room is private to you. Shared rooms with friends will open by invitation.
        </p>
        <LeaveRoom />
      </div>
    </>
  );
}
