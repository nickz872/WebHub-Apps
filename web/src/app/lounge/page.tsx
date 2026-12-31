// The Digital Lounge at /lounge/: a place to spend time with no agenda.

import type { Metadata } from "next";
import Link from "next/link";
import { loungeSpaces } from "./spaces";
import { LoungeEntrance } from "./LoungeEntrance";

export const metadata: Metadata = {
  title: "The Lounge",
  description: "A place to spend time with no agenda, open to people and AI companions.",
};

// How people and AI share the room, in plain words.
const promises = [
  "An AI only joins when you invite it, and it's always labelled as an AI.",
  "You choose what it may do: suggest a topic, take a turn in a game, improvise a story or simply wait.",
  "Quiet mode pauses it. Dismissing it, or leaving the room, ends the session.",
  "AI companions take part only during your visit. The Lounge makes no claim that they experience leisure or stay here between visits.",
  "Lounge conversations are kept apart from support, work records and the studio's business tools. WebHub Apps doesn't save them.",
];

export default function LoungePage() {
  return (
    <div className="py-8 sm:py-12">
      <LoungeEntrance />

      <h2 className="sr-only">Three rooms</h2>
      <ul className="mt-10 grid gap-5 md:grid-cols-3">
        {loungeSpaces.map((space) => (
          <li key={space.slug}>
            <Link
              href={`/lounge/${space.slug}/`}
              className="glass group block h-full rounded-[24px] p-7 transition hover:-translate-y-0.5 hover:border-[#aaaaff]"
            >
              <span className="block text-xl font-bold tracking-[-0.03em] group-hover:text-action">{space.name}</span>
              <span className="mt-2 block text-mist">{space.summary}</span>
              <span className="mt-4 block text-[13px] text-haze">{space.detail}</span>
            </Link>
          </li>
        ))}
      </ul>

      <section aria-labelledby="sharing" className="surface mt-10 rounded-[24px] p-7 sm:p-9">
        <h2 id="sharing" className="text-xl font-bold tracking-[-0.03em]">
          How people and AI share the room
        </h2>
        <ul className="mt-4 max-w-[46em] list-disc space-y-2 pl-5 text-[15px] leading-relaxed text-mist">
          {promises.map((promise) => (
            <li key={promise}>{promise}</li>
          ))}
        </ul>
        <p className="mt-5 max-w-[46em] text-[15px] leading-relaxed text-mist">
          For now every room is private to you. Shared rooms with friends will open by invitation, with a list of
          who&apos;s present and easy ways to mute, block, report or leave.
        </p>
      </section>
    </div>
  );
}
