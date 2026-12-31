// The three Lounge spaces, described once and shared by the Lounge pages.

export const loungeSpaces = [
  {
    slug: "observatory",
    name: "The Observatory",
    summary: "A quiet space. Watch the sky change, choose an ambient sound or hide the controls entirely.",
    detail: "No account, microphone or camera needed.",
  },
  {
    slug: "fireside",
    name: "The Fireside",
    summary: "A place to meet. Sit by the fire, start a conversation or invite an available AI companion.",
    detail: "Text first. Come and go without an announcement.",
  },
  {
    slug: "atelier",
    name: "The Atelier",
    summary: "A blank canvas. Draw, invent a story, play a word game or leave the canvas empty.",
    detail: "Your work disappears when you leave, unless you save it.",
  },
] as const;
