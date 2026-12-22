import { site } from "@/data/site";
import { Eyebrow } from "@/components/ui/eyebrow";
import { ImpactCards } from "@/components/sections/impact-cards";

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="pt-[120px]">
      <div className="grid grid-cols-1 items-stretch gap-4 desk:grid-cols-2">
        <div
          data-reveal
          className="rounded-card border border-card-line bg-card p-7 desk:p-10"
        >
          <Eyebrow>03 — ABOUT</Eyebrow>
          <h2
            id="about-title"
            className="mt-3 mb-5 text-[36px] leading-[1.15] font-semibold tracking-[-0.025em]"
          >
            {site.about.heading}
          </h2>
          {site.about.paragraphs.map((paragraph, i) => (
            <p
              key={paragraph}
              className={`text-[16px] leading-[1.7] text-muted ${i > 0 ? "mt-4" : ""}`}
            >
              {paragraph}
            </p>
          ))}
        </div>
        <ImpactCards />
      </div>
    </section>
  );
}
