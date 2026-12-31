// A small label showing where an app is: available, in beta or in development.
// If the studio wrote its own words (like "Launching soon"), those are shown instead.
// Magenta is kept for small highlights like this one.

import type { ReleaseStatus } from "@/lib/catalogue";

const labels: Record<ReleaseStatus, string> = {
  available: "Available",
  beta: "In beta",
  in_development: "In development",
};

export function StatusPill({ status, label }: { status: ReleaseStatus; label?: string | null }) {
  return (
    <span className="inline-flex w-fit items-center gap-2 rounded-full border border-highlight/35 bg-highlight/10 px-3 py-1 text-xs font-bold tracking-wide text-[#f9b8fc]">
      <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-highlight shadow-[0_0_8px_#f28bfa]" />
      {label || labels[status]}
    </span>
  );
}
