export type ExperienceEntry = {
  company: string;
  role: string;
  period: string;
  location?: string;
  summary: string;
  bullets: string[];
};

export const experience: ExperienceEntry[] = [
  {
    company: "Acolyte Living",
    role: "Full-Stack Developer Intern",
    period: "May 2026 — Present",
    location: "Gurugram",
    summary:
      "Working across frontend and backend development for production web applications, contributing to client-facing applications, CRM modules, dynamic websites, APIs, database operations, CMS integrations, and ongoing production maintenance.",
    bullets: [
      "Delivered full-stack features across 6+ client projects, engaging directly with clients to translate business needs into technical specifications — including a dynamic questionnaire engine with 50 questions and real-time conditional branching logic.",
      "Designed and shipped a custom scroll-motion interactive experience for a client site, triggered on questionnaire completion, to improve engagement and visual polish.",
      "Migrated a static SEO lead-capture form into a dedicated CRM module, and rebuilt a static offers section into a dynamic, backend-driven system integrated with the CRM — enabling offer updates without a code deployment.",
      "Maintain and optimize responsive frontend and backend features across 6+ live production client sites using React.js, Next.js, and PostgreSQL; debug production issues, resolve API and integration failures, and manage Git/GitHub workflows.",
    ],
  },
  {
    company: "NeuroNexus Innovations",
    role: "Web Development Intern",
    period: "Apr 2025 — May 2025",
    summary:
      "Built and optimized a responsive analytics dashboard using React.js and REST APIs within an Agile sprint workflow.",
    bullets: [
      "Built and optimized a responsive dashboard using React.js and REST APIs, reducing page load time by 30% and improving data visualization efficiency for 50+ users.",
      "Integrated RESTful APIs and managed component state to ensure seamless data flow across the dashboard.",
      "Delivered features on schedule within an Agile sprint workflow.",
    ],
  },
];

export const experienceHighlights = [
  { value: "6+", label: "Client Projects" },
  { value: "6+", label: "Live Production Sites" },
  { value: "30%", label: "Faster Dashboard Load Time" },
  { value: "1", label: "Solo-Built Platform, HIM" },
];
