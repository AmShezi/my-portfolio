import { experience } from "@/data/experience";
import { site } from "@/data/site";
import { SectionHeader } from "@/components/ui/section-header";

export function ExperienceTimeline() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-title"
      className="pt-[120px]"
    >
      <SectionHeader
        id="experience-title"
        eyebrow="02 — EXPERIENCE"
        title={site.experience.heading}
        className="mb-10"
      />
      <ol className="border-t border-card-line">
        {experience.map((job) => (
          <li
            key={`${job.company}-${job.period}`}
            data-reveal
            className="flex flex-wrap gap-x-8 gap-y-2 border-b border-card-line py-7"
          >
            <div className="flex-[0_0_200px] pt-1 font-mono text-[13px] text-muted">
              {job.period}
            </div>
            <div className="min-w-0 flex-[1_1_480px]">
              <h3 className="text-[20px] font-semibold">
                {job.role}{" "}
                <span className="font-normal text-muted">· {job.company}</span>
              </h3>
              <p className="mt-2 text-[15px] leading-[1.6] text-tag">
                {job.summary}
              </p>
            </div>
            <div className="flex-none pt-1 text-[13px] text-muted">
              {job.place}
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
