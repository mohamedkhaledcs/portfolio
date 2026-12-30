export type ExperienceRound = {
  label: string;
  detail?: string;
};

export type ExperiencePart = {
  label: string;
  detail: string;
  mine?: boolean;
};

export type ExperienceItem = {
  id: string;
  kind: string;
  period: string;
  organization: string;
  role: string;
  description: string;
  points: string[];
  rounds?: ExperienceRound[];
  parts?: ExperiencePart[];
  topics: string[];
};

// Kept as a list so a new entry is one object: copy a block, change the fields.
export const experience: ExperienceItem[] = [
  {
    id: "ieee",
    kind: "Lead",
    period: "Present",
    organization: "IEEE Obour CS Student Branch",
    role: "Front-End Track Lead",
    description:
      "I run the front-end track at IEEE Obour: deciding what gets taught, leading the sessions, and mentoring students through their first real React work.",
    points: [
      "Plans the track and runs its sessions",
      "Mentors students on React and Next.js",
      "Writes the examples and material the sessions use",
    ],
    topics: ["Leadership", "React", "Teaching"],
  },
  {
    id: "gdg",
    kind: "Mentoring",
    period: "Former",
    organization: "GDG Obour",
    role: "Frontend Mentor",
    description:
      "Mentored front-end learners and reviewed their work, helping them get past tutorials to something they built and shipped themselves.",
    points: ["Mentored front-end learners", "Reviewed projects and gave feedback"],
    topics: ["Mentorship", "Frontend"],
  },
  {
    id: "iti",
    kind: "Training",
    period: "2025 / 2026",
    organization: "Information Technology Institute",
    role: "Frontend Trainee",
    description:
      "Four rounds at ITI across testing, backend and frontend, the most recent one in frontend.",
    points: [],
    rounds: [
      { label: "Frontend", detail: "Aug – Sep 2026" },
      { label: "Frontend", detail: "Aug – Oct 2025" },
      { label: "Backend", detail: "Aug – Sep 2025" },
      { label: "Testing", detail: "Jul 2025" },
    ],
    topics: ["React", "Testing", "Frontend"],
  },
  {
    id: "sharebite",
    kind: "Graduation project",
    period: "2026 / 27",
    organization: "Obour Institutes",
    role: "ShareBite · team of nine",
    description:
      "A food-surplus platform that connects donors with charities. Four parts built in parallel by the team, and the web app is mine: I build that side alone.",
    points: [
      "System analysis, ERD and the project book",
      "One of nine on the team",
    ],
    parts: [
      {
        label: "Web",
        detail: "React · Next.js",
        mine: true,
      },
      { label: "Backend", detail: "ASP.NET Web API" },
      { label: "Mobile", detail: "Flutter" },
      { label: "Data", detail: "Power BI" },
    ],
    topics: ["Next.js", "ASP.NET", "Flutter", "Power BI"],
  },
  {
    id: "al-meezan",
    kind: "Client work",
    period: "2026",
    organization: "Al-Meezan",
    role: "Legal platform",
    description:
      "A paid client build in Next.js: a legal platform taken from the client's own prototype and requirements to a working front end.",
    points: ["Next.js front end", "Built from the client's prototype"],
    topics: ["Next.js", "Client work"],
  },
  {
    id: "restaurant",
    kind: "Build",
    period: "2025",
    organization: "Restaurant platform · team of six, with Hussein Hashiem",
    role: "Ordering, booking and payments",
    description:
      "A team of six built this over 15 to 20 days. I took the restaurant side itself, the backend, and the backend methods behind it: customers see what is free before they leave the house, book the table, order from the menu and pay however they want.",
    points: [
      "Restaurant side, backend, and the backend methods",
      "Book a table and see online whether tables are free",
      "Order from the place, or book a table and go",
      "Pay online or on site",
      "Pay by wallet or by bank account",
    ],
    topics: ["Booking", "Ordering", "Payments"],
  },
];
