// /team forwards to /#team, as it does today.

import type { Metadata } from "next";
import { TeamRedirect } from "./TeamRedirect";

export const metadata: Metadata = { title: "Meet the team", robots: { index: false, follow: true } };

export default function TeamPage() {
  return (
    <div className="py-24">
      <TeamRedirect />
      <a href="/#team" className="text-action underline underline-offset-4">
        Meet the WebHub Apps team
      </a>
    </div>
  );
}
