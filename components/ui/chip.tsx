import type { ReactNode } from "react";

/** Mono pill tag used for tech stacks. */
export function Chip({ children }: { children: ReactNode }) {
  return (
    <span className="rounded-full border border-tag-line px-2.5 py-1 font-mono text-[12px] text-tag">
      {children}
    </span>
  );
}
