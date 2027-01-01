"use client";

// "Try her now": opens Boreallis's live chat in the corner of the page.

import { buttonClass } from "@/components/ui/Button";
import { openBoreallis } from "@/components/BoreallisWidget";

export function TryButton() {
  return (
    <button type="button" onClick={openBoreallis} className={buttonClass("primary")}>
      Try her now
    </button>
  );
}
