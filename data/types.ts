/**
 * How a project appears in the home-page "Selected work" bento.
 * - featured: the large 4-column card, plus its "key result" and
 *   "what I owned" side cards
 * - wide: one of the two half-width screenshot cards
 * - compact: the small text-only cards below the bento
 */
export type ProjectCard =
  | {
      layout: "featured";
      /** Mono label, e.g. "AI WORKSPACE · FEATURED" */
      label: string;
      summary: string;
      stack: string[];
      role: string;
      keyResult: { value: string; text: string };
      owned: string[];
    }
  | {
      layout: "wide";
      label: string;
      summary: string;
      stack: string[];
      /** Outcome line shown after the green ↗ */
      result: string;
    }
  | {
      layout: "compact";
      label: string;
      /** Shorter title than the detail page, e.g. "Sabil" */
      title?: string;
      summary: string;
    };

export interface Project {
  title: string;
  slug: string;
  /** Short category label shown on the project detail page */
  tag: string;
  /** One–two sentence summary used for meta descriptions and the detail page */
  description: string;
  /** Longer paragraphs shown on the project detail page */
  longDescription: string[];
  techStack: string[];
  features: string[];
  /**
   * Optional "What I did" section on the detail page: a flat list of
   * bullets, or groups of bullets under small sub-headings.
   */
  whatIDid?: string[] | { heading: string; items: string[] }[];
  liveUrl?: string;
  githubUrl?: string;
  /** Path under /public, e.g. "/projects/castle-auction.jpg" */
  image?: string;
  imageAlt?: string;
  /** Home-page card content; omit to leave the project off the home page */
  card?: ProjectCard;
}

export interface SkillGroup {
  title: string;
  items: string[];
}

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  location?: string;
  /** Short place shown on the timeline, e.g. "Remote" */
  place: string;
  /** One-line summary shown on the timeline */
  summary: string;
  highlights: string[];
}

export interface ImpactItem {
  value: string;
  title: string;
  text: string;
  source: string;
}

export interface SocialLink {
  label: string;
  href: string;
}

export interface HeroStat {
  value: string;
  label: string;
}

export interface SiteConfig {
  name: string;
  /** Monogram in the navbar logo */
  initials: string;
  role: string;
  /** Absolute production URL — update after deploying (used for SEO, sitemap, OG) */
  url: string;
  email: string;
  description: string;
  keywords: string[];
  hero: {
    availability: string;
    headline: string;
    /** Highlighted (accent) end of the headline */
    headlineAccent: string;
    subtext: string;
    primaryCta: string;
    secondaryCta: string;
    stats: HeroStat[];
    /** Path under /public; shown when the file exists */
    portrait: string;
    portraitAlt: string;
  };
  /** Technologies listed in the stack strip under the hero */
  stack: string[];
  work: {
    heading: string;
    intro: string;
  };
  experience: {
    heading: string;
  };
  about: {
    heading: string;
    paragraphs: string[];
  };
  contact: {
    responseTime: string;
    heading: string;
    text: string;
    cvLabel: string;
  };
  socials: SocialLink[];
  footerNote: string;
  /** Path under /public to a downloadable CV, e.g. "/cv/Shahzad-Anwar-CV.pdf" */
  cvUrl: string;
}
