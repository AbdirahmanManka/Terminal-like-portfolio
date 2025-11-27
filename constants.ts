import { Project, Experience } from "./types";

export const USER_NAME = "abdirahman";
export const HOST_NAME = "terminal";
export const FULL_NAME = "Abdirahman Farah Omar";
export const TITLE = "Full-Stack Developer | Machine Learning Enthusiast";

export const AVAILABLE_COMMANDS = [
  "help",
  "about",
  "projects",
  "skills",
  "experience",
  "education",
  "contact",
  "ask <question>",
  "clear",
];

export const PROJECTS: Project[] = [
  {
    name: "Smart Applications Feature Delivery",
    description:
      "Contributed ReactJS + Ant Design interfaces and Node.js + MongoDB services to roll out new enterprise software capabilities within four months.",
    tech: ["ReactJS", "Ant Design", "Node.js", "MongoDB"],
  },
  {
    name: "Mindhub Coding & Robotics Curriculum",
    description:
      "Designed lesson plans and live demos that simplify programming and robotics fundamentals for students in an interactive lab setting.",
    tech: ["Python", "Arduino", "Educational Tooling"],
  },
  {
    name: "M-Lugha Web Platform",
    description:
      "Maintained Django-based portals with secure authentication, REST APIs, and PostgreSQL data models supporting education content delivery.",
    tech: ["Django", "PostgreSQL", "REST APIs", "Auth"],
  },
  {
    name: "Analytics Playbooks",
    description:
      "Produced Power BI dashboards and PMP-aligned project documentation to monitor operational KPIs and guide process improvements.",
    tech: ["Power BI", "PMP", "Data Analytics"],
  },
];

export const EXPERIENCE: Experience[] = [
  {
    role: "Software Developer (ReactJS • Ant Design • Node.js • MongoDB)",
    company: "Smart Applications Group",
    period: "4-month contract",
    description:
      "Built and enhanced software features alongside senior developers, strengthening problem-solving, debugging, and code optimization skills.",
  },
  {
    role: "Coding & Robotics Tutor",
    company: "Mindhub Academy",
    period: "Jan 2025 — May 2025",
    description:
      "Taught programming fundamentals and robotics concepts, translating complex topics into clear explanations for an interactive classroom.",
  },
  {
    role: "Web Developer",
    company: "M-Lugha",
    period: "Aug 2025 — Dec 2025",
    description:
      "Implemented Django web applications with secure authentication, REST APIs, and PostgreSQL data models to ensure reliable storage and retrieval.",
  },
];

export const SKILLS = [
  "Technical Focus: Project management, robotics, automation",
  "Languages: C, C++, C#, Python, JavaScript",
  "Frameworks/Libraries: ReactJS, Next.js, Django, React Native, Tailwind CSS",
  "Backend & Databases: Node.js, Django REST Framework, PostgreSQL, MongoDB",
  "Certifications: Google Data Analytics, PMP, Power BI (Data Dev), IBM Machine Learning",
];

export const EDUCATION = [
  "Bachelor of Science in Computer Science",
  "Jomo Kenyatta University of Agriculture and Technology (JKUAT) | Major in Software Development & Machine Learning",
  "2019 — 2024",
  "Greenlight High School | KCSE: B plain (64 points)",
];

export const WELCOME_MESSAGE = [
  `Hey there 👋, I'm ${FULL_NAME}.`,
  "Computer Science graduate from JKUAT delivering full-stack, ML, and data solutions with a hands-on, collaborative mindset.",
  "Type 'help' for commands or 'ask' to chat with my AI pair.",
];