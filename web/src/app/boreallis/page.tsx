// /boreallis/ keeps the same address as today's Boreallis page.
// Milestone 3 brings the current page and chat widget across; Milestone 7 adds the beta form.

import type { Metadata } from "next";
import { Placeholder } from "@/components/ui/Placeholder";

export const metadata: Metadata = { title: "Boreallis, the AI receptionist" };

export default function BoreallisPage() {
  return (
    <Placeholder title="Boreallis" milestone={3}>
      An AI receptionist that chats with visitors on a business&apos;s website. Try the demo and request a beta place here.
    </Placeholder>
  );
}
