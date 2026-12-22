import { RevealScope } from "@/components/motion/reveal";
import { About } from "@/components/sections/about";
import { ContactCTA } from "@/components/sections/contact-cta";
import { ExperienceTimeline } from "@/components/sections/experience-timeline";
import { Hero } from "@/components/sections/hero";
import { ProjectsBento } from "@/components/sections/projects-bento";
import { StackStrip } from "@/components/sections/stack-strip";
import { Container } from "@/components/ui/container";
import { site } from "@/data/site";

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  alternateName: "Shezy",
  jobTitle: site.role,
  email: `mailto:${site.email}`,
  url: site.url,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Multan",
    addressCountry: "PK",
  },
  sameAs: site.socials.map((social) => social.href),
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />
      <Container>
        <Hero />
        <StackStrip />
        <RevealScope>
          <ProjectsBento />
          <ExperienceTimeline />
          <About />
          <ContactCTA />
        </RevealScope>
      </Container>
    </>
  );
}
