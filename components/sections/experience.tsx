import { experience } from "@/data/experience";
import { Reveal } from "@/components/motion/motion-primitives";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";

export function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="py-20 md:py-[110px]"
    >
      <Container>
        <SectionHeading
          id="experience-heading"
          title="Where I've worked."
          subtitle="Roles and highlights along the way."
        />
        <div className="mx-auto flex max-w-[760px] flex-col gap-6">
          {experience.map((job) => (
            <Reveal
              as="article"
              key={`${job.role}-${job.company}`}
              stagger
              className="rounded-[20px] border border-border-strong p-7 transition-[transform,border-color,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-card md:p-9"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h3 className="text-[19px] font-semibold">
                  {job.role}{" "}
                  <span className="font-normal text-foreground-mute">
                    · {job.company}
                  </span>
                </h3>
                <p className="text-[14px] text-foreground-mute">
                  {job.period}
                  {job.location ? ` · ${job.location}` : null}
                </p>
              </div>
              <ul className="mt-4 flex flex-col gap-2.5">
                {job.highlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="flex gap-3 text-[15px] leading-[1.55] text-foreground-sub"
                  >
                    <span aria-hidden="true" className="text-accent">
                      —
                    </span>
                    {highlight}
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
