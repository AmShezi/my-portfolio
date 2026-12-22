import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Mono uppercase label, e.g. "01 — SELECTED WORK". */
export function Eyebrow({
  children,
  tone = "accent",
  tracked = true,
  className,
}: {
  children: ReactNode;
  tone?: "accent" | "muted";
  /** 0.08em letter-spacing (section eyebrows); off for card labels */
  tracked?: boolean;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "font-mono text-[12px]",
        tracked && "tracking-[0.08em]",
        tone === "accent" ? "text-accent" : "text-muted",
        className,
      )}
    >
      {children}
    </div>
  );
}
