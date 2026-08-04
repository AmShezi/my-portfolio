import { projects } from "@/data/projects";
import { Container } from "@/components/ui/container";
import { ProjectCard } from "@/components/ui/project-card";
import { SectionHeading } from "@/components/ui/section-heading";

export function Work() {
  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="bg-background-alt py-20 transition-colors duration-300 md:py-[110px]"
    >
      <Container>
        <SectionHeading
          id="work-heading"
          title="Selected work."
          subtitle="Products I designed, built, and shipped."
        />
        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </Container>
    </section>
  );
}
