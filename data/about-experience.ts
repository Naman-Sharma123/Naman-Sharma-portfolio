import type { ExperienceEntry } from "@/data/experience";

export const aboutExperience: ExperienceEntry[] = [
  {
    company: "Acolyte Living",
    role: "Software Developer",
    period: "Nov 2026 - Present",
    type: "Full-Time",
    summary:
      "Focusing on backend architecture, server deployments, large-scale web scraping, and revamping the core Acolyte Living platform.",
    bullets: [
      "Revamped the platform across frontend, backend, and database layers, integrating dynamic data for 20,000+ properties.",
      "Built and scaled 10+ production web scrapers, including authenticated workflows.",
      "Managed server deployments and production hosting for client and internal projects.",
    ],
    technologies: [
      "Node.js",
      "Next.js",
      "React.js",
      "TypeScript",
      "PostgreSQL",
      "Web Scraping",
      "Server Deployment",
      "REST APIs",
    ],
  },
  {
    company: "Acolyte Living",
    role: "Full Stack Developer Intern",
    period: "May 2026 - Nov 2026",
    type: "Internship",
    summary:
      "Worked directly with clients to turn requirements into live websites, CRM workflows, and internal tools from discovery through deployment.",
    bullets: [
      "Built a 50+ question conditional questionnaire for HIM’s launch, which received 1,000+ registrations within 24 hours.",
      "Integrated lead-capture and CRM workflows and built dynamic features for client projects.",
      "Contributed to Sanity CMS schemas and content migration workflows for property and review pages.",
      "Debugged production REST APIs and integration issues, and wrote unit and API tests with Jest and Postman.",
    ],
    technologies: [
      "React.js",
      "Next.js",
      "Node.js",
      "PostgreSQL",
      "Sanity CMS",
      "GSAP",
      "Jest",
      "Postman",
    ],
  },
  {
    company: "NeuroNexus Innovations",
    role: "Web Development Intern",
    period: "Apr 2025 - May 2025",
    type: "Internship",
    summary:
      "Built a responsive React dashboard using REST APIs in an Agile sprint workflow.",
    bullets: [
      "Cut dashboard page load time by 30% for 50+ users through responsive UI and optimized component state management.",
      "Delivered assigned features on schedule within the sprint workflow.",
    ],
    technologies: ["React.js", "JavaScript", "REST APIs", "Tailwind CSS"],
  },
];

export const aboutExperienceHighlights = [
  { value: "8+", label: "Projects shipped" },
  { value: "20,000+", label: "Properties connected" },
  { value: "~20,000", label: "Jobs collected" },
  { value: "10+", label: "Scrapers built" },
  { value: "1,000+", label: "Launch sign-ups" },
];
