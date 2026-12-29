export type ProjectSection = {
  heading: string;
  body: string;
};

export type Project = {
  id: string;
  number: string;
  title: string;
  description: string;
  summary: string;
  role: string;
  context: string;
  year: string;
  tech: string[];
  liveUrl?: string;
  embeddable?: boolean;
  sourceUrl?: string;
  image?: string;
  accent: string;
  highlights: string[];
  sections: ProjectSection[];
};

type ProjectInput = Omit<Project, "number">;

// Ordered best to least, so the gallery opens on the strongest work.
// The number on each card comes from this order.
const ordered: ProjectInput[] = [
  {
    id: "pharmacare",
    title: "Dr. Abdalkarim PharmaCare",
    description:
      "A complete pharmacy system for a working pharmacy in Egypt: online ordering, WhatsApp orders, a cashier screen, an admin dashboard, role based access, and an offline mode that keeps selling when the connection drops.",
    summary:
      "A pharmacy system that runs a working pharmacy: storefront, WhatsApp orders, a cashier screen, an admin dashboard, and an offline mode that keeps selling when the connection drops.",
    role: "Solo build: product, interface, data model",
    context: "Full stack · Client work",
    year: "2026",
    tech: ["Next.js", "TypeScript", "Supabase", "PostgreSQL", "Zustand", "IndexedDB"],
    liveUrl: "https://abdalkarim-pharmacare.vercel.app",
    embeddable: true,
    sourceUrl: "https://github.com/mohamedkhaledcs/Dr.Abdalkarim-PharmaCare-System",
    image: "/projects/pharmacare.webp",
    accent: "#22c55e",
    highlights: [
      "Storefront, WhatsApp ordering and a cashier screen in one app",
      "Role based access for owner, cashier and customer",
      "Offline sales queued in IndexedDB and synced when the connection returns",
      "Admin dashboard for products, stock, orders and prescription rules",
      "A 25,448 product catalog with search, filters and categories",
    ],
    sections: [
      {
        heading: "The problem",
        body: "The pharmacy ran on paper and WhatsApp messages. Orders were easy to lose, stock drifted away from what was actually on the shelf, and the cashier had no single screen for the day. It needed one system that covers the counter, the storefront and the back office at the same time.",
      },
      {
        heading: "What I built",
        body: "A Next.js app on Supabase with four surfaces: a public storefront with search and cart, WhatsApp ordering for customers who never leave the app, a cashier screen for walk in sales, and an admin dashboard for products, stock, orders and staff roles. Owner, cashier and customer each see only what they need.",
      },
      {
        heading: "Offline first, because the connection is not",
        body: "The pharmacy's internet drops, so the app keeps a local copy of the catalog and queues sales in IndexedDB. When the connection comes back, the queue syncs and the stock numbers settle.",
      },
      {
        heading: "Prescription rules that match the law",
        body: "Only controlled medicines are marked prescription only, decided by medicine schedule rather than a short allow list: narcotics and opioids, tramadol, pregabalin, sedatives and barbiturates, stimulants, and general anesthetics. Everything else, vitamins included, can be ordered normally.",
      },
    ],
  },
  {
    id: "bench-store",
    title: "BENCH Store",
    description:
      "A desk setup storefront with 695 real products and 52 categories: search, filters, compare, wishlist, cart, checkout, order tracking, an admin panel, dark mode, and full Arabic and English switching.",
    summary:
      "A desk setup store built to be used, not just looked at: 695 real products, search that forgives typos, filters that stay in the URL, compare, wishlist, checkout, and a full Arabic and English interface.",
    role: "Design and build",
    context: "Frontend · Ecommerce",
    year: "2026",
    tech: ["React", "TypeScript", "Vite", "Tailwind CSS"],
    liveUrl: "https://bench-store.vercel.app",
    embeddable: true,
    sourceUrl: "https://github.com/mohamedkhaledcs/bench-store",
    image: "/projects/bench.webp",
    accent: "#f4f1ea",
    highlights: [
      "695 products across 52 categories, with real names, photos and EGP prices",
      "Search that tolerates typos and suggests the closest match",
      "Filters, sorting and pagination kept in the URL, so a view can be shared or reloaded",
      "Wishlist and compare up to three products side by side",
      "Cart, checkout, promo codes and bundles",
      "Order tracking with cancel and a 14 day return window",
      "Full Arabic and English with RTL, including the admin panel",
    ],
    sections: [
      {
        heading: "The problem",
        body: "Most store projects stop at a grid of cards. I wanted the parts that make a store feel real: search, filtering, variants, a cart that survives a reload, an admin panel, and a second language that is not bolted on at the end.",
      },
      {
        heading: "What I built",
        body: "A React, TypeScript and Vite app with Tailwind. The catalog covers desks, chairs, keyboards, mice, headsets, monitors and the small things around them, sourced with real product photos and prices from Egyptian shops. Filters, sorting and pagination live in the URL; wishlist and compare sit in local state; checkout covers card, InstaPay and cash on delivery as a demo flow.",
      },
      {
        heading: "Two languages, one layout",
        body: "Every screen switches between Arabic and English, including direction and the admin panel. English is the default, and the toggle follows you through the store.",
      },
      {
        heading: "Admin inside the store",
        body: "Products, categories, prices and stock are managed from an admin account in the same interface, so the store can be updated without touching code.",
      },
    ],
  },
  {
    id: "learncs",
    title: "LearnCS",
    description:
      "A bilingual Computer Science learning platform: 9 paths, 40 concepts, 480 questions, and 19 interactive visualizers, with a Next.js front end and an ASP.NET Core backend over PostgreSQL.",
    summary:
      "A bilingual Computer Science learning platform: 9 paths, 40 concepts, 480 questions and 19 interactive visualizers, with a Next.js front end over an ASP.NET Core API.",
    role: "Full stack build",
    context: "Full stack · Education",
    year: "2025",
    tech: ["Next.js", "TypeScript", "ASP.NET Core", "C#", "PostgreSQL"],
    sourceUrl: "https://github.com/mohamedkhaledcs/LearnCS",
    image: "/projects/learncs-cover.webp",
    accent: "#7dd3fc",
    highlights: [
      "9 learning paths and 40 concepts",
      "480 questions with explanations",
      "19 interactive visualizers for data structures and algorithms",
      "Arabic and English with full RTL and LTR switching",
      "Progress tracked per concept",
      "Next.js front end, ASP.NET Core API, PostgreSQL",
    ],
    sections: [
      {
        heading: "The problem",
        body: "Computer Science basics are usually taught as long walls of text. The ideas click when you can move the data yourself, so every concept here comes with a visualizer and a set of questions.",
      },
      {
        heading: "What I built",
        body: "Nine paths that move from programming basics to data structures, algorithms and databases. Each concept has a short explanation, a visualizer you can step through, and questions that check the idea rather than the wording.",
      },
      {
        heading: "Bilingual from the start",
        body: "Arabic and English are both first class, with direction switching per page and technical terms kept readable in both languages.",
      },
      {
        heading: "How it is built",
        body: "A Next.js and TypeScript front end talks to a separate ASP.NET Core API over PostgreSQL, so content and progress live in one place and the interface stays fast.",
      },
    ],
  },
  {
    id: "nova-script",
    title: "NovaScript",
    description:
      "A space mission simulator where you design a spacecraft, spend resources, and live with the engineering decisions you make. Built for a competition, bilingual, and playable offline.",
    summary:
      "A space mission simulator built for a competition: design a spacecraft, spend a limited budget, and live with the engineering trade offs you chose.",
    role: "Design and build, competition entry",
    context: "Frontend · Game",
    year: "2025",
    tech: ["React", "TypeScript", "Vite", "Tailwind CSS"],
    liveUrl: "https://n0va-script.vercel.app",
    embeddable: true,
    sourceUrl: "https://github.com/mohamedkhaledcs/nova-script",
    image: "/projects/nova.webp",
    accent: "#38bdf8",
    highlights: [
      "Mission planning under a fixed budget",
      "Spacecraft parts with real trade offs between mass, cost and performance",
      "Bilingual interface",
      "Playable offline once loaded",
      "React, TypeScript, Vite and Tailwind",
    ],
    sections: [
      {
        heading: "The problem",
        body: "Most space games hand you a ship and a launch button. I wanted the decisions before the launch to be the game: every part costs mass and money, and the outcome depends on how you balance them.",
      },
      {
        heading: "What I built",
        body: "A simulator where you assemble a spacecraft from parts, watch the budget and mass change as you choose, then run the mission. The interface stays readable at small sizes and keeps working offline once the app has loaded.",
      },
      {
        heading: "Built for a competition",
        body: "The project was my entry for a competition, so the scope was fixed and the deadline was real. That pressure is why the whole flow fits on one screen without a tutorial.",
      },
    ],
  },
  {
    id: "sadaqah-jariyah",
    title: "Sadaqah Jariyah",
    description:
      "A memorial charity site built for a real family: Quran verses, duas, and daily remembrances, in Arabic RTL with a calm, respectful reading experience.",
    summary:
      "A memorial charity site for a real family: Quran verses, duas and daily remembrances in Arabic, built to be read calmly on a phone.",
    role: "Design and build, client work",
    context: "Frontend · Client work",
    year: "2025",
    tech: ["Next.js", "TypeScript", "Tailwind CSS"],
    liveUrl: "https://sherif-ezzat.vercel.app",
    embeddable: true,
    sourceUrl: "https://github.com/mohamedkhaledcs/sherif-ezzat-sadaqah-jariyah",
    image: "/projects/sadaqah.webp",
    accent: "#5f8a6b",
    highlights: [
      "Arabic RTL typography with a comfortable reading measure",
      "Sections for verses, duas and daily remembrances",
      "Quiet motion that never interrupts reading",
      "Next.js and Tailwind, fast on a phone",
    ],
    sections: [
      {
        heading: "The brief",
        body: "A family asked for a page they could share in memory of someone: something calm, respectful, and easy to open on a phone at any time of day.",
      },
      {
        heading: "What I built",
        body: "An Arabic RTL site with verses, duas and daily remembrances, set in a reading first layout with generous spacing and a single accent color. Motion stays out of the way: content fades in and nothing moves while you read.",
      },
      {
        heading: "After launch",
        body: "The site is live for the family and shared by link. It runs on Next.js and Tailwind and stays fast on a phone, which is where almost everyone opens it.",
      },
    ],
  },
  {
    id: "egypt-travel-guide",
    title: "Egypt Travel Guide",
    description:
      "A bilingual travel guide to Egypt with places, food, activities and itineraries, plus a light and dark theme and a fully static build on GitHub Pages.",
    summary:
      "A bilingual travel guide to Egypt with places, food, activities and ready made itineraries, built as a static site that loads fast anywhere.",
    role: "Design and build",
    context: "Frontend · Content",
    year: "2025",
    tech: ["HTML", "CSS", "JavaScript"],
    liveUrl: "https://mohamedkhaledcs.github.io/egypt-travel-guide/",
    embeddable: true,
    sourceUrl: "https://github.com/mohamedkhaledcs/egypt-travel-guide",
    image: "/projects/egypt.webp",
    accent: "#d8c3a5",
    highlights: [
      "Bilingual content with a language switch",
      "Light and dark themes",
      "Itineraries that work on a phone while travelling",
      "Static build on GitHub Pages, no framework",
    ],
    sections: [
      {
        heading: "Why it exists",
        body: "I wanted a content heavy site with no framework: real pages, real text, real images, and a layout that still reads well on a small screen. Egypt was the subject because I know the places and could write them honestly.",
      },
      {
        heading: "What is inside",
        body: "Places by city, food, activities and itineraries, in English and Arabic, with a light and dark theme. The whole site is static HTML, CSS and JavaScript, so it loads fast and costs nothing to host.",
      },
    ],
  },
  {
    id: "grid-tech-store",
    title: "Grid Tech Store",
    description:
      "A responsive tech store built around CSS Grid: product cards, hover states, and a layout that holds together from phone to desktop.",
    summary:
      "A responsive tech store built around CSS Grid, made to practise layout that holds together from a phone to a wide desktop.",
    role: "Design and build",
    context: "Frontend · Practice",
    year: "2025",
    tech: ["HTML", "CSS", "CSS Grid", "Flexbox"],
    liveUrl: "https://mohamedkhaledcs.github.io/grid-tech-store/",
    embeddable: true,
    sourceUrl: "https://github.com/mohamedkhaledcs/grid-tech-store",
    image: "/projects/grid.webp",
    accent: "#94a3b8",
    highlights: [
      "Layout built with CSS Grid and named areas",
      "Product cards with hover states",
      "Responsive from 360px up",
      "No framework and no build step",
    ],
    sections: [
      {
        heading: "Why it exists",
        body: "A deliberate practice piece. Before leaning on Tailwind for everything, I wanted the grid rules in my hands: areas, tracks, gaps, and how a card behaves when the column count changes.",
      },
      {
        heading: "What I built",
        body: "A store front with a header, category strip and product grid that reflows from one column to four, with hover states and a layout that never breaks in between.",
      },
    ],
  },
  {
    id: "abohelmy-cafe",
    title: "Abohelmy Cafe",
    description:
      "A cafe site built with plain HTML, CSS and JavaScript: menu sections, a warm visual identity, and a small script layer for the interactions.",
    summary:
      "A cafe site with a warm identity, a menu that is easy to scan, and just enough JavaScript for the interactions.",
    role: "Design and build",
    context: "Frontend · Practice",
    year: "2024",
    tech: ["HTML", "CSS", "JavaScript"],
    liveUrl: "https://mohamedkhaledcs.github.io/abohelmy-cafe/",
    embeddable: true,
    sourceUrl: "https://github.com/mohamedkhaledcs/abohelmy-cafe",
    image: "/projects/cafe.webp",
    accent: "#d4a373",
    highlights: [
      "Menu sections that scan quickly on a phone",
      "Warm, high contrast identity",
      "Plain HTML, CSS and JavaScript",
    ],
    sections: [
      {
        heading: "Why it exists",
        body: "One of my first real pages: a small cafe that needed a menu online. No framework, no build step, just a page that loads fast and looks like the place.",
      },
      {
        heading: "What I learned",
        body: "How much of a site is spacing and type. Most of the work went into making the menu readable and keeping the sections from feeling crowded.",
      },
    ],
  },
];

export const projects: Project[] = ordered.map((project, index) => ({
  ...project,
  number: String(index + 1).padStart(2, "0"),
}));

export function getProject(id: string) {
  return projects.find((project) => project.id === id);
}

export function getNextProject(id: string) {
  const index = projects.findIndex((project) => project.id === id);
  if (index === -1) return undefined;
  return projects[(index + 1) % projects.length];
}
