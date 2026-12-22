import fs from "node:fs";
import path from "node:path";
import Image from "next/image";
import { site } from "@/data/site";
import { PillLink } from "@/components/ui/pill-link";

/** True once the portrait file has been added under /public. */
function portraitExists(src: string) {
  return fs.existsSync(path.join(process.cwd(), "public", src));
}

export function Hero() {
  const { hero } = site;
  const hasPortrait = portraitExists(hero.portrait);

  return (
    <section className="flex flex-col items-center gap-12 pt-24 pb-[72px] desk:flex-row">
      <div className="w-full min-w-0 desk:flex-[1_1_620px]">
        <div className="inline-flex items-center gap-2 rounded-full border border-tag-line py-1.5 pr-3.5 pl-2.5 text-[13px] text-secondary">
          <span
            aria-hidden="true"
            className="size-2 rounded-full bg-available shadow-[0_0_0_4px_rgba(74,222,128,0.15)]"
          />
          {hero.availability}
        </div>

        <h1 className="mt-7 text-[44px] leading-[1.02] font-semibold tracking-[-0.035em] desk:text-[72px]">
          {hero.headline}{" "}
          <span className="text-accent">{hero.headlineAccent}</span>
        </h1>

        <p className="mt-6 max-w-[560px] text-[19px] leading-[1.6] text-muted">
          {hero.subtext}
        </p>

        <div className="mt-9 flex flex-wrap gap-3">
          <PillLink href="/#work" variant="light">
            {hero.primaryCta}
          </PillLink>
          <PillLink href="/#contact" variant="secondary">
            {hero.secondaryCta}
          </PillLink>
        </div>

        <ul className="mt-14 flex flex-wrap gap-10">
          {hero.stats.map((stat) => (
            <li key={stat.label}>
              <div className="text-[32px] font-semibold tracking-[-0.02em]">
                {stat.value}
              </div>
              <div className="mt-1 text-[13px] text-muted">{stat.label}</div>
            </li>
          ))}
        </ul>
      </div>

      <div className="w-full min-w-0 desk:flex-[0_1_380px]">
        <div className="relative box-border flex aspect-[4/5] desk:box-content w-full items-center justify-center overflow-hidden rounded-image border border-portrait-line bg-portrait text-[14px] text-placeholder">
          {hasPortrait ? (
            <Image
              src={hero.portrait}
              alt={hero.portraitAlt}
              fill
              loading="eager"
              sizes="(max-width: 860px) 100vw, 380px"
              className="object-cover"
            />
          ) : (
            "Your portrait photo"
          )}
        </div>
      </div>
    </section>
  );
}
