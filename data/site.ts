import type { SiteConfig } from "./types";

/**
 * Global site content & settings.
 * Everything user-facing lives here or in the sibling data files —
 * edit freely without touching components.
 */
export const site: SiteConfig = {
  name: "Shahzad Anwar",
  role: "Senior React & Next.js Developer",
  // TODO: update to the real production URL after deploying to Vercel
  url: "https://shezy.vercel.app",
  email: "amshezy@outlook.com",
  description:
    "Shahzad Anwar is a senior React & Next.js developer with 5+ years of experience shipping production web and mobile apps — SaaS platforms, real-time apps, and booking systems used across the UK, Ireland, and MENA.",
  keywords: [
    "Shahzad Anwar",
    "Senior React Developer",
    "Next.js Developer",
    "React Native Developer",
    "Full-Stack Developer",
    "MERN Stack",
    "TypeScript",
    "Remote Developer",
    "Portfolio",
  ],
  hero: {
    eyebrow: "Senior React & Next.js Developer · Full-Stack (MERN)",
    headline: "Shahzad Anwar.",
    tagline: "I build things for the web.",
    subtext:
      "Five years shipping production React and Next.js apps — SaaS platforms, real-time auctions, and booking systems with real users across the UK, Ireland, and MENA.",
  },
  about: {
    paragraphs: [
      "I'm a senior frontend developer based in Multan, Pakistan, working remotely with teams worldwide. I care about the details — fast load times, honest interfaces, and code the next person can read.",
      "In recent roles I've operated at a senior level: driving frontend architecture, raising Lighthouse scores by 35%, building reusable TypeScript component systems that cut delivery time by ~25%, and mentoring junior developers. I'm equally at home across the MERN stack — with Supabase and Firebase in production — and I build mobile apps with React Native. My schedule aligns naturally with Gulf and European time zones.",
    ],
    stats: [
      { value: 5, suffix: "+", label: "years experience" },
      { value: 8, label: "apps in production" },
      { value: 3, label: "markets served" },
    ],
    // portrait: "/images/portrait.jpg",
    portraitAlt: "Portrait photo of Shahzad Anwar",
  },
  contact: {
    heading: "Let's build something.",
    text: "I'm open to senior frontend and full-stack roles — remote, aligned with Gulf and European time zones. The fastest way to reach me is email.",
  },
  socials: [
    { label: "GitHub", href: "https://github.com/AmShezi" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/amshezi" },
  ],
  footerNote: "Built with Next.js — designed with care.",
  cvUrl: "/cv/Shahzad-Anwar-CV.pdf",
};

/** Section links shown in the navbar (Contact is the pill CTA). */
export const navItems = [
  { id: "work", label: "Work" },
  { id: "skills", label: "Skills" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
] as const;
