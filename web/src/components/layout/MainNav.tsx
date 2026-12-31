"use client";

// The main navigation links. On the homepage, the link for the section you're
// reading lights up as you scroll (Our apps, Team, About), as studio.js does on
// today's site. On other pages, the link for that page lights up.

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { mainNav } from "@/lib/site";

// Which homepage section each link belongs to
const sectionOf: Record<string, string> = { "/": "home", "/apps/": "apps", "/#team": "team", "/#about": "about" };

export function MainNav() {
  const pathname = usePathname();
  const [section, setSection] = useState("home");

  useEffect(() => {
    if (pathname !== "/") return;
    function highlight() {
      let active = "home";
      for (const id of ["apps", "team", "about"]) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top < innerHeight * 0.4) active = id;
      }
      setSection(active);
    }
    highlight();
    addEventListener("scroll", highlight, { passive: true });
    return () => removeEventListener("scroll", highlight);
  }, [pathname]);

  function isCurrent(href: string) {
    if (pathname === "/") return sectionOf[href] === section;
    return href !== "/" && !href.includes("#") && pathname.startsWith(href);
  }

  return (
    <nav
      aria-label="Main"
      className="col-span-2 -mx-1 flex gap-x-6 overflow-x-auto px-1 text-sm font-semibold text-[#babaca] lg:col-span-1 lg:order-2 lg:gap-x-9"
    >
      {mainNav.map((link) => {
        const current = isCurrent(link.href);
        return (
          <Link
            key={link.href}
            href={link.href}
            aria-current={current ? "location" : undefined}
            className={`whitespace-nowrap py-2.5 transition hover:text-ink ${current ? "text-ink" : ""}`}
          >
            {link.label}
          </Link>
        );
      })}
    </nav>
  );
}
