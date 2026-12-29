export const site = {
  name: "Mohamed Khaled",
  title: "Frontend Developer",
  education: "Computer Science student",
  graduation: "Class of 2027",
  location: "Obour, Egypt",
  tagline:
    "Computer Science student building web apps with React and Next.js. Clean interfaces, fast pages, and projects that actually ship.",
  intro:
    "I build front ends that feel calm to use: fast pages, clear structure, and details that hold up when you look closer.",
  email: "mohamedkhaledcs@gmail.com",
  resume: "/resume",
  socials: {
    github: "https://github.com/mohamedkhaledcs",
    linkedin: "https://www.linkedin.com/in/mohamedkhaledcs",
    instagram: "https://www.instagram.com/mohamedkhaledcs",
  },
} as const;

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Journey", href: "#journey" },
  { label: "Work", href: "#work" },
  { label: "Stack", href: "#stack" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
] as const;
