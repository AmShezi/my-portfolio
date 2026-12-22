import { site } from "@/data/site";
import { Chip } from "@/components/ui/chip";

export function StackStrip() {
  return (
    <section
      aria-label="Tech stack"
      className="flex flex-wrap items-center gap-3 border-y border-section-line py-6"
    >
      <span className="mr-2 font-mono text-[12px] text-muted">STACK</span>
      {site.stack.map((tech) => (
        <Chip key={tech}>{tech}</Chip>
      ))}
    </section>
  );
}
