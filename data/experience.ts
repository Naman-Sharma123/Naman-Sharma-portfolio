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
    label: "Client projects shipped",
    context: "Production websites, CRM integrations, and internal tools delivered at Acolyte Living.",
  },
  {
    value: "1,000+",
    numericValue: 1000,
    suffix: "+",
    label: "Registrations in 24 hours",
    context: "Day-one launch sign-ups driven by the HIM World interactive questionnaire experience.",
  },
  {
    value: "~20,000",
    numericValue: 20000,
    prefix: "~",
    label: "Jobs collected in dev run",
    context: "Automated multi-source scraping and URL resolution pipeline built for Skye Careers.",
  },
  {
    value: "30%",
    numericValue: 30,
    suffix: "%",
    label: "Faster dashboard load time",
    context: "Frontend performance optimization across REST-driven React views for 50+ users.",
  },
  {
    value: "67%",
    numericValue: 67,
    suffix: "%",
    label: "Less CMS workload",
    context: "Reusable Sanity CMS schemas for property and review pages without developer intervention.",
  },
  {
    value: "20,000",
    numericValue: 20000,
    suffix: "/min",
    label: "Emails per minute capability",
    context: "High-throughput interactive AMP for Email pipeline engineered for client campaigns.",
  },
];

export const experience: ExperienceEntry[] = [
  {
    company: "Acolyte Living",
    role: "Software Developer",
    period: "Nov 2026 - Present",
    type: "Full-Time",
    summary:
      "Transitioned to full-time Software Developer focusing on backend architecture, server deployments, large-scale web scraping, and revamping the core Acolyte Living platform end to end.",
    bullets: [
      "Revamped the entire Acolyte Living platform across frontend, backend, and database layers, seamlessly integrating 20,000+ property records with dynamic data flows across property listings, CRM, and operational systems.",
      "Owned backend engineering and server-side operations, managing production deployments and hosting multiple client and internal projects on servers.",
      "Built and scaled 10+ production web scrapers, including automated pipelines that handle authenticated login and sign-in workflows.",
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
      "Worked directly with clients from discovery calls through production launch across 8+ projects, building interactive frontends, CRM pipelines, and email infrastructure.",
    bullets: [
      "Engineered a 50+ question conditional questionnaire with interactive UI animations that drove 1,000+ launch registrations at a 50% completion rate.",
      "Integrated lead-capture workflows with CRM modules (1,200+ leads captured) and rebuilt static offers into a CRM-backed dynamic module.",
      "Developed an interactive AMP for Email system capable of sending 20,000 emails per minute.",
      "Designed reusable Sanity CMS schemas for property and review pages, cutting content management workload by 67%.",
      "Debugged production REST APIs and wrote unit and API tests with Jest and Postman.",
    ],
    technologies: ["React.js", "Next.js", "Node.js", "PostgreSQL", "Sanity CMS", "GSAP", "Jest", "Postman"],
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
  value: m.prefix ? `${m.prefix}${m.numericValue?.toLocaleString()}` : `${m.numericValue?.toLocaleString()}${m.suffix ?? ""}`,
  label: m.label,
}));
