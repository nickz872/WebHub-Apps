// The three Lounge spaces, described once and shared by the Lounge pages.

export const loungeSpaces = [
  {
    slug: "observatory",
    name: "The Observatory",
    summary: "A quiet space. Watch the sky change, choose an ambient sound or hide the controls entirely.",
    milestone: 6,
  },
  {
    slug: "fireside",
    name: "The Fireside",
    summary: "A place to meet. Sit with friends, join an open conversation or invite an available AI companion.",
    milestone: 7,
  },
  {
    slug: "atelier",
    name: "The Atelier",
    summary: "A blank canvas. Draw together, invent a story, play a word game or leave the canvas empty.",
    milestone: 7,
  },
] as const;
