import Image from "next/image";
import { site } from "@/data/site";
import { CountUp, Reveal } from "@/components/motion/motion-primitives";
import { Container } from "@/components/ui/container";

export function About() {
  const { paragraphs, stats, portrait, portraitAlt } = site.about;

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="bg-background-alt py-20 transition-colors duration-300 md:py-[110px]"
    >
      <Container className="grid items-center gap-10 md:grid-cols-[320px_1fr] md:gap-[72px]">
        <Reveal from="left" className="justify-self-center md:justify-self-start">
          {portrait ? (
            <Image
              src={portrait}
              alt={portraitAlt ?? `Portrait of ${site.name}`}
              width={320}
              height={380}
              sizes="320px"
              className="h-[380px] w-[320px] max-w-full rounded-3xl object-cover"
            />
          ) : (
            <div
              role="img"
              aria-label="Portrait photo — coming soon"
              className="stripe-placeholder-alt flex h-[380px] w-[320px] max-w-full items-center justify-center rounded-3xl"
            >
              <span className="font-mono text-[12px] text-foreground-mute">
                portrait photo
              </span>
            </div>
          )}
        </Reveal>
        <div className="flex flex-col gap-5">
          <Reveal
            as="h2"
            id="about-heading"
            className="text-[32px] font-bold tracking-[-0.02em] md:text-[44px]"
          >
            About me.
          </Reveal>
          {paragraphs.map((paragraph, i) => (
            <Reveal
              key={paragraph}
              as="p"
              delay={140 + i * 60}
              className="text-[17px] leading-[1.6] text-foreground-sub text-pretty md:text-[19px]"
            >
              {paragraph}
            </Reveal>
          ))}
          <Reveal delay={200} className="mt-3 flex flex-wrap gap-8 md:gap-12">
            {stats.map((stat) => (
              <div key={stat.label}>
                <p className="text-[36px] font-bold tracking-[-0.02em]">
                  <CountUp value={stat.value} suffix={stat.suffix ?? ""} />
                </p>
                <p className="text-[14px] text-foreground-mute">{stat.label}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
