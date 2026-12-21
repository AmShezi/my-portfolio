import type { Project } from "./types";

/**
 * Featured projects, in display order (mirrors the CV's "Selected Projects").
 *
 * To show a screenshot, drop the file in /public/images/projects/ and set
 * `image` (e.g. image: "/images/projects/castle-auction.png"); until then the
 * design's striped placeholder is rendered. `githubUrl` buttons appear
 * automatically once the field is filled in.
 */
export const projects: Project[] = [
  {
    title: "Knit",
    slug: "knit",
    tag: "AI Workspace",
    description:
      "AI-powered team workspace that turns chat, meetings, and tasks into a calm, minimal surface — with desktop builds for Windows, macOS, and Linux.",
    longDescription: [
      "Knit keeps work clear, quiet, and moving. It reads the stream of work — conversations, meetings, and tasks — and quietly surfaces the next useful thing, so teams do less switching and less scanning.",
      "The product is a Next.js and TypeScript application shipped both on the web and as Electron desktop builds for Windows, macOS (Apple silicon and Intel), and Linux, with a deliberately minimal interface that stays visually quiet until AI has something worth surfacing.",
    ],
    techStack: ["Next.js", "TypeScript", "Electron"],
    features: [
      "AI insights that surface what needs attention before it gets noisy",
      "Real-time collaboration keeping conversation and work in one place",
      "Meeting transcription that turns calls into usable context",
      "Goal alignment showing how daily work ladders into team outcomes",
      "Cross-platform desktop builds for Windows, macOS, and Linux",
    ],
    liveUrl: "https://knitworkapp.com",
    // githubUrl: "https://github.com/…",
    image: "/images/projects/knit-landing.jpg",
    imageAlt: "Knit homepage — team communication with serendipity built in",
  },
  {
    title: "BridgeGate Utilities",
    slug: "bridgegate-utilities",
    tag: "CRM",
    description:
      "CRM platform for the utilities sector — account management, customer records, and team workflows behind a secure sign-in.",
    longDescription: [
      "BridgeGate Utilities is a customer relationship management platform built for the utilities industry, giving teams a single secure workspace for accounts, customer records, and day-to-day workflows.",
      "Built as a React and TypeScript application styled with Tailwind CSS, with Firebase handling authentication and data — keeping the app real-time and the access model simple to reason about.",
    ],
    techStack: ["React.js", "TypeScript", "Tailwind CSS", "Firebase"],
    features: [
      "Secure authentication with Firebase Auth",
      "Customer and account management workspace",
      "Role-aware access to CRM records",
      "Real-time data backed by Firebase",
    ],
    liveUrl: "https://bridgegateutilities.com",
    // githubUrl: "https://github.com/…",
    image: "/images/projects/bridgegate-utilities-landing.jpg",
    imageAlt: "BridgeGate CRM sign-in screen",
  },
  {
    title: "Sabil (Darb Assabil)",
    slug: "sabil",
    tag: "Logistics Platform",
    description:
      "International shipping and logistics platform for the Libyan market — web portal plus iOS and Android apps.",
    longDescription: [
      "Darb Assabil ships worldwide from Libya. The platform gives customers a sign-in portal for managing their shipments on the web, alongside companion iOS and Android apps.",
      "Built end to end on the MERN stack: React frontend, REST APIs with authentication and validation on Node.js/Express, and MongoDB data modeling — deployed and maintained in production with real users.",
    ],
    techStack: ["React.js", "Node.js", "MongoDB"],
    features: [
      "International shipping from the Libyan market",
      "Customer sign-in portal for managing shipments",
      "Companion iOS and Android apps",
      "REST API backend with authentication and validation",
    ],
    liveUrl: "https://sabil.ly",
    // githubUrl: "https://github.com/…",
    image: "/images/projects/sabil-landing.jpg",
    imageAlt: "Darb Assabil homepage — Formula 1-speed logistics hero",
  },
  {
    title: "Best London Chauffeurs",
    slug: "best-london-chauffeurs",
    tag: "Booking Platform",
    description:
      "Chauffeur booking platform for the UK market — instant quotes, airport transfers with flight tracking, and a 24/7 luxury fleet.",
    longDescription: [
      "Best London Chauffeurs needed a site as polished as its fleet. The result is a fast, elegant booking experience: pick a route, get an instant quote, and reserve a Mercedes-class car in a few steps.",
      "Statically generated, SEO-optimized landing pages target key routes and services — airport transfers, city-to-city rides, and hourly hire — driving organic traffic while keeping load times minimal.",
    ],
    techStack: ["Next.js", "TypeScript", "TanStack Query", "Tailwind CSS"],
    features: [
      "Airport transfers with flight tracking",
      "Hourly hire and city-to-city booking flows with instant quotes",
      "Fleet showcase with vehicle detail pages",
      "SEO-optimized landing pages per route and service",
    ],
    liveUrl: "https://bestlondonchauffeurs.co.uk",
    // githubUrl: "https://github.com/…",
    image: "/images/projects/best-london-chauffeurs-landing.jpg",
    imageAlt:
      "Best London Chauffeurs homepage with booking form and luxury car hero",
  },
  {
    title: "XChangeMLS",
    slug: "xchangemls",
    tag: "Real Estate",
    description:
      "Real-estate MLS exchange platform for agents — synced listings, advanced search, and lead management in a single workspace.",
    longDescription: [
      "XChangeMLS streamlines how agents and clients work with MLS data: an agent web portal for listing management, a client portal for browsing, and a dedicated data server keeping everything in sync.",
      "Built with Next.js on the frontend and Node.js REST APIs over MongoDB on the backend, with RESO certification work underway for seamless industry data exchange.",
    ],
    techStack: ["Next.js", "MongoDB", "Node.js", "REST APIs"],
    features: [
      "Agent web portal for listing management",
      "Client web portal for browsing MLS data",
      "Dedicated MLS data server and sync",
      "RESO-certified data exchange (in progress)",
    ],
    liveUrl: "https://xchangemls.com",
    // githubUrl: "https://github.com/…",
    image: "/images/projects/xchangemls-landing.jpg",
    imageAlt: "XChangeMLS homepage — Africa's real estate marketplace with property search",
  },
  {
    title: "Castle Auction",
    slug: "castle-auction",
    tag: "Web App",
    description:
      "Online auction platform with real-time public bidding — vehicles, real estate, fine art, and rare collectibles in one marketplace.",
    longDescription: [
      "The Castle Auctions brings diverse auctions together in one place — from vehicles and real estate to horses, fine art, and rare collectibles — with clear processes and public bidding, powered by Firebase's realtime infrastructure.",
      "Buyers follow live auctions and bid in real time without refreshing — on the React web app or through the companion mobile app built with React Native and Expo — with clear auction states and a multi-language interface.",
    ],
    techStack: [
      "React.js",
      "React Native",
      "Expo",
      "Firebase",
      "Redux Toolkit",
      "Zustand",
    ],
    features: [
      "Live public bidding with real-time price updates",
      "Companion mobile app built with React Native and Expo",
      "Diverse auction categories — vehicles, real estate, art, collectibles",
      "User accounts with sign-up and login flows",
      "Multi-language interface and help center",
    ],
    liveUrl: "https://castle-auction.com",
    // githubUrl: "https://github.com/…",
    image: "/images/projects/castle-auction-landing.jpg",
    imageAlt: "The Castle Auctions homepage — Where value is revealed",
  },
  {
    title: "Stickball Dashboard",
    slug: "stickball-dashboard",
    tag: "SaaS",
    description:
      "SaaS management dashboard for the Stickball learning platform — content, users, and engagement analytics at a glance.",
    longDescription: [
      "Stickball Dashboard gives administrators a single view of everything happening on the platform: content, user activity, and engagement trends.",
      "Built on Next.js with the Pages Router, heavy data views stay responsive thanks to TanStack Query's caching and background refetching, with Zustand handling feature-level state and Material UI providing the component foundation.",
    ],
    techStack: [
      "Next.js (Pages Router)",
      "TanStack Query",
      "Zustand",
      "Material UI",
    ],
    features: [
      "Role-based management dashboards",
      "Content and user management tools",
      "Engagement analytics and reporting views",
      "Cached, paginated data flows that stay responsive",
    ],
    liveUrl: "https://manage.stickball.biz",
    // githubUrl: "https://github.com/…",
    image: "/images/projects/stickball-dashboard.jpg",
    imageAlt: "Stickball admin platform sign-in screen",
  },
  {
    title: "Muslims of Ireland",
    slug: "muslims-of-ireland",
    tag: "Community Platform",
    description:
      "Islamic companion app for Muslims in Ireland — accurate prayer times, Qibla direction, Quran reading, and local community.",
    longDescription: [
      "Muslims of Ireland is a comprehensive, ad-free Islamic companion designed specifically for Muslims in Ireland: accurate prayer times, precise Qibla direction, beautiful Quran reading, and connections to the local community.",
      "The mobile app is built with React Native and Expo for iOS and Android, alongside a React.js + TypeScript web platform with a privacy-first approach — and React Testing Library coverage keeps the UI safe to evolve as the community's needs grow.",
    ],
    techStack: [
      "React Native",
      "Expo",
      "React.js",
      "TypeScript",
      "Tailwind CSS",
      "React Testing Library",
    ],
    features: [
      "iOS and Android apps built with React Native and Expo",
      "Accurate, location-aware prayer times",
      "Precise Qibla direction",
      "Quran reading experience",
      "Local community connections — ad-free and privacy-first",
    ],
    liveUrl: "https://muslimsofireland.com",
    // githubUrl: "https://github.com/…",
    image: "/images/projects/muslims-of-ireland.jpg",
    imageAlt: "Muslims of Ireland homepage — Your Complete Islamic Companion",
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
