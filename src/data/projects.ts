export type Project = {
  id: string;
  number: string;
  title: string;
  description: string;
  context: string;
  year: string;
  tech: string[];
  liveUrl?: string;
  sourceUrl?: string;
  image?: string;
  accent: string;
};

// Ordered best to least, so the gallery opens on the strongest work.
export const projects: Project[] = [
  {
    id: "pharmacare",
    number: "01",
    title: "Dr. Abdalkarim PharmaCare",
    description:
      "A complete pharmacy system for a working pharmacy in Egypt: online ordering, WhatsApp orders, a cashier screen, an admin dashboard, role based access, and an offline mode that keeps selling when the connection drops.",
    context: "Full stack · Client work",
    year: "2026",
    tech: ["Next.js", "TypeScript", "Supabase", "PostgreSQL", "Zustand", "IndexedDB"],
    liveUrl: "https://abdalkarim-pharmacare.vercel.app",
    sourceUrl: "https://github.com/mohamedkhaledcs/Dr.Abdalkarim-PharmaCare-System",
    image: "/projects/pharmacare-cover.webp",
    accent: "#22c55e",
  },
  {
    id: "bench-store",
    number: "02",
    title: "BENCH Store",
    description:
      "A desk setup storefront with 695 real products and 52 categories: search, filters, compare, wishlist, cart, checkout, order tracking, an admin panel, dark mode, and full Arabic and English switching.",
    context: "Frontend · Ecommerce",
    year: "2026",
    tech: ["React", "TypeScript", "Vite", "Tailwind CSS"],
    liveUrl: "https://bench-store.vercel.app",
    sourceUrl: "https://github.com/mohamedkhaledcs/bench-store",
    image: "/projects/bench.webp",
    accent: "#f4f1ea",
  },
  {
    id: "nova-script",
    number: "03",
    title: "NovaScript",
    description:
      "A space mission simulator where you design a spacecraft, spend resources, and live with the engineering decisions you make. Built for a competition, bilingual, and playable offline.",
    context: "Frontend · Game",
    year: "2025",
    tech: ["React", "TypeScript", "Vite", "Tailwind CSS"],
    liveUrl: "https://n0va-script.vercel.app",
    sourceUrl: "https://github.com/mohamedkhaledcs/nova-script",
    image: "/projects/nova.webp",
    accent: "#38bdf8",
  },
  {
    id: "sadaqah-jariyah",
    number: "04",
    title: "Sadaqah Jariyah",
    description:
      "A memorial charity site built for a real family: Quran verses, duas, and daily remembrances, in Arabic RTL with a calm, respectful reading experience.",
    context: "Frontend · Client work",
    year: "2025",
    tech: ["Next.js", "TypeScript", "Tailwind CSS"],
    liveUrl: "https://sherif-ezzat.vercel.app",
    sourceUrl: "https://github.com/mohamedkhaledcs/sherif-ezzat-sadaqah-jariyah",
    image: "/projects/sadaqah.webp",
    accent: "#5f8a6b",
  },
  {
    id: "learncs",
    number: "05",
    title: "LearnCS",
    description:
      "A bilingual Computer Science learning platform: 9 paths, 40 concepts, 480 questions, and 19 interactive visualizers, with a Next.js front end and an ASP.NET Core backend over PostgreSQL.",
    context: "Full stack · Education",
    year: "2025",
    tech: ["Next.js", "TypeScript", "ASP.NET Core", "C#", "PostgreSQL"],
    sourceUrl: "https://github.com/mohamedkhaledcs/LearnCS",
    image: "/projects/learncs-cover.webp",
    accent: "#7dd3fc",
  },
  {
    id: "egypt-travel-guide",
    number: "06",
    title: "Egypt Travel Guide",
    description:
      "A bilingual travel guide to Egypt with places, food, activities and itineraries, plus a light and dark theme and a fully static build on GitHub Pages.",
    context: "Frontend · Content",
    year: "2025",
    tech: ["HTML", "CSS", "JavaScript"],
    liveUrl: "https://mohamedkhaledcs.github.io/egypt-travel-guide/",
    sourceUrl: "https://github.com/mohamedkhaledcs/egypt-travel-guide",
    image: "/projects/egypt.webp",
    accent: "#d8c3a5",
  },
  {
    id: "grid-tech-store",
    number: "07",
    title: "Grid Tech Store",
    description:
      "A responsive tech store built around CSS Grid: product cards, hover states, and a layout that holds together from phone to desktop.",
    context: "Frontend · Practice",
    year: "2025",
    tech: ["HTML", "CSS", "CSS Grid", "Flexbox"],
    liveUrl: "https://mohamedkhaledcs.github.io/grid-tech-store/",
    sourceUrl: "https://github.com/mohamedkhaledcs/grid-tech-store",
    image: "/projects/grid.webp",
    accent: "#94a3b8",
  },
  {
    id: "abohelmy-cafe",
    number: "08",
    title: "Abohelmy Cafe",
    description:
      "A cafe site built with plain HTML, CSS and JavaScript: menu sections, a warm visual identity, and a small script layer for the interactions.",
    context: "Frontend · Practice",
    year: "2024",
    tech: ["HTML", "CSS", "JavaScript"],
    liveUrl: "https://mohamedkhaledcs.github.io/abohelmy-cafe/",
    sourceUrl: "https://github.com/mohamedkhaledcs/abohelmy-cafe",
    image: "/projects/cafe.webp",
    accent: "#d4a373",
  },
];
