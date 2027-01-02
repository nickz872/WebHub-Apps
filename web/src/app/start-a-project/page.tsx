// /start-a-project/: the client enquiry form.
// Milestone 7: it sends for real and gives back a reference number.

import type { Metadata } from "next";
import { EnquiryForm } from "./EnquiryForm";

export const metadata: Metadata = { title: "Start a project" };

export default function StartProjectPage() {
  return (
    <div className="grid gap-12 py-16 sm:py-24 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
      <div>
        <p className="eyebrow">Work with us</p>
        <h1 className="display mt-6">Start a project</h1>
        <p className="lead mt-6 max-w-[26em]">
          Tell us what problem you want to solve and who would use the app. You&apos;ll get a reference number and the
          next step.
        </p>
      </div>
      <EnquiryForm />
    </div>
  );
}
