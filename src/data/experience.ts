export type ExperienceItem = {
  id: string;
  year: string;
  organization: string;
  role: string;
  description: string;
  topics: string[];
};

export const experience: ExperienceItem[] = [
  {
    id: "iti-2026",
    year: "2026",
    organization: "ITI",
    role: "Frontend Trainee",
    description:
      "Intensive frontend training focused on modern UI development, component thinking, and shipping polished interfaces.",
    topics: ["React", "UI Architecture", "Frontend Craft"],
  },
  {
    id: "gdg-2026",
    year: "2026",
    organization: "GDG Obour",
    role: "Frontend Instructor",
    description:
      "Teaching frontend fundamentals and helping others build clearer mental models for how the web works.",
    topics: ["Teaching", "Frontend", "Mentorship"],
  },
  {
    id: "iti-2025",
    year: "2025",
    organization: "ITI",
    role: "Frontend Trainee",
    description:
      "Training track covering software testing fundamentals alongside frontend development practices.",
    topics: ["Software Testing", "React", "Quality"],
  },
];
