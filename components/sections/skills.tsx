import { skillGroups } from "@/data/skills";
import { Reveal } from "@/components/motion/motion-primitives";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";

export function Skills() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="py-20 md:py-[110px]"
    >
      <Container>
        <SectionHeading
          id="skills-heading"
          title="What I work with."
          subtitle="The tools behind the work."
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group) => (
            <Reveal
              key={group.title}
              stagger
              className="flex flex-col gap-3.5 rounded-[20px] border border-border-strong p-9 transition-[transform,border-color,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-card"
            >
              <h3 className="text-[19px] font-semibold">{group.title}</h3>
              <ul className="flex flex-col gap-2.5">
                {group.items.map((item) => (
                  <li key={item} className="text-[15px] text-foreground-sub">
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
