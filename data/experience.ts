import type { ExperienceItem } from "./types";

/** Work history, most recent first (from CV). */
export const experience: ExperienceItem[] = [
  {
    role: "Next.js Developer",
    company: "Genesis IT Lab",
    period: "Mar 2025 — Present",
    location: "Islamabad, Pakistan (Remote)",
    highlights: [
      "Build production Next.js applications on the App Router, applying SSR and SSG per page based on SEO and performance needs.",
      "Replaced scattered fetch logic with TanStack Query — smart caching, background refetching, and optimistic updates across the app's main data flows.",
      "Designed a reusable TypeScript component library that cut feature development time by ~25% across sprints.",
      "Ship full-stack MERN features end to end and manage production deployments on AWS (EC2, S3) and Vercel.",
    ],
  },
  {
    role: "Senior React Developer",
    company: "IGS Software Solutions (Turing Nova)",
    period: "Dec 2023 — Jan 2025",
    location: "Multan, Pakistan",
    highlights: [
      "Built and scaled 3+ modules of a SaaS platform serving enterprise clients with React and Next.js.",
      "Raised Lighthouse performance scores by 35% through SSR optimization, code splitting, and lazy loading.",
      "Moved the app to a hybrid state model — Redux Toolkit for complex shared state, Zustand for feature-level state — cutting unnecessary re-renders in key flows.",
      "Introduced React Testing Library, mentored junior developers, and ran code reviews across the frontend team.",
    ],
  },
  {
    role: "MERN Stack Developer",
    company: "Musketeers Tech",
    period: "Jun 2022 — Oct 2023",
    location: "Lahore, Pakistan (Remote)",
    highlights: [
      "Developed full-stack MERN applications running in production, with REST APIs, authentication, and validation on Node.js/Express.",
      "Adopted Supabase (PostgreSQL, Auth, Realtime) on two projects, replacing Firebase where the data needed a relational structure.",
      "Built a shared UI component library with Tailwind CSS and Styled Components, adopted across two products.",
      "Handled media storage with AWS S3 and real-time features with Firebase; shipped SEO-critical pages with Next.js SSR/SSG.",
    ],
  },
  {
    role: "React Developer",
    company: "Technovez",
    period: "May 2020 — Apr 2022",
    location: "Multan, Pakistan",
    highlights: [
      "Built responsive, accessible UIs for 4+ client projects with React, Material UI, and Styled Components.",
      "Implemented form-heavy flows with Formik and Yup validation, noticeably cutting user-side form errors.",
      "Delivered pixel-perfect implementations from Figma designs within agile sprint cycles.",
    ],
  },
];
