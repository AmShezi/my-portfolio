import Link from "next/link";
import type { Project } from "@/data/types";
import { TiltCard } from "@/components/motion/motion-primitives";
import { Chip } from "@/components/ui/chip";
import { ProjectImage } from "@/components/ui/project-image";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <TiltCard className="h-full">
      <Link
        href={`/projects/${project.slug}`}
        className="group flex h-full flex-col gap-4 rounded-[20px] bg-card p-6 transition-[box-shadow,background-color] duration-300 hover:shadow-card md:p-10"
      >
        <ProjectImage
          image={project.image}
          alt={project.imageAlt ?? `${project.title} screenshot`}
          placeholderLabel={`${project.title.toLowerCase()} screenshot`}
          variant="card"
        />
        <div className="flex flex-col gap-2">
          <span className="text-[12px] font-semibold tracking-[0.08em] uppercase text-accent">
            {project.tag}
          </span>
          <h3 className="text-[24px] font-semibold tracking-[-0.01em]">
            {project.title}
          </h3>
          <p className="text-[15px] leading-[1.55] text-foreground-sub text-pretty">
            {project.description}
          </p>
        </div>
        <div className="mt-auto flex flex-wrap gap-2">
          {project.techStack.map((tech) => (
            <Chip key={tech}>{tech}</Chip>
          ))}
        </div>
      </Link>
    </TiltCard>
  );
}
