import type { ImpactItem } from "./types";

/** "Impact at a glance" cards in the About section (figures from the CV). */
export const impact: ImpactItem[] = [
  {
    value: "+35%",
    title: "Lighthouse performance",
    text: "SSR, code splitting and lazy loading on an enterprise SaaS platform.",
    source: "IGS Software Solutions",
  },
  {
    value: "~25%",
    title: "Faster feature delivery",
    text: "A reusable TypeScript component library shared across sprints.",
    source: "Genesis IT Lab",
  },
  {
    value: "3+",
    title: "SaaS modules scaled",
    text: "Built and scaled with React and Next.js, plus a Redux Toolkit refactor that cut bugs.",
    source: "IGS Software Solutions",
  },
  {
    value: "4+",
    title: "Client projects shipped",
    text: "Responsive React UIs taken from Figma to production.",
    source: "Technovez",
  },
];
