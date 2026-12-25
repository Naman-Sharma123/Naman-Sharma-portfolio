export type ExperienceEntry = {
  company: string;
  role: string;
  period: string;
  type: string;
  location?: string;
  summary: string;
  bullets: string[];
  technologies: string[];
};

export type ImpactMetric = {
  value: string;
  numericValue?: number;
  prefix?: string;
  suffix?: string;
  label: string;
  context: string;
};

export const impactMetrics: ImpactMetric[] = [
  {
    value: "8+",
    numericValue: 8,
    suffix: "+",
    label: "Projects shipped",
    context: "Client websites, platforms, and internal tools brought to life.",
  },
  {
    value: "20,000+",
    numericValue: 20000,
    suffix: "+",
    label: "Properties connected",
    context: "Dynamic property data integrated into Acolyte Living.",
  },
  {
    value: "~20,000",
    numericValue: 20000,
    prefix: "~",
    label: "Jobs collected",
    context: "Gathered in one Skye Careers development run.",
  },
  {
    value: "10+",
    numericValue: 10,
    suffix: "+",
    label: "Scrapers built",
    context: "Automated data collection, including authenticated workflows.",
  },
  {
    value: "30%",
    numericValue: 30,
    suffix: "%",
    label: "Faster dashboard",
    context: "Frontend state and REST API optimization for 50+ users at NeuroNexus.",
  },
];

export const experience: ExperienceEntry[] = [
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
      "Worked across client websites, CRM workflows, and interactive launch features from requirements through deployment.",
    bullets: [
      "Built a 50+ question conditional questionnaire for HIM’s launch, which received 1,000+ registrations within 24 hours.",
      "Integrated lead-capture and CRM workflows and built dynamic features for client projects.",
      "Contributed to Sanity CMS schemas and content migration workflows for property and review pages.",
      "Debugged production REST APIs and wrote unit and API tests with Jest and Postman.",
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
      "Built a responsive React analytics dashboard integrated with REST APIs inside an Agile sprint workflow.",
    bullets: [
      "Cut dashboard page load time by 30% for 50+ active users by optimizing component state management and rendering.",
      "Collaborated with backend engineers to integrate REST endpoints and ship sprint deliverables on schedule.",
    ],
    technologies: ["React.js", "JavaScript", "REST APIs", "Tailwind CSS"],
  },
];

export const experienceHighlights = impactMetrics.slice(0, 4).map((m) => ({
  value: m.prefix
    ? `${m.prefix}${m.numericValue?.toLocaleString()}`
    : `${m.numericValue?.toLocaleString()}${m.suffix ?? ""}`,
  label: m.label,
}));
