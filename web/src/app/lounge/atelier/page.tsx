// /lounge/atelier/, one of the three Lounge spaces. Empty layout for now.

import type { Metadata } from "next";
import { Placeholder } from "@/components/ui/Placeholder";
import { loungeSpaces } from "../spaces";

const space = loungeSpaces.find((s) => s.slug === "atelier")!;

export const metadata: Metadata = { title: space.name };

export default function AtelierPage() {
  return (
    <Placeholder title={space.name} milestone={space.milestone}>
      {space.summary}
    </Placeholder>
  );
}
