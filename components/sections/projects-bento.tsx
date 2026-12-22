import { projects } from "@/data/projects";
import { site } from "@/data/site";
import type { Project, ProjectCard as CardData } from "@/data/types";
import {
  cardBase,
  compactCardLayout,
  ProjectCard,
} from "@/components/ui/project-card";
import { Eyebrow } from "@/components/ui/eyebrow";
import { SectionHeader } from "@/components/ui/section-header";

type WithCard<L extends CardData["layout"]> = {
  project: Project;
  card: Extract<CardData, { layout: L }>;
};

/** Home-page projects grouped by card layout, in data order. */
function byLayout<L extends CardData["layout"]>(layout: L): WithCard<L>[] {
  return projects.flatMap((project) =>
    project.card?.layout === layout
      ? [{ project, card: project.card as Extract<CardData, { layout: L }> }]
      : [],
  );
}

const sideCard = "rounded-card border border-card-line bg-card p-7";

const github = site.socials.find((social) => social.label === "GitHub");

export function ProjectsBento() {
  const featured = byLayout("featured")[0];
  const wide = byLayout("wide");
  const compact = byLayout("compact");

  return (
    <section id="work" aria-labelledby="work-title" className="pt-[120px]">
      <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
        <SectionHeader
          id="work-title"
          eyebrow="01 — SELECTED WORK"
          title={site.work.heading}
        />
        <p className="max-w-[360px] text-[16px] leading-[1.6] text-muted">
          {site.work.intro}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 desk:grid-cols-6">
        {featured && (
          <>
            <ProjectCard
              project={featured.project}
              card={featured.card}
              className="desk:col-span-4"
            />
            <div className="flex flex-col gap-4 desk:col-span-2">
              {/* Number at the top, sentence pinned to the bottom, so the
                  card fills the height of the Knit card beside it. */}
              <div
                data-reveal
                className={`${sideCard} flex flex-1 flex-col`}
              >
                <Eyebrow tone="muted" tracked={false}>
                  KEY RESULT
                </Eyebrow>
                <div className="mt-3 text-[56px] font-semibold tracking-[-0.03em] text-accent">
                  {featured.card.keyResult.value}
                </div>
                <p className="mt-2 text-[15px] leading-[1.55] text-secondary">
                  {featured.card.keyResult.text}
                </p>
              </div>
              {/* Natural height: the Key result card above takes the slack. */}
              <div data-reveal className={sideCard}>
                <Eyebrow tone="muted" tracked={false}>
                  WHAT I OWNED
                </Eyebrow>
                <ul className="mt-3.5 list-disc pl-[18px] text-[15px] leading-[1.7] text-secondary">
                  {featured.card.owned.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </>
        )}
        {wide.map(({ project, card }) => (
          <ProjectCard
            key={project.slug}
            project={project}
            card={card}
            className="desk:col-span-3"
          />
        ))}
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 desk:grid-cols-3">
        {compact.map(({ project, card }) => (
          <ProjectCard key={project.slug} project={project} card={card} />
        ))}
        {github && (
          <a
            href={github.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="View all projects on GitHub (opens in a new tab)"
            data-reveal
            className={`${cardBase} ${compactCardLayout}`}
          >
            <span className="font-mono text-[12px] text-muted">GITHUB</span>
            <span className="text-[20px] font-semibold">
              View all projects on GitHub →
            </span>
            <span className="text-[14px] leading-[1.55] text-muted">
              {github.href.replace(/^https?:\/\//, "")}
            </span>
          </a>
        )}
      </div>
    </section>
  );
}
