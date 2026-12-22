import type { ExperienceItem } from "./types";

/** Work history, most recent first (from CV). */
export const experience: ExperienceItem[] = [
  {
    role: "Next.js Developer",
    company: "Genesis IT Lab",
    period: "Mar 2025 — Now",
    place: "Remote",
    summary:
      "Full-stack features end to end; a reusable TypeScript component library that cut feature time by ~25%.",
    location: "Islamabad, Pakistan (Remote)",
    highlights: [
      "Build full-stack features end to end: MongoDB data models, Node.js/Express REST APIs and Next.js (App Router) frontends.",
      "Designed a reusable TypeScript component library that cut feature development time by about 25% across sprints.",
      "Replaced scattered fetch logic with TanStack Query, adding caching, background refetching and optimistic updates.",
      "Manage production deployments on AWS (EC2, S3) and Vercel, shipping bi-weekly agile releases with designers and backend engineers.",
    ],
  },
  {
    role: "Senior React Developer",
    company: "IGS Software Solutions",
    // Formerly listed as "IGS Software Solutions (Turing Nova)"
    period: "Dec 2023 — Jan 2025",
    place: "Multan",
    summary:
      "Scaled 3+ enterprise SaaS modules; raised Lighthouse scores by 35%; led a Redux Toolkit refactor and mentored juniors.",
    location: "Multan, Pakistan (On-site)",
    highlights: [
      "Built and scaled 3+ modules of an enterprise SaaS platform using React and Next.js.",
      "Raised Lighthouse performance scores by 35% through SSR optimisation, code splitting and lazy loading.",
      "Integrated REST and GraphQL APIs with Axios and custom hooks, agreeing API contracts and data flow with the backend team.",
      "Led a Redux Toolkit refactor across core application flows that significantly reduced the bug rate.",
      "Introduced React Testing Library to the team, mentored junior developers and ran frontend code reviews.",
    ],
  },
  {
    role: "MERN Stack Developer",
    company: "Musketeers Tech",
    period: "Jun 2022 — Oct 2023",
    place: "Remote",
    summary:
      "Built and maintained production MERN apps and secure Node.js REST APIs.",
    location: "Lahore, Pakistan (Remote)",
    highlights: [
      "Developed and maintained full-stack MERN applications (MongoDB, Express, React, Node.js) running in production.",
      "Built Node.js REST APIs with authentication, data validation and error handling.",
      "Adopted Supabase (PostgreSQL) on two projects where the data needed a relational structure.",
      "Integrated AWS S3 for media storage and Firebase for real-time features; implemented SSR/SSG with Next.js for SEO.",
    ],
  },
  {
    role: "React Developer",
    company: "Technovez",
    period: "May 2020 — Apr 2022",
    place: "Multan",
    summary:
      "Responsive React UIs for 4+ client projects, from Figma to production.",
    location: "Multan, Pakistan (On-site)",
    highlights: [
      "Built responsive React UIs for 4+ client projects, integrating REST APIs for dynamic data.",
      "Implemented form-heavy flows with Formik and Yup validation, and app-wide state with Redux.",
      "Delivered production-ready features from Figma designs within agile sprint cycles.",
    ],
  },
];
