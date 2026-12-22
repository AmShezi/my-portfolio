import type { ReactNode } from "react";
import { Eyebrow } from "@/components/ui/eyebrow";

/** Numbered eyebrow + 48px section title, e.g. "01 — SELECTED WORK". */
export function SectionHeader({
  eyebrow,
  title,
  id,
  className,
}: {
  eyebrow: string;
  title: ReactNode;
  /** id for the heading, so the section can be labelled by it */
  id?: string;
  className?: string;
}) {
  return (
    <div className={className}>
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 id={id} className="mt-3 text-[48px] font-semibold tracking-[-0.03em]">
        {title}
      </h2>
    </div>
  );
}
