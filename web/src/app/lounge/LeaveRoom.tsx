// "Leave the room": back to the Lounge entrance. Leaving ends any NickBot session
// and clears anything that wasn't saved, because nothing in a room is kept.

import Link from "next/link";

export function LeaveRoom() {
  return (
    <Link
      href="/lounge/"
      className="inline-flex items-center gap-2 rounded-full px-1 py-2 text-[14px] font-semibold text-mist transition hover:text-ink"
    >
      <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4 fill-none stroke-current stroke-2">
        <path d="M19 12H5M11 6l-6 6 6 6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      Leave the room
    </Link>
  );
}
