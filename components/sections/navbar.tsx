"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { navItems, site } from "@/data/site";
import { ScrollProgress } from "@/components/motion/motion-primitives";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { cn } from "@/lib/utils";

/** Sections observed for active-link highlighting (contact clears the links). */
const SECTION_IDS = [...navItems.map((item) => item.id), "contact"];

export function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    if (!isHome) return;

    const sections = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null,
    );
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        setActive((prev) => {
          let next = prev;
          for (const entry of entries) {
            if (!entry.isIntersecting && entry.target.id === next) next = null;
          }
          for (const entry of entries) {
            if (entry.isIntersecting) next = entry.target.id;
          }
          return next;
        });
      },
      // A section is "active" while it crosses a band near the viewport top
      { rootMargin: "-15% 0px -75% 0px" },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [isHome]);

  const activeId = isHome ? active : null;

  return (
    <header className="sticky top-0 z-50 border-b border-border-soft bg-nav backdrop-blur-[20px] backdrop-saturate-[1.8] transition-colors duration-300">
      <nav
        aria-label="Main"
        className="mx-auto flex h-[52px] max-w-[1024px] items-center justify-between px-6"
      >
        <Link href="/" className="text-[15px] font-semibold tracking-[-0.01em]">
          {site.name}
        </Link>
        <div className="flex items-center gap-5 sm:gap-7">
          <ul className="hidden items-center gap-7 sm:flex">
            {navItems.map((item) => (
              <li key={item.id}>
                <Link
                  href={`/#${item.id}`}
                  aria-current={activeId === item.id ? "true" : undefined}
                  className={cn(
                    "text-[13px] transition-colors duration-200 hover:text-link",
                    activeId === item.id ? "text-accent" : "text-foreground",
                  )}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <ThemeToggle />
          <Link
            href="/#contact"
            className="rounded-full bg-accent px-4 py-1.5 text-[13px] text-white transition-colors duration-200 hover:bg-accent-hover"
          >
            Contact
          </Link>
        </div>
      </nav>
      <ScrollProgress color="var(--accent)" />
    </header>
  );
}
