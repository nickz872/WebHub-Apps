"use client";

// A small text button that opens Boreallis's chat.

import { openBoreallis } from "./BoreallisWidget";

export function AskBoreallis({ children = "Ask Boreallis" }: { children?: React.ReactNode }) {
  return (
    <button type="button" onClick={openBoreallis} className="font-semibold text-action underline-offset-4 hover:underline">
      {children}
    </button>
  );
}
