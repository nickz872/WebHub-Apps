// What a visitor can let NickBot do when they invite it into a Lounge room,
// and the small helper that asks the server for NickBot's next line.
//
// NickBot only takes part while the visitor's session is open. Nothing is saved:
// the conversation lives in the page and is gone when the visitor dismisses NickBot
// or leaves the room.

export type Room = "observatory" | "fireside" | "atelier";

export type Invitation = "topic" | "game" | "story" | "wait";

export const invitations: { id: Invitation; label: string; hint: string }[] = [
  { id: "topic", label: "Suggest a topic", hint: "NickBot can bring up something to talk about." },
  { id: "game", label: "Take turns in a game", hint: "A word game, a riddle, inventing constellations." },
  { id: "story", label: "Improvise a story", hint: "You write a line, NickBot writes the next." },
  { id: "wait", label: "Simply wait", hint: "NickBot stays quiet until you speak to it." },
];

export type Line = { from: "you" | "nickbot"; text: string };

export type CompanionRequest = {
  room: Room;
  invitation: Invitation;
  /** The conversation so far. Empty means NickBot has just been invited and says hello. */
  history: Line[];
  /** Optional picture for NickBot to look at (the Atelier canvas), as a JPEG data URL. */
  image?: string;
};

/** Why NickBot couldn't answer, in words a visitor can read. */
export function problemText(error: string): string {
  switch (error) {
    case "not_connected":
      return "NickBot isn't connected on this version of the site yet.";
    case "too_many":
      return "NickBot needs a short rest. Try again in a minute.";
    default:
      return "NickBot couldn't answer just now. You can try again.";
  }
}

/** Ask the server for NickBot's next line. Returns the text, or an error code. */
export async function askNickBot(request: CompanionRequest): Promise<{ text?: string; error?: string }> {
  try {
    const response = await fetch("/api/lounge/companion/", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(request),
    });
    const data = await response.json().catch(() => ({}));
    if (response.ok && typeof data.text === "string") return { text: data.text };
    return { error: typeof data.error === "string" ? data.error : "failed" };
  } catch {
    return { error: "failed" };
  }
}
