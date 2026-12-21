import type { SiteConfig } from "./types";

/**
 * Global site content & settings.
 * Everything user-facing lives here or in the sibling data files —
 * edit freely without touching components.
 */
export const site: SiteConfig = {
  name: "Shahzad Anwar",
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
    eyebrow: "MERN Stack Developer · Next.js · React · TypeScript · Node.js",
    headline: "Shahzad Anwar.",
    tagline: "I build things for the web.",
    subtext:
      "5+ years building production web apps — real estate, online auctions, logistics, CRM and SaaS products — for real customers in the UK, Ireland and Libya.",
  },
  about: {
    paragraphs: [
      "I'm a MERN stack developer based in Multan, Pakistan, with a strong React and Next.js frontend (TypeScript, App Router, SSR/SSG) backed by hands-on Node.js/Express REST APIs, MongoDB and PostgreSQL data modelling, and deployments on AWS and Vercel. I care about the details — fast load times, honest interfaces, and code the next person can read.",
      "I'm known for performance work, reusable component systems and mentoring: I raised Lighthouse performance scores by 35% on an enterprise SaaS platform, designed a TypeScript component library that made feature development ~25% faster, and own MERN features end to end — MongoDB models, Express APIs, Next.js UI and AWS/Vercel deployment.",
    ],
    stats: [
      { value: 5, suffix: "+", label: "years experience" },
      { value: 8, suffix: "+", label: "production platforms" },
      { value: 3, label: "countries served" },
    ],
    // portrait: "/images/portrait.jpg",
    portraitAlt: "Portrait photo of Shahzad Anwar",
  },
  contact: {
    heading: "Let's build something.",
    text: "I'm open to Full Stack, MERN and React/Next.js roles — remote (worldwide), or onsite/hybrid in Multan, Lahore or Islamabad. The fastest way to reach me is email.",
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
