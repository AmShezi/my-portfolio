"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * Subtle scroll fade-in for every [data-reveal] descendant: 8px rise over
 * 250ms (styles in globals.css). Only elements that start below the fold
 * are hidden, they reveal as soon as any part scrolls into view, and
 * nothing is hidden at all without JS or with prefers-reduced-motion.
 *
 * Sections stay Server Components: they only add `data-reveal` attributes.
 */
export function RevealScope({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const below = Array.from(
      root.querySelectorAll<HTMLElement>("[data-reveal]"),
    ).filter((el) => el.getBoundingClientRect().top > window.innerHeight);
    if (below.length === 0) return;

    below.forEach((el) => el.classList.add("reveal-pending"));
    // Enable the transition only after the hidden state has been applied,
    // so elements don't visibly fade out on load.
    void root.offsetHeight;
    below.forEach((el) => el.classList.add("reveal-ready"));

    const show = (el: Element) => {
      el.classList.remove("reveal-pending");
      observer.unobserve(el);
    };
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) if (entry.isIntersecting) show(entry.target);
    });
    below.forEach((el) => observer.observe(el));

    // A fast scroll or an anchor jump can skip right over an element without
    // it ever intersecting; reveal anything already above the viewport bottom.
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        for (const el of below) {
          if (
            el.classList.contains("reveal-pending") &&
            el.getBoundingClientRect().top < window.innerHeight
          ) {
            show(el);
          }
        }
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
      observer.disconnect();
      below.forEach((el) =>
        el.classList.remove("reveal-pending", "reveal-ready"),
      );
    };
  }, []);

  return <div ref={ref}>{children}</div>;
}
