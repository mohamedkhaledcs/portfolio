export type ExperienceItem = {
  id: string;
  period: string;
  organization: string;
  role: string;
  description: string;
  points: string[];
  topics: string[];
};

export const experience: ExperienceItem[] = [
  {
    id: "ieee",
    period: "Present",
    organization: "IEEE Obour CS Student Branch",
    role: "Front-End Track Lead",
    description:
      "Leading the front-end track: planning what gets taught, running the sessions, and mentoring students who are starting with React and the web.",
    points: [
      "Runs the front-end track and its sessions",
      "Mentors students on React and Next.js",
      "Builds the examples and material the track uses",
    ],
    topics: ["Leadership", "React", "Teaching"],
  },
  {
    id: "gdg",
    period: "Former",
    organization: "GDG",
    role: "Frontend Mentor",
    description:
      "Mentored front-end learners, reviewed their work, and helped them get from tutorials to something they built and shipped themselves.",
    points: ["Mentored front-end learners", "Reviewed projects and gave feedback"],
    topics: ["Mentorship", "Frontend"],
  },
  {
    id: "iti",
    period: "Three rounds",
    organization: "ITI",
    role: "Frontend Trainee",
    description:
      "Completed three rounds of training at the Information Technology Institute, covering front-end development and software testing fundamentals.",
    points: ["Front-end development track", "Software testing fundamentals"],
    topics: ["React", "Testing", "Frontend"],
  },
  {
    id: "sharebite",
    period: "2026 / 27",
    organization: "Graduation project",
    role: "ShareBite · team of nine",
    description:
      "A food-surplus platform that connects donors with charities: React and Next.js web app, ASP.NET Web API, Flutter mobile and SQL Server.",
    points: [
      "System analysis, ERD and the project book",
      "Web app in React and Next.js",
      "One of nine on the team",
    ],
    topics: ["Next.js", "ASP.NET", "SQL Server"],
  },
  {
    id: "al-meezan",
    period: "2026",
    organization: "Client work",
    role: "Al-Meezan, legal platform",
    description:
      "A paid client build in Next.js: a legal platform taken from the client's own prototype and requirements to a working front end.",
    points: ["Next.js front end", "Built from the client's prototype"],
    topics: ["Next.js", "Client work"],
  },
];
