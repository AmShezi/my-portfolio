import type { SkillGroup } from "./types";

/** Skill groups rendered as the three cards in the Skills section. */
export const skillGroups: SkillGroup[] = [
  {
    title: "Frontend & Mobile",
    items: [
      "React.js & Next.js (App Router · SSR / SSG / ISR)",
      "React Native (Expo)",
      "TypeScript",
      "Tailwind CSS",
      "Material UI & Styled Components",
      "Redux Toolkit & Zustand",
      "TanStack Query",
    ],
  },
  {
    title: "Backend & Data",
    items: [
      "Node.js & Express",
      "REST & GraphQL APIs",
      "MongoDB & PostgreSQL",
      "Supabase & Firebase",
      "Drizzle ORM",
    ],
  },
  {
    title: "Infra & Testing",
    items: [
      "AWS (EC2 / S3 / Lambda)",
      "Vercel",
      "Git & CI/CD",
      "Jest",
      "React Testing Library",
    ],
  },
];
