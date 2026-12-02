export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  skills: string[];
}

export const skillCategories: SkillCategory[] = [
  {
    id: "languages",
    title: "Languages",
    subtitle: "Core programming & query languages",
    skills: ["JavaScript", "Python", "SQL", "C++", "Java"],
  },
  {
    id: "frontend",
    title: "Frontend",
    subtitle: "Interfaces, design systems & state",
    skills: [
      "React.js",
      "Next.js",
      "Shopify Polaris",
      "Redux",
      "Tailwind CSS",
      "HTML5",
      "CSS3",
    ],
  },
  {
    id: "backend-auth",
    title: "Backend & Auth",
    subtitle: "Services, real-time & security",
    skills: [
      "Node.js",
      "Express.js",
      "NestJS",
      "REST APIs",
      "Socket.IO",
      "OAuth 2.0/1.0",
      "JWT",
    ],
  },
  {
    id: "databases-cloud",
    title: "Databases & Cloud",
    subtitle: "Storage, caching, edge & infra",
    skills: [
      "MongoDB",
      "PostgreSQL",
      "MySQL",
      "Google BigQuery",
      "Redis",
      "Cloudflare",
      "Docker",
      "Git",
    ],
  },
  {
    id: "analytics-tools",
    title: "Analytics & Tools",
    subtitle: "Telemetry, ORMs, billing & AI workflow",
    skills: [
      "Google Analytics 4 (GA4)",
      "Prisma ORM",
      "Razorpay",
      "Cursor",
      "Claude Code",
    ],
  },
];
