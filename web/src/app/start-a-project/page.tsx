// /start-a-project/: the client enquiry form (built in Milestone 7).
// It will ask what problem to solve, who would use the app and how to reach them,
// then show a reference number. Marketing consent stays a separate choice.

import type { Metadata } from "next";
import { Placeholder } from "@/components/ui/Placeholder";

export const metadata: Metadata = { title: "Start a project" };

export default function StartProjectPage() {
  return (
    <Placeholder title="Start a project" milestone={7}>
      Tell us what problem you want to solve and who would use the app. You&apos;ll get a reference number and the next step.
    </Placeholder>
  );
}
