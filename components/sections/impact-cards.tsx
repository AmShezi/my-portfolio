import { impact } from "@/data/impact";
import { Eyebrow } from "@/components/ui/eyebrow";

/** "Impact at a glance" — 2×2 metric cards beside the About card. */
export function ImpactCards() {
  return (
    <div className="flex flex-col gap-4">
      <Eyebrow tone="muted" className="px-1 pt-1">
        IMPACT AT A GLANCE
      </Eyebrow>
      <ul className="grid flex-1 grid-cols-1 gap-4 desk:grid-cols-2">
        {impact.map((item) => (
          <li
            key={item.title}
            data-reveal
            className="flex flex-col gap-2.5 rounded-card border border-card-line bg-card p-7"
          >
            <div className="text-[44px] font-semibold tracking-[-0.03em] text-accent">
              {item.value}
            </div>
            <div className="text-[15px] font-medium">{item.title}</div>
            <div className="text-[14px] leading-[1.55] text-muted">
              {item.text}
            </div>
            <div className="mt-auto font-mono text-[11px] text-muted uppercase">
              {item.source}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
