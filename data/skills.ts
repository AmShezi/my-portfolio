import type { SkillGroup } from "./types";

/** Skill groups rendered as the three cards in the Skills section. */
export const skillGroups: SkillGroup[] = [
  {
    title: "Frontend",
    items: [
      "React.js & Next.js (App Router · SSR / SSG)",
      "TypeScript & JavaScript (ES6+)",
      "HTML5 & CSS3",
      "Tailwind CSS",
      "Material UI & Styled Components",
      "Redux Toolkit, Zustand & Context API",
      "TanStack Query & Axios",
      "React Native (Expo)",
    ],
  },
  {
    title: "Backend & Data",
    items: [
      "Node.js & Express.js",
      "REST API design & GraphQL",
      "Authentication, validation & error handling",
      "MongoDB, PostgreSQL & MySQL",
      "Supabase & Firebase (Realtime DB, Auth)",
    ],
  },
  {
    title: "Cloud, Testing & Workflow",
    items: [
      "AWS (EC2 / S3 / Lambda)",
      "Vercel",
      "Git & CI/CD basics",
      "Jest & React Testing Library",
      "Agile/Scrum, code reviews & mentoring",
      "Figma handoff",
    ],
  },
];
