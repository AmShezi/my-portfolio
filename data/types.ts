export interface Project {
  title: string;
  slug: string;
  /** Short category label shown above the card title, e.g. "Web App" */
  tag: string;
  /** One–two sentence summary used on cards and meta descriptions */
  description: string;
  /** Longer paragraphs shown on the project detail page */
  longDescription: string[];
  techStack: string[];
  features: string[];
  liveUrl?: string;
  githubUrl?: string;
  /** Path under /public, e.g. "/images/projects/castle-auction.png" */
  image?: string;
  imageAlt?: string;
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
  highlights: string[];
}

export interface SocialLink {
  label: string;
  href: string;
}

export interface Stat {
  /** Numeric target — animates 0 → value when scrolled into view */
  value: number;
  /** Non-animated suffix, e.g. "+" or "M+" */
  suffix?: string;
  label: string;
}

export interface SiteConfig {
  name: string;
  role: string;
  /** Absolute production URL — update after deploying (used for SEO, sitemap, OG) */
  url: string;
  email: string;
  description: string;
  keywords: string[];
  hero: {
    eyebrow: string;
    headline: string;
    tagline: string;
    subtext: string;
  };
  about: {
    paragraphs: string[];
    stats: Stat[];
    /** Path under /public, e.g. "/images/portrait.jpg" */
    portrait?: string;
    portraitAlt?: string;
  };
  contact: {
    heading: string;
    text: string;
  };
  socials: SocialLink[];
  footerNote: string;
  /** Path under /public to a downloadable CV, e.g. "/cv/Shahzad-Anwar-CV.pdf" */
  cvUrl?: string;
}
