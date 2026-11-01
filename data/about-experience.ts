import type { ExperienceEntry } from "@/data/experience";

export const aboutExperience: ExperienceEntry[] = [
  {
    company: "Acolyte Living",
    role: "Full Stack Developer Intern",
    period: "May 2026 - Present",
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
      "Contributed to internal web scraping and data processing utilities that collected 20,000+ job records.",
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

export const aboutExperienceHighlights = [
  { value: "8+", label: "Client projects" },
  { value: "1,000+", label: "Launch registrations" },
  { value: "20,000", label: "Emails per minute" },
  { value: "1,200+", label: "Leads captured" },
  { value: "67%", label: "Less CMS workload" },
];
