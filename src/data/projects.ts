

export type Project = {
  id: string;
  number: string;
  title: string;
  description: string;
  context: string;
  tech: string[];
  liveUrl?: string;
  sourceUrl?: string;
  image?: string;
  accent: string;
};

export const projects: Project[] = [
  {
    id: "restaurant-app",
    number: "01",
    title: "Restaurant",
    description:
      "A restaurant-focused web application built around a practical service and ordering experience.",
    context: "Full-stack · Academic / Practice",
    tech: ["C#", "ASP.NET MVC", ".NET"],
    sourceUrl: "https://github.com/Hussein-Hashiem/Restaurant",
    image: "/projects/restaurant.webp",
    accent: "#3b82f6",
  },

  {
    id: "electronic-devices-ecommerce",
    number: "02",
    title: "Electronic Devices Ecommerce",
    description:
      "An electronics ecommerce experience focused on product browsing, catalog structure, and a polished shopping flow.",
    context: "Frontend · Ecommerce",
    tech: ["HTML", "CSS", "JavaScript", "Bootstrap 5"],
    sourceUrl:
      "https://github.com/mohamedkhaledcs/Electronic-Devices-Ecommerce",
    image: "/projects/electronic-devices-ecommerce.webp",
    accent: "#38bdf8",
  },

  {
    id: "sadaqah-jariyah",
    number: "03",
    title: "Sadaqah Jariyah",
    description:
      "A donation-focused web experience designed around clarity, trust, and a simple giving flow.",
    context: "Frontend · Community",
    tech: ["Next.js", "TypeScript", "CSS"],
    sourceUrl:
      "https://github.com/mohamedkhaledcs/sherif-ezzat-sadaqah-jariyah",
    liveUrl: "https://sherif-ezzat.vercel.app",
    image: "/projects/sadaqah-jariyah.webp",
    accent: "#22c55e",
  },

  {
    id: "abohelmy-cafe",
    number: "04",
    title: "Abohelmy Cafe",
    description:
      "A cafe website focused on visual presentation, menu structure, and a warm branded experience.",
    context: "Frontend · Client-style",
    tech: ["HTML", "CSS", "JavaScript"],
    sourceUrl: "https://github.com/mohamedkhaledcs/abohelmy-cafe",
    image: "/projects/abohelmy-cafe.webp",
    accent: "#d4a373",
  },

  {
    id: "pharmacare",
    number: "05",
    title: "Dr. Abdalkarim PharmaCare",
    description:
      "A full-stack pharmacy management system with ordering, POS, admin tools, authentication, and offline support.",
    context: "Full-stack · Management System",
    tech: [
      "Next.js",
      "React",
      "TypeScript",
      "Supabase",
      "PostgreSQL",
      "Zustand",
      "IndexedDB",
    ],
    sourceUrl:
      "https://github.com/mohamedkhaledcs/Dr.Abdalkarim-PharmaCare-System",
    image: "/projects/pharmacare.webp",
    accent: "#06b6d4",
  },

  {
    id: "abo-alfadl-portfolio",
    number: "06",
    title: "Abo Alfadl Portfolio",
    description:
      "A modern responsive portfolio exploring personal identity, content structure, and clean interface design.",
    context: "Frontend · Portfolio",
    tech: ["HTML", "CSS"],
    sourceUrl:
      "https://github.com/mohamedkhaledcs/abo-alfadl-portfolio",
    liveUrl: "https://abo-alfadl-portfolio.vercel.app",
    image: "/projects/abo-alfadl-portfolio.webp",
    accent: "#e2e8f0",
  },

  {
    id: "grid-tech-store",
    number: "07",
    title: "Grid Tech Store",
    description:
      "A responsive tech store exploring product grids, CSS layouts, hover effects, animations, and responsive design.",
    context: "Frontend · Ecommerce",
    tech: ["HTML", "CSS", "CSS Grid", "Flexbox", "CSS Animations"],
    sourceUrl:
      "https://github.com/mohamedkhaledcs/grid-tech-store",
    liveUrl: "https://mohamedkhaledcs.github.io/grid-tech-store",
    image: "/projects/grid-tech-store.webp",
    accent: "#94a3b8",
  },

  {
    id: "learncs",
    number: "08",
    title: "LearnCS",
    description:
      "A learning-focused Computer Science project designed to make technical study materials easier to explore.",
    context: "Frontend · Education",
    tech: ["HTML", "CSS", "JavaScript"],
    // Add the real GitHub URL when you send it.
    image: "/projects/learncs.webp",
    accent: "#7dd3fc",
  },

];

