// The Digital Lounge at /lounge/: a place to spend time with no agenda.

import type { Metadata } from "next";
import Link from "next/link";
import { Placeholder } from "@/components/ui/Placeholder";
import { loungeSpaces } from "./spaces";

export const metadata: Metadata = { title: "The Lounge" };

export default function LoungePage() {
  return (
    <>
      <Placeholder title="Welcome to the Lounge. Stay as long as you like." milestone={6}>
        Open to people and AI companions. No task to finish, and nobody has to explain why they&apos;re here.
      </Placeholder>
      <ul className="grid gap-6 md:grid-cols-3">
        {loungeSpaces.map((space) => (
          <li key={space.slug} className="glass rounded-[24px] p-7">
            <h2 className="text-xl font-bold tracking-[-0.03em]">
              <Link href={`/lounge/${space.slug}/`} className="hover:text-action">
                {space.name}
              </Link>
            </h2>
            <p className="mt-2 text-mist">{space.summary}</p>
          </li>
        ))}
      </ul>
    </>
  );
}
