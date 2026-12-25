export type SkillGroup = {
  label: string;
  items: string[];
};

export const stack: SkillGroup[] = [
  {
    label: "Frontend",
    items: [
      "HTML",
      "CSS",
      "JavaScript",
      "TypeScript",
      "React",
      "Next.js",
      "Tailwind CSS",
      "Bootstrap",
      "GSAP",
      "Framer Motion",
      "Three.js",
    ],
  },
  {
    label: "Backend",
    items: [
      "C#",
      ".NET",
      "ASP.NET MVC",
      "Web API",
      "Web Application Architecture",
    ],
  },
];

export const csFoundations = [
  "Data Structures",
  "OOP",
  "Databases",
  "Algorithms",
  "System Analysis & Design",
  "Problem Solving | C++",
] as const;

export const buildNotes = {
  focus: "Frontend Development",
  building: "Interactive web experiences",
  learning: "React / Next.js / GSAP",
} as const;
