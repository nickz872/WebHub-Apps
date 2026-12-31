"use client";

// "Try her now": opens the chat button in the corner of the page.
// The chat panel is still a preview until Milestone 7 connects Boreallis herself.

import { buttonClass } from "@/components/ui/Button";
import { OPEN_CHAT_EVENT } from "@/components/ChatLauncher";

export function TryButton() {
  return (
    <button type="button" onClick={() => window.dispatchEvent(new Event(OPEN_CHAT_EVENT))} className={buttonClass("primary")}>
      Try her now
    </button>
  );
}
