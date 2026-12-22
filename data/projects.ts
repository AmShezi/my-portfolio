import type { Project } from "./types";

/**
 * `card` controls the home-page bento (see ProjectCard in ./types); text in
 * [brackets] is a placeholder still to be filled in.
 *
 * Featured projects, in display order (mirrors the CV's "Selected Projects").
 *
 * To show a screenshot, drop the file in /public/projects/ and set
 * `image` (e.g. image: "/projects/castle-auction.jpg"); until then the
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
    card: {
      layout: "featured",
      label: "AI WORKSPACE · FEATURED",
      summary: "AI-powered team workspace that turns chat, meetings and tasks into one calm surface, with desktop builds for Windows, macOS and Linux.",
      stack: [
        "Next.js",
        "TypeScript",
        "Electron"
      ],
      role: "Frontend Engineer — Window system",
      keyResult: {
        value: "6 windows",
        text: "open side by side with macOS-style overlap, focus and hover — no reloads, no lost drafts."
      },
      owned: [
        "Built the multi-window system from scratch: overlap layout, focus/z-order and macOS-style hover lift",
        "Smart window cap: up to 6 open, auto-closing the oldest — never the one you're working from",
        "Per-type rules (meetings pinned, documents protected), extensible by config, covered by unit tests"
      ]
    },
    image: "/projects/knit.jpg",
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
      "Built as a React (JavaScript) application styled with Tailwind CSS, with Firebase handling authentication and data — keeping the app real-time and the access model simple to reason about.",
    ],
    techStack: ["React", "Firebase / Firestore", "Node.js / Express", "Twilio", "Resend", "Railway"],
    features: [
      "Secure authentication with Firebase Auth",
      "Customer and account management workspace",
      "Role-aware access to CRM records",
      "Real-time data backed by Firebase",
    ],
    whatIDid: [
      "Integrated Resend email and Twilio voice calling, and deployed the email API on Railway",
      "Built lead creation with auto-generated electricity and gas meters on Firestore",
      "Connected Dashboard, Leads, Contracts, Meters and Analytics to the live backend, including monthly revenue calculations and charts",
      "Added a 5-minute localStorage cache layer to fix stale data and cut repeated reads",
      "Fixed crash bugs across 5 views (undefined lead data)",
    ],
    liveUrl: "https://bridgegateutilities.com",
    // githubUrl: "https://github.com/…",
    card: {
      layout: "wide",
      label: "CRM · INTEGRATIONS",
      summary: "Utilities CRM where I built the email (Resend), calling (Twilio) and Firestore data layer behind leads, meters, contracts and revenue analytics.",
      stack: [
        "React",
        "Firebase",
        "Twilio",
        "Resend"
      ],
      result: "Email + calling integrations and 5 modules wired to a live backend"
    },
    image: "/projects/bridgegate-utilities.jpg",
    imageAlt: "BridgeGate CRM sign-in screen",
  },
  {
    title: "Best London Chauffeurs",
    slug: "best-london-chauffeurs",
    tag: "Booking Platform",
    description:
      "Chauffeur booking platform for London — instant quotes, airport and hourly transfers, Stripe checkout and an admin panel.",
    longDescription: [
      "Best London Chauffeurs needed a site as polished as its fleet. The result is a fast, elegant booking experience: pick a route, get an instant quote, and reserve a chauffeur-driven car in a few steps.",
      "Built as a React single-page app on Firebase Hosting, with a booking widget for airport transfers, city-to-city rides and hourly hire, and Stripe for payments.",
    ],
    techStack: ["React", "Firebase (Firestore + Hosting)", "Stripe", "Google Places API", "Tailwind CSS"],
    features: [
      "Airport, train station and cruise port transfers",
      "Hourly hire and city-to-city booking flows with instant quotes",
      "Fleet showcase with vehicle detail pages",
      "Stripe checkout with success and failure flows",
    ],
    whatIDid: [
      {
        heading: "Website",
        items: [
          "Built the booking widget with One-way and By-the-hour flows, vehicle-based pricing and a Get a Quote form",
          "Integrated Google Places autocomplete plus preset London airports, train stations and cruise ports",
          "Built the Stripe checkout frontend with success and failure pages, connected to the live payment server",
          "Created the Our Fleet section, vehicle detail pages and fleet booking form",
          "Made every page responsive, optimized images, added hero video, WhatsApp and Call Us actions",
        ],
      },
      {
        heading: "Admin panel",
        items: [
          "Booking dashboard reading live data from Firebase (one-way and hourly bookings)",
          "Fleet bookings table with pagination, search and filters",
        ],
      },
    ],
    liveUrl: "https://bestlondonchauffeurs.co.uk",
    // githubUrl: "https://github.com/…",
    card: {
      layout: "wide",
      label: "BOOKING · WEB + ADMIN",
      summary: "London chauffeur booking platform: a booking site with live vehicle pricing, Google Places search and Stripe checkout, plus an admin panel for bookings and fleet.",
      stack: [
        "React",
        "Firebase",
        "Stripe",
        "Google Places"
      ],
      result: "Built most of the booking site and the admin dashboard, from quote to payment"
    },
    image: "/projects/best-london-chauffeurs-hero.jpg",
    imageAlt:
      "Best London Chauffeurs homepage with booking form and luxury car hero",
  },
  {
    title: "Muslims of Ireland",
    slug: "muslims-of-ireland",
    tag: "Community Platform",
    description:
      "Islamic companion app for Muslims in Ireland — accurate prayer times, Qibla direction, Quran reading, and local community.",
    longDescription: [
      "Muslims of Ireland is a comprehensive, ad-free Islamic companion designed specifically for Muslims in Ireland: accurate prayer times, precise Qibla direction, beautiful Quran reading, and connections to the local community.",
      "The mobile app is built with React Native, Expo and TypeScript for iOS and Android. A Node.js server handles Stripe web payments, and an admin panel sits alongside the app.",
    ],
    techStack: ["React Native", "Expo", "TypeScript", "Node.js", "Stripe"],
    features: [
      "iOS and Android apps built with React Native and Expo",
      "Accurate, location-aware prayer times",
      "Precise Qibla direction",
      "Quran reading experience",
      "Local community connections — ad-free and privacy-first",
    ],
    whatIDid: [
      "Added adhan prayer-time notifications",
      "Moved the location permission from app start to the Qibla and Maps screens",
      "Fixed Quran autoplay losing focus on the current surah",
      "Loaded calendar events and tasks when an event is created",
      "Added Stripe web payment support on the Node.js server, and fixed a blank-page crash after login in the admin panel",
    ],
    liveUrl: "https://muslimsofireland.com",
    // githubUrl: "https://github.com/…",
    card: {
      layout: "compact",
      label: "MOBILE · REACT NATIVE",
      summary: "Islamic companion app for Muslims in Ireland. I added adhan prayer notifications, Quran playback fixes, smarter location permissions and Stripe web payments."
    },
    image: "/projects/muslims-of-ireland.jpg",
    imageAlt: "Muslims of Ireland homepage — Your Complete Islamic Companion",
  },
  {
    title: "Sabil (Darb Assabil)",
    slug: "sabil",
    tag: "Logistics Platform",
    description:
      "International shipping and logistics platform for the Libyan market — web portal plus iOS and Android apps.",
    longDescription: [
      "Darb Assabil ships worldwide from Libya. The platform gives customers a sign-in portal for managing their shipments on the web, alongside companion iOS and Android apps.",
      "The frontend is built with React and TypeScript, with React Query managing server state and Capacitor powering the iOS and Android builds. Full Arabic and English support with right-to-left layouts runs across the app, which is live in production with real users.",
    ],
    techStack: ["React", "TypeScript", "React Query", "Capacitor", "i18n / RTL", "Tailwind CSS"],
    features: [
      "International shipping from the Libyan market",
      "Customer sign-in portal for managing shipments",
      "Companion iOS and Android apps",
      "Full Arabic and English (RTL) interface",
    ],
    whatIDid: [
      "Added full Arabic and English (RTL) translation across the app",
      "Built block/unblock for users, accounts and collaborators with optimistic UI updates (React Query)",
      "Built an error stack modal showing request details and headers for failed shipments",
      "Added apply/remove coupon to the shipment flow",
      "Built settings (env) management with CRUD, search and delete confirmation, plus an admin Notice Board",
    ],
    liveUrl: "https://sabil.ly",
    // githubUrl: "https://github.com/…",
    card: {
      layout: "compact",
      label: "LOGISTICS · RTL",
      title: "Sabil (Darb Assabil)",
      summary: "Logistics platform for Libya on web, iOS and Android. I shipped full Arabic/English (RTL) support, coupons, user blocking and admin tools."
    },
    image: "/projects/sabil-imports.jpg",
    imageAlt: "Darb Assabil international imports section — Shop the world. We bring it to Libya.",
  },
  // TEMP HIDDEN — waiting for verified details. Uncomment to show again.
  // {
  //   title: "Castle Auction",
  //   slug: "castle-auction",
  //   tag: "Web App",
  //   description:
  //     "Online auction platform with real-time public bidding — vehicles, real estate, fine art, and rare collectibles in one marketplace.",
  //   longDescription: [
  //     "The Castle Auctions brings diverse auctions together in one place — from vehicles and real estate to horses, fine art, and rare collectibles — with clear processes and public bidding, powered by Firebase's realtime infrastructure.",
  //     "Buyers follow live auctions and bid in real time without refreshing — on the React web app or through the companion mobile app built with React Native and Expo — with clear auction states and a multi-language interface.",
  //   ],
  //   techStack: [
  //     "React.js",
  //     "React Native",
  //     "Expo",
  //     "Firebase",
  //     "Redux Toolkit",
  //     "Zustand",
  //   ],
  //   features: [
  //     "Live public bidding with real-time price updates",
  //     "Companion mobile app built with React Native and Expo",
  //     "Diverse auction categories — vehicles, real estate, art, collectibles",
  //     "User accounts with sign-up and login flows",
  //     "Multi-language interface and help center",
  //   ],
  //   liveUrl: "https://castle-auction.com",
  //   // githubUrl: "https://github.com/…",
  //   card: {
  //     layout: "compact",
  //     label: "WEB + MOBILE",
  //     summary: "Real-time public bidding for vehicles, real estate, fine art and collectibles, on web and mobile."
  //   },
  //   image: "/projects/castle-auction.jpg",
  //   imageAlt: "The Castle Auctions homepage — Where value is revealed",
  // },
  // {
  //   title: "XChangeMLS",
  //   slug: "xchangemls",
  //   tag: "Real Estate",
  //   description:
  //     "Real-estate MLS exchange platform for agents — synced listings, advanced search, and lead management in a single workspace.",
  //   longDescription: [
  //     "XChangeMLS streamlines how agents and clients work with MLS data: an agent web portal for listing management, a client portal for browsing, and a dedicated data server keeping everything in sync.",
  //     "Built with Next.js on the frontend and Node.js REST APIs over MongoDB on the backend, with RESO certification work underway for seamless industry data exchange.",
  //   ],
  //   techStack: ["Next.js", "MongoDB", "Node.js", "REST APIs"],
  //   features: [
  //     "Agent web portal for listing management",
  //     "Client web portal for browsing MLS data",
  //     "Dedicated MLS data server and sync",
  //     "RESO-certified data exchange (in progress)",
  //   ],
  //   liveUrl: "https://xchangemls.com",
  //   // githubUrl: "https://github.com/…",
  //   card: {
  //     layout: "compact",
  //     label: "REAL ESTATE",
  //     summary: "MLS exchange for agents: synced listings, advanced search and lead management in one workspace."
  //   },
  //   image: "/projects/xchangemls.jpg",
  //   imageAlt: "XChangeMLS homepage — Africa's real estate marketplace with property search",
  // },
  // {
  //   title: "Stickball Dashboard",
  //   slug: "stickball-dashboard",
  //   tag: "SaaS",
  //   description:
  //     "SaaS management dashboard for the Stickball learning platform — content, users, and engagement analytics at a glance.",
  //   longDescription: [
  //     "Stickball Dashboard gives administrators a single view of everything happening on the platform: content, user activity, and engagement trends.",
  //     "Built on Next.js with the Pages Router, heavy data views stay responsive thanks to TanStack Query's caching and background refetching, with Zustand handling feature-level state and Material UI providing the component foundation.",
  //   ],
  //   techStack: [
  //     "Next.js (Pages Router)",
  //     "TanStack Query",
  //     "Zustand",
  //     "Material UI",
  //   ],
  //   features: [
  //     "Role-based management dashboards",
  //     "Content and user management tools",
  //     "Engagement analytics and reporting views",
  //     "Cached, paginated data flows that stay responsive",
  //   ],
  //   liveUrl: "https://manage.stickball.biz",
  //   // githubUrl: "https://github.com/…",
  //   card: {
  //     layout: "compact",
  //     label: "SAAS",
  //     summary: "SaaS management dashboard for the Stickball learning platform — content, users, and engagement analytics at a glance."
  //   },
  //   image: "/projects/stickball-dashboard.jpg",
  //   imageAlt: "Stickball admin platform sign-in screen",
  // },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
