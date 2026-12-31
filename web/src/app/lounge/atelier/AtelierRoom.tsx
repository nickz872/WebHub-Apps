"use client";

// The Atelier: a blank canvas and a blank page. Draw, invent a story,
// play a word game with NickBot or leave everything empty.
// Work disappears when you leave the room, unless you save it to your device.

import { useEffect, useRef, useState } from "react";
import { CompanionPanel } from "@/components/lounge/CompanionPanel";
import { setSoundscape } from "@/lib/ambientSound";
import { DrawingCanvas, type DrawingCanvasHandle } from "./DrawingCanvas";
import { LeaveRoom } from "../LeaveRoom";

type Tab = "canvas" | "story";

export function AtelierRoom() {
  const [tab, setTab] = useState<Tab>("canvas");
  const [story, setStory] = useState("");
  const canvas = useRef<DrawingCanvasHandle>(null);

  // The Atelier's own sound is soft rain. It only plays if the visitor turns sound on.
  useEffect(() => setSoundscape("rain"), []);

  function saveStory() {
    const link = document.createElement("a");
    link.download = "atelier-story.txt";
    link.href = URL.createObjectURL(new Blob([story], { type: "text/plain" }));
    link.click();
    URL.revokeObjectURL(link.href);
  }

  const tabClass = (t: Tab) =>
    `rounded-full px-4 py-2 text-[14px] font-semibold transition ${
      tab === t ? "bg-night-2 text-ink" : "text-mist hover:text-ink"
    }`;

  return (
    <div className="space-y-6">
      <div>
        <p className="eyebrow">The Atelier</p>
        <h1 className="mt-5 text-[clamp(26px,3vw,44px)] font-bold leading-tight tracking-[-0.045em]">
          A blank canvas. Do anything, or nothing.
        </h1>
      </div>

      <div data-keep-clear className="chrome-edge rounded-[30px] p-2 sm:p-3">
        <div className="rounded-[24px] bg-[radial-gradient(ellipse_at_70%_90%,#aa80ff22,transparent_55%)] p-4 sm:p-6">
          {/* Two tabs. The canvas stays drawn while the story page is open. */}
          <div role="tablist" aria-label="Atelier" className="mb-4 flex gap-2">
            <button type="button" role="tab" aria-selected={tab === "canvas"} onClick={() => setTab("canvas")} className={tabClass("canvas")}>
              Canvas
            </button>
            <button type="button" role="tab" aria-selected={tab === "story"} onClick={() => setTab("story")} className={tabClass("story")}>
              Story page
            </button>
          </div>

          <div role="tabpanel" hidden={tab !== "canvas"}>
            <DrawingCanvas ref={canvas} />
          </div>

          <div role="tabpanel" hidden={tab !== "story"}>
            <label htmlFor="atelier-story" className="sr-only">
              Your story
            </label>
            <textarea
              id="atelier-story"
              value={story}
              onChange={(e) => setStory(e.target.value)}
              rows={12}
              placeholder="Once upon a time…"
              className="field min-h-[320px] resize-y leading-relaxed"
            />
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={saveStory}
                disabled={!story.trim()}
                className="glass rounded-full px-3.5 py-2 text-[13px] font-semibold transition hover:border-[#aaaaff] disabled:opacity-40"
              >
                Save story
              </button>
              <p className="text-[13px] text-haze">Saving downloads a text file to your device. Nothing is kept here.</p>
            </div>
          </div>
        </div>
      </div>

      <CompanionPanel
        room="atelier"
        inviteLabel="Invite NickBot to create with you"
        getDrawing={() => canvas.current?.snapshot() ?? null}
      />
      <p className="max-w-[40em] text-[14px] leading-relaxed text-haze">
        This room is private to you. Shared canvases will open by invitation, and nothing made together is published
        without everyone&apos;s agreement.
      </p>
      <LeaveRoom />
    </div>
  );
}
