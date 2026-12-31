// /account/: My WebHub, for saved apps, beta requests and notifications (Milestone 5).
// Browsing and first enquiries stay open to guests.

import type { Metadata } from "next";
import { Placeholder } from "@/components/ui/Placeholder";

export const metadata: Metadata = { title: "My WebHub" };

export default function AccountPage() {
  return (
    <Placeholder title="My WebHub" milestone={5}>
      Save apps, check your beta requests and manage release notifications. Sign-in arrives in a later milestone.
    </Placeholder>
  );
}
