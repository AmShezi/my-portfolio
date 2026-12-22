import Image from "next/image";
import Link from "next/link";
import type { Project, ProjectCard as CardData } from "@/data/types";
import { Chip } from "@/components/ui/chip";
import { cn } from "@/lib/utils";

/** Shared card chrome (also used by the GitHub card in the bento). */
export const cardBase =
  "rounded-card border border-card-line bg-card transition-colors duration-200 hover:border-tag-line";

/** Layout of the small text-only cards. */
export const compactCardLayout = "flex flex-col gap-2 p-6";

/** Screenshot slot: image anchored to the top so the site's header stays visible. */
function Shot({
  project,
  ratio,
  sizes,
  eager = false,
}: {
  project: Project;
  /** "featured": 16:9 on mobile, 2:1 on desktop so the card sits closer
   *  to the height of the two side cards beside it. */
  ratio: "featured" | "16/10";
  sizes: string;
  /** Load immediately instead of lazily. Used for every card screenshot (Knit
   *  and the two medium cards): each can be the Largest Contentful Paint,
   *  e.g. on large screens or when the page reloads scrolled down. */
  eager?: boolean;
}) {
  return (
    <div
      className={cn(
        "relative flex w-full items-center justify-center bg-media text-[14px] text-placeholder",
        ratio === "featured"
          ? "aspect-video desk:aspect-[2/1]"
          : "aspect-[16/10]",
      )}
    >
      {project.image ? (
        <Image
          src={project.image}
          alt=""
          fill
          sizes={sizes}
          loading={eager ? "eager" : undefined}
          className="object-cover object-top"
        />
      ) : (
        `${project.title} screenshot`
      )}
    </div>
  );
}

/**
 * Home-page project card. The whole card is one link to /projects/<slug>;
 * its accessible name is set explicitly so screen readers don't read out
 * every line of the card.
 */
export function ProjectCard({
  project,
  card,
  className,
}: {
  project: Project;
  card: CardData;
  className?: string;
}) {
  const href = `/projects/${project.slug}` as const;
  const label = `${project.title} — read case study`;

  if (card.layout === "featured") {
    return (
      <Link
        href={href}
        aria-label={label}
        data-reveal
        className={cn(cardBase, "flex flex-col overflow-hidden", className)}
      >
        <Shot
          project={project}
          ratio="featured"
          sizes="(max-width: 860px) 100vw, 762px"
          eager
        />
        <div className="flex flex-col gap-3.5 p-7">
          <div className="flex flex-wrap justify-between gap-3 font-mono text-[12px]">
            <span className="text-accent">{card.label}</span>
            <span className="text-muted">Role: {card.role}</span>
          </div>
          <h3 className="text-[30px] font-semibold tracking-[-0.02em]">
            {project.title}
          </h3>
          <p className="text-[16px] leading-[1.6] text-muted">{card.summary}</p>
          <div className="mt-1.5 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-2">
              {card.stack.map((tech) => (
                <Chip key={tech}>{tech}</Chip>
              ))}
            </div>
            <span className="text-[14px] font-medium">Read case study →</span>
          </div>
        </div>
      </Link>
    );
  }

  if (card.layout === "wide") {
    return (
      <Link
        href={href}
        aria-label={label}
        data-reveal
        className={cn(cardBase, "flex flex-col overflow-hidden", className)}
      >
        <Shot
          project={project}
          ratio="16/10"
          sizes="(max-width: 860px) 100vw, 568px"
          eager
        />
        <div className="flex flex-col gap-2.5 p-6">
          <span className="font-mono text-[12px] text-accent">
            {card.label}
          </span>
          <h3 className="text-[24px] font-semibold tracking-[-0.02em]">
            {project.title}
          </h3>
          <p className="text-[15px] leading-[1.6] text-muted">{card.summary}</p>
          <p className="text-[14px] text-secondary">
            <span aria-hidden="true" className="text-available">
              ↗
            </span>{" "}
            {card.result}
          </p>
          <div className="mt-1 flex flex-wrap gap-2">
            {card.stack.map((tech) => (
              <Chip key={tech}>{tech}</Chip>
            ))}
          </div>
        </div>
      </Link>
    );
  }

  return (
    <Link
      href={href}
      aria-label={label}
      data-reveal
      className={cn(cardBase, compactCardLayout, className)}
    >
      <span className="font-mono text-[12px] text-muted">{card.label}</span>
      <h3 className="text-[20px] font-semibold">
        {card.title ?? project.title}
      </h3>
      <p className="text-[14px] leading-[1.55] text-muted">{card.summary}</p>
    </Link>
  );
}
