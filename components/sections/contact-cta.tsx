import { site } from "@/data/site";
import { PillLink } from "@/components/ui/pill-link";

export function ContactCTA() {
  const { contact } = site;

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="pt-[120px] pb-24"
    >
      <div
        data-reveal
        className="flex flex-col items-center rounded-card border border-card-line bg-card px-6 py-12 text-center desk:px-12 desk:py-16"
      >
        <div className="inline-flex items-center gap-2 text-[13px] text-secondary">
          <span aria-hidden="true" className="size-2 rounded-full bg-available" />
          {contact.responseTime}
        </div>
        <h2
          id="contact-title"
          className="mt-5 text-[40px] leading-[1.05] font-semibold tracking-[-0.035em] desk:text-[56px]"
        >
          {contact.heading}
        </h2>
        <p className="mt-[18px] max-w-[520px] text-[17px] leading-[1.6] text-muted">
          {contact.text}
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <PillLink href={`mailto:${site.email}`}>{site.email}</PillLink>
          <PillLink href={site.cvUrl} variant="secondary" download>
            {contact.cvLabel}
          </PillLink>
        </div>
        <ul className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-2 text-[14px]">
          {site.socials.map((social) => (
            <li key={social.href}>
              <a
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted transition-colors duration-200 hover:text-foreground"
              >
                {social.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
