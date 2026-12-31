// /store/: the WebHub Apps Store (Milestone 8). Payments use Stripe Checkout,
// so card details stay with Stripe. Nothing here takes payment yet.

import type { Metadata } from "next";
import { Placeholder } from "@/components/ui/Placeholder";

export const metadata: Metadata = { title: "Store" };

export default function StorePage() {
  return (
    <Placeholder title="Store" milestone={8}>
      Paid apps and subscriptions will be listed here once the first product has an approved price and refund policy.
    </Placeholder>
  );
}
