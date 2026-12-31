// /lounge/observatory/: a quiet space to watch the sky.
// No account, microphone or camera needed. Sound starts off.

import type { Metadata } from "next";
import { loungeSpaces } from "../spaces";
import { ObservatoryRoom } from "./ObservatoryRoom";

const space = loungeSpaces.find((s) => s.slug === "observatory")!;

export const metadata: Metadata = { title: space.name };

export default function ObservatoryPage() {
  return (
    <div className="py-8 sm:py-12">
      <ObservatoryRoom />
      <p className="mt-6 max-w-[40em] text-[15px] leading-relaxed text-mist">{space.summary}</p>
    </div>
  );
}
