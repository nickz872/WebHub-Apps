// A link styled as a button. "primary" is the one luminous action on a screen;
// "quiet" is the softer text link beside it.

import Link from "next/link";

type Props = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "quiet";
};

export function Button({ href, children, variant = "primary" }: Props) {
  const look =
    variant === "primary"
      ? "rounded-full bg-action px-6 py-3 font-semibold text-midnight hover:brightness-110"
      : "px-2 py-3 font-semibold text-mist underline-offset-4 hover:text-ink hover:underline";

  return (
    <Link href={href} className={`inline-flex items-center ${look}`}>
      {children}
    </Link>
  );
}
