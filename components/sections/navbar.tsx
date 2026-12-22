"use client";

import Link from "next/link";
import { useEffect, useId, useState } from "react";
import { navItems, site } from "@/data/site";
import { PillLink } from "@/components/ui/pill-link";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const menuId = useId();

  // Close the mobile menu on Escape or when the viewport grows past mobile.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const desk = window.matchMedia("(min-width: 861px)");
    const onResize = () => desk.matches && setOpen(false);
    window.addEventListener("keydown", onKey);
    desk.addEventListener("change", onResize);
    return () => {
      window.removeEventListener("keydown", onKey);
      desk.removeEventListener("change", onResize);
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-section-line bg-background/80 backdrop-blur-md">
      <nav
        aria-label="Main"
        className="mx-auto flex max-w-page flex-wrap items-center justify-between gap-4 px-6 py-4"
      >
        <Link
          href="/"
          className="flex items-center gap-2.5 text-[16px] font-semibold"
        >
          <span
            aria-hidden="true"
            className="flex size-8 items-center justify-center rounded-lg bg-foreground font-mono text-[13px] font-medium text-background"
          >
            {site.initials}
          </span>
          {site.name}
        </Link>

        <ul className="hidden gap-7 text-[14px] desk:flex">
          {navItems.map((item) => (
            <li key={item.id}>
              <Link
                href={`/#${item.id}`}
                className="text-muted transition-colors duration-200 hover:text-foreground"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2.5">
          {/* On mobile, Résumé moves into the menu panel */}
          <div className="hidden desk:block">
            <PillLink href={site.cvUrl} variant="secondary" size="sm">
              Résumé
            </PillLink>
          </div>
          <PillLink href="/#contact" size="sm-wide">
            Hire me
          </PillLink>
          <button
            type="button"
            aria-expanded={open}
            aria-controls={menuId}
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
            className="flex size-10 items-center justify-center rounded-full border border-tag-line text-secondary transition-colors duration-200 hover:border-muted hover:text-foreground desk:hidden"
          >
            <svg
              aria-hidden="true"
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
            >
              {open ? (
                <path d="M3.5 3.5l9 9M12.5 3.5l-9 9" />
              ) : (
                <path d="M2 4.5h12M2 8h12M2 11.5h12" />
              )}
            </svg>
          </button>
        </div>
      </nav>

      <div
        id={menuId}
        hidden={!open}
        className="border-t border-section-line desk:hidden"
      >
        <ul className="mx-auto flex max-w-page flex-col px-6 py-2 text-[16px]">
          {navItems.map((item) => (
            <li key={item.id}>
              <Link
                href={`/#${item.id}`}
                onClick={() => setOpen(false)}
                className="block py-3 text-secondary transition-colors duration-200 hover:text-foreground"
              >
                {item.label}
              </Link>
            </li>
          ))}
          <li>
            <a
              href={site.cvUrl}
              target="_blank"
              rel="noopener"
              onClick={() => setOpen(false)}
              className="block py-3 text-secondary transition-colors duration-200 hover:text-foreground"
            >
              Résumé
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}
