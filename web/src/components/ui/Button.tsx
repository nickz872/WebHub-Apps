// Buttons and button-like links.
//
// primary: the one luminous action on a screen (cyan, softly glowing).
// quiet:   the softer text link beside it, with an arrow.
// glass:   a frosted pill for secondary actions.

import Link from "next/link";

export type ButtonVariant = "primary" | "quiet" | "glass";

const looks: Record<ButtonVariant, string> = {
  primary:
    "rounded-full bg-[linear-gradient(110deg,#4ee9ff,#629aff)] px-7 py-4 text-midnight shadow-[0_5px_28px_#4ee9ff33] animate-[glow_3.5s_ease-in-out_infinite_alternate] hover:-translate-y-0.5 hover:brightness-110",
  quiet: "px-1 py-4 text-ink underline-offset-[6px] decoration-action/60 hover:text-action hover:underline",
  glass: "glass rounded-full px-6 py-3.5 text-ink hover:-translate-y-0.5 hover:border-[#aaaaff]",
};

/** The class names for a button look. Use it on a real <button> too. */
export function buttonClass(variant: ButtonVariant = "primary") {
  return `inline-flex items-center gap-2.5 text-[15px] font-semibold transition duration-300 ${looks[variant]}`;
}

type Props = {
  href: string;
  children: React.ReactNode;
  variant?: ButtonVariant;
};

export function Button({ href, children, variant = "primary" }: Props) {
  // Links to other websites open normally; links inside the site use Next.js routing.
  const external = href.startsWith("http");
  const arrow = variant === "quiet" && (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4 fill-none stroke-current stroke-2">
      <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );

  if (external) {
    return (
      <a href={href} className={buttonClass(variant)}>
        {children}
        {arrow}
      </a>
    );
  }
  return (
    <Link href={href} className={buttonClass(variant)}>
      {children}
      {arrow}
    </Link>
  );
}
