// The founder's biography keeps its current address: /nicolas-zapater-lamadrid/.
// Milestone 3 moves today's page here unchanged.

import type { Metadata } from "next";
import { Placeholder } from "@/components/ui/Placeholder";

export const metadata: Metadata = { title: "Nicolas Zapater-Lamadrid, founder of WebHub Apps" };

export default function FounderPage() {
  return (
    <Placeholder title="Nicolas Zapater-Lamadrid" milestone={3}>
      Founder of WebHub Apps. His full biography moves here from today&apos;s site.
    </Placeholder>
  );
}
