import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Chip } from "@/components/ui/chip";
import { PillLink } from "@/components/ui/pill-link";
import { ProjectImage } from "@/components/ui/project-image";
import { getProject, projects } from "@/data/projects";
import { site } from "@/data/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};

  return {
    title: project.title,
    description: project.description,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: {
      type: "article",
      url: `/projects/${project.slug}`,
      title: `${project.title} — ${site.name}`,
      description: project.description,
      ...(project.image ? { images: [{ url: project.image }] } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.title} — ${site.name}`,
      description: project.description,
    },
  };
}

function BulletList({ items }: { items: string[] }) {
  if (items.length === 0) return null;
  return (
    <ul className="mt-4 flex flex-col gap-3">
      {items.map((item) => (
        <li
          key={item}
          className="flex gap-3 text-[15px] leading-[1.55] text-muted"
        >
          <span aria-hidden="true" className="text-accent">
            —
          </span>
          {item}
        </li>
      ))}
    </ul>
  );
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const index = projects.findIndex((p) => p.slug === project.slug);
  const prev = index > 0 ? projects[index - 1] : null;
  const next = index < projects.length - 1 ? projects[index + 1] : null;

  return (
    <article className="mx-auto max-w-[1024px] px-6 py-14 md:py-20">
      <Link
        href="/#work"
        className="text-[15px] text-accent transition-colors duration-200 hover:text-accent-hover"
      >
        ← All projects
      </Link>

      <header className="mt-10 text-center">
        <p className="text-[13px] font-semibold tracking-[0.08em] uppercase text-accent">
          {project.tag}
        </p>
        <h1 className="mt-3 text-[40px] leading-[1.05] font-bold tracking-[-0.03em] md:text-[64px]">
          {project.title}.
        </h1>
        <p className="mx-auto mt-6 max-w-[640px] text-[19px] leading-[1.5] text-muted text-pretty md:text-[21px]">
          {project.description}
        </p>
        {(project.liveUrl || project.githubUrl) && (
          <div className="mt-9 flex flex-wrap justify-center gap-4">
            {project.liveUrl && (
              <PillLink href={project.liveUrl}>Visit live site</PillLink>
            )}
            {project.githubUrl && (
              <PillLink href={project.githubUrl} variant="secondary">
                View source
              </PillLink>
            )}
          </div>
        )}
      </header>

      <ProjectImage
        className="mt-12 md:mt-16"
        variant="detail"
        image={project.image}
        alt={project.imageAlt ?? `${project.title} screenshot`}
        placeholderLabel={`${project.title.toLowerCase()} screenshot`}
        sizes="(max-width: 1024px) 100vw, 976px"
        eager
      />

      <div className="mx-auto mt-12 grid max-w-[880px] gap-12 md:mt-20 md:grid-cols-[1fr_260px]">
        <div>
          <h2 className="text-[24px] font-semibold tracking-[-0.01em]">
            About this project
          </h2>
          {project.longDescription.map((paragraph) => (
            <p
              key={paragraph}
              className="mt-4 text-[17px] leading-[1.6] text-muted text-pretty"
            >
              {paragraph}
            </p>
          ))}
          {project.whatIDid && project.whatIDid.length > 0 && (
            <>
              <h2 className="mt-10 text-[24px] font-semibold tracking-[-0.01em]">
                What I did
              </h2>
              {project.whatIDid.map((entry) =>
                typeof entry === "string" ? null : (
                  <div key={entry.heading} className="mt-6">
                    <h3 className="text-[17px] font-semibold">
                      {entry.heading}
                    </h3>
                    <BulletList items={entry.items} />
                  </div>
                ),
              )}
              <BulletList
                items={project.whatIDid.filter(
                  (entry): entry is string => typeof entry === "string",
                )}
              />
            </>
          )}
          <h2 className="mt-10 text-[24px] font-semibold tracking-[-0.01em]">
            Key features
          </h2>
          <ul className="mt-4 flex flex-col gap-3">
            {project.features.map((feature) => (
              <li
                key={feature}
                className="flex gap-3 text-[15px] leading-[1.55] text-muted"
              >
                <span aria-hidden="true" className="text-accent">
                  —
                </span>
                {feature}
              </li>
            ))}
          </ul>
        </div>
        <aside aria-label="Tech stack">
          <h2 className="text-[13px] font-semibold tracking-[0.08em] uppercase text-muted">
            Tech stack
          </h2>
          <div className="mt-4 flex flex-wrap gap-2">
            {project.techStack.map((tech) => (
              <Chip key={tech}>{tech}</Chip>
            ))}
          </div>
        </aside>
      </div>

      <nav
        aria-label="More projects"
        className="mt-16 flex items-center justify-between gap-4 border-t border-section-line pt-8 md:mt-20"
      >
        {prev ? (
          <Link
            href={`/projects/${prev.slug}`}
            className="text-[15px] text-accent transition-colors duration-200 hover:text-accent-hover"
          >
            ← {prev.title}
          </Link>
        ) : (
          <span aria-hidden="true" />
        )}
        {next ? (
          <Link
            href={`/projects/${next.slug}`}
            className="text-right text-[15px] text-accent transition-colors duration-200 hover:text-accent-hover"
          >
            {next.title} →
          </Link>
        ) : (
          <span aria-hidden="true" />
        )}
      </nav>
    </article>
  );
}
