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
    role: "Full Stack Developer Intern",
    period: "May 2026 - Present",
    summary: "Building and maintaining client web applications and internal tools.",
    bullets: [
      "Developed, deployed and maintained full-stack web applications across 8+ client projects using React.js, Next.js, Node.js and PostgreSQL.",
      "Developed an interactive AMP for Email system capable of sending 20,000 emails per minute; campaign management dashboard is in progress.",
      "Engineered a 50+ question conditional questionnaire that drove 1,000+ launch registrations at a 50% completion rate; integrated CRM lead capture that recorded 1,200+ leads.",
      "Designed reusable Sanity CMS schemas for property and review pages, reducing content management workload by 67%.",
      "Integrated Sanity CMS, improved technical SEO and frontend performance, debugged REST APIs, and wrote unit and API tests with Jest and Postman.",
    ],
  },
  {
    company: "NeuroNexus Innovations",
    role: "Web Development Intern",
    period: "Apr 2025 - May 2025",
    summary: "Built a responsive React dashboard using REST APIs in an Agile sprint workflow.",
    bullets: [
      "Cut dashboard page load time by 30% for 50+ users through responsive UI and optimized component state management.",
      "Delivered assigned features on schedule within the sprint workflow.",
    ],
  },
];

export const experienceHighlights = [
  { value: "8+", label: "Client projects" },
  { value: "1,000+", label: "Launch registrations" },
  { value: "20,000", label: "Emails per minute" },
  { value: "67%", label: "Less CMS workload" },
];
