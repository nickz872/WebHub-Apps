// /lounge/atelier/: a blank canvas and a blank page, with no task to finish.

import type { Metadata } from "next";
import { loungeSpaces } from "../spaces";
import { AtelierRoom } from "./AtelierRoom";

const space = loungeSpaces.find((s) => s.slug === "atelier")!;

export const metadata: Metadata = { title: space.name, description: space.summary };

export default function AtelierPage() {
  return (
    <div className="py-8 sm:py-12">
      <AtelierRoom />
    </div>
  );
}
