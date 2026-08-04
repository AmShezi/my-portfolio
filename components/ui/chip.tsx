import type { ReactNode } from "react";

export function Chip({ children }: { children: ReactNode }) {
  return (
    <span className="rounded-full bg-chip px-3 py-1 text-[12px] text-foreground-sub transition-colors duration-300">
      {children}
    </span>
  );
}
