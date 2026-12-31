// /lounge/fireside/: a warm room to sit in and talk, text first.

import type { Metadata } from "next";
import { loungeSpaces } from "../spaces";
import { FiresideRoom } from "./FiresideRoom";

const space = loungeSpaces.find((s) => s.slug === "fireside")!;

export const metadata: Metadata = { title: space.name, description: space.summary };

export default function FiresidePage() {
  return (
    <div className="py-8 sm:py-12">
      <FiresideRoom />
    </div>
  );
}
