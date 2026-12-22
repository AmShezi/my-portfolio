import type { SiteConfig } from "./types";

/**
 * Global site content & settings.
 * Everything user-facing lives here or in the sibling data files —
 * edit freely without touching components.
 */
export const site: SiteConfig = {
  name: "Shahzad Anwar",
  initials: "SA",
  role: "MERN Stack Developer (Frontend-Focused)",
  // TODO: update to the real production URL after deploying to Vercel
  url: "https://shezy.vercel.app",
  email: "amshezy@outlook.com",
  description:
    "Shahzad Anwar is a frontend-focused MERN stack developer with 5+ years of experience building production web applications — Next.js, React, TypeScript and Node.js — used by real customers in the UK, Ireland and Libya.",
  keywords: [
    "Shahzad Anwar",
    "MERN Stack Developer",
    "Next.js Developer",
    "React Developer",
    "Full-Stack Developer",
    "Node.js",
    "TypeScript",
    "Remote Developer",
    "Portfolio",
  ],
  hero: {
    availability: "Available for new projects · PKT (UTC+5)",
    headline: "I build fast, reliable web apps for",
    headlineAccent: "real businesses.",
    subtext:
      "MERN & Next.js developer with 5+ years shipping real estate, auction, CRM and SaaS products for clients in the UK, Ireland and Libya. Now building with AI agents too.",
    primaryCta: "See case studies →",
    secondaryCta: "Book a 15-min call",
    stats: [
      { value: "5+", label: "years in production" },
      { value: "8+", label: "platforms shipped" },
      { value: "3", label: "countries served" },
      { value: "+35%", label: "Lighthouse gains" },
    ],
    portrait: "/me.jpg",
    portraitAlt: "Portrait photo of Shahzad Anwar",
  },
  stack: [
    "Next.js",
    "React",
    "TypeScript",
    "Node.js",
    "Express",
    "MongoDB",
    "PostgreSQL",
    "React Native",
    "AWS",
    "Vercel",
    "Claude / AI agents",
  ],
  work: {
    heading: "Projects with real users.",
    intro:
      "Each card leads with the problem, my role and the result — then the stack.",
  },
  experience: {
    heading: "Where I've shipped.",
  },
  about: {
    heading: "Frontend-first, full-stack when it counts.",
    paragraphs: [
      "I'm based in Multan, Pakistan. I build React and Next.js frontends backed by Node.js/Express APIs, MongoDB and PostgreSQL, deployed on AWS and Vercel. I care about fast load times, honest interfaces and code the next person can read.",
      "Currently exploring: building AI agents with Claude for real client workflows.",
    ],
  },
  contact: {
    responseTime: "Replies within 24 hours",
    heading: "Have a project in mind?",
    text: "Open to freelance projects and Full Stack, MERN or Next.js roles — remote worldwide, or hybrid in Multan, Lahore or Islamabad.",
    cvLabel: "Download CV (PDF)",
  },
  socials: [
    { label: "GitHub", href: "https://github.com/AmShezi" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/amshezi/" },
    { label: "X / @CodeNameFury", href: "https://x.com/CodeNameFury" },
  ],
  footerNote: "Built with Next.js · Multan, PK",
  cvUrl: "/cv/Shahzad-Anwar-CV.pdf",
};

/** Section links shown in the navbar. */
export const navItems = [
  { id: "work", label: "Work" },
  { id: "experience", label: "Experience" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
] as const;
