import type { ExperienceEntry } from "@/data/experience";

export const aboutExperience: ExperienceEntry[] = [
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
      "Working directly with clients to turn their requirements into live websites, email systems and internal tools, from the first call through deployment and maintenance.",
    bullets: [
      "Developed, deployed and maintained full-stack web applications across 8+ client projects using React.js, Next.js, Node.js and PostgreSQL, delivering responsive interfaces and API-driven features.",
      "Worked directly with clients to gather requirements and translate business needs into technical specifications, delivering on schedule; clients continued working with us and gave positive feedback after launch.",
      "Engineered a dynamic questionnaire system with 50+ questions, real-time conditional logic and interactive UI animations, which drove 1,000+ registrations at launch with a 50% completion rate.",
      "Designed and shipped a custom scroll-motion experience that plays on questionnaire completion, improving engagement and visual polish on the client site.",
      "Integrated lead capture forms and business workflows with CRM modules, capturing 1,200+ leads, and moved a static SEO lead-capture form into a dedicated CRM module for centralized tracking and follow-up.",
      "Rebuilt a hardcoded offers section into a backend-driven module connected to the CRM, so non-technical staff can update live offers without a code deployment.",
      "Developed an AMP for Email system with interactive in-email functionality, capable of sending 20,000 emails per minute; the campaign management dashboard for client use is in progress.",
      "Designed reusable Sanity CMS schemas for property and review pages, reducing content management workload by 67%.",
      "Integrated Sanity CMS for dynamic content management, implemented technical SEO improvements, optimized frontend performance, and maintained production deployments using Git/GitHub.",
      "Debugged production issues and REST API and integration failures, and wrote unit and API tests with Jest and Postman.",
      "Contributed to internal web scraping and data processing utilities that collected nearly 20,000 job records.",
    ],
    technologies: ["React.js", "Next.js", "Node.js", "PostgreSQL", "Sanity CMS", "GSAP", "Jest", "Postman"],
  },
  {
    company: "NeuroNexus Innovations",
    role: "Web Development Intern",
    period: "Apr 2025 - May 2025",
    type: "Internship",
    summary: "Built a responsive React dashboard using REST APIs in an Agile sprint workflow.",
    bullets: [
      "Cut dashboard page load time by 30% for 50+ users through responsive UI and optimized component state management.",
      "Delivered assigned features on schedule within the sprint workflow.",
    ],
    technologies: ["React.js", "JavaScript", "REST APIs", "Tailwind CSS"],
  },
];

export const aboutExperienceHighlights = [
  { value: "8+", label: "Client projects" },
  { value: "1,000+", label: "Launch registrations" },
  { value: "20,000/min", label: "Emails capability" },
  { value: "1,200+", label: "Leads captured" },
  { value: "67%", label: "Less CMS workload" },
];
