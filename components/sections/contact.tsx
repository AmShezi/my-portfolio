import { site } from "@/data/site";
import { Reveal } from "@/components/motion/motion-primitives";
import { PillLink } from "@/components/ui/pill-link";

export function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="mx-auto max-w-[1024px] px-6 py-24 text-center md:py-[140px]"
    >
      <Reveal
        as="h2"
        id="contact-heading"
        className="text-[36px] font-bold tracking-[-0.02em] md:text-[52px]"
      >
        {site.contact.heading}
      </Reveal>
      <Reveal
        as="p"
        delay={80}
        className="mx-auto mt-4 mb-10 max-w-[480px] text-[19px] leading-[1.5] text-foreground-sub text-pretty"
      >
        {site.contact.text}
      </Reveal>
      <Reveal
        delay={150}
        className="flex flex-wrap items-center justify-center gap-4"
      >
        <PillLink
          href={`mailto:${site.email}`}
          size="lg"
          className="transition-[background-color,transform] duration-300 hover:-translate-y-[3px]"
        >
          {site.email}
        </PillLink>
        {site.cvUrl && (
          <PillLink
            href={site.cvUrl}
            variant="secondary"
            size="lg"
            download
            className="transition-[background-color,transform] duration-300 hover:-translate-y-[3px]"
          >
            Download CV (PDF)
          </PillLink>
        )}
      </Reveal>
      <Reveal
        as="ul"
        delay={210}
        className="mt-9 flex flex-wrap justify-center gap-7"
      >
        {site.socials.map((social) => (
          <li key={social.label}>
            <a
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[15px] text-foreground-sub transition-colors duration-200 hover:text-link"
            >
              {social.label}
            </a>
          </li>
        ))}
      </Reveal>
    </section>
  );
}
