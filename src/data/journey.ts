export type JourneyItem = {
  id: string;
  period: string;
  title: string;
  summary: string;
};

export const journey: JourneyItem[] = [
  {
    id: "beginning",
    period: "2023 / 24",
    title: "The Beginning",
    summary:
      "Started building a foundation in Computer Science — logic, structure, and how software actually fits together.",
  },
  {
    id: "exploration",
    period: "2024 / 25",
    title: "Exploration",
    summary:
      "Moved into backend with C# and .NET. Learned how APIs, architecture, and application flow work behind the interface.",
  },
  {
    id: "iti",
    period: "Summer 2025",
    title: "ITI Training",
    summary:
      "Hands-on training that sharpened software testing discipline and pushed me deeper into React and modern frontend craft.",
  },
  {
    id: "deeper",
    period: "2025 / 26",
    title: "Deeper Learning",
    summary:
      "Grew through teaching as a GDG Obour Frontend Instructor — explaining concepts made my own understanding sharper.",
  },
  {
    id: "current",
    period: "2026 / 27",
    title: "Current Direction",
    summary:
      "Focused on frontend engineering — interfaces, motion, and experiences that feel intentional and alive.",
  },
];
