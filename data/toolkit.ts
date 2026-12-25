export type CapabilityItem = {
  name: string;
  usage: string;
  project: string;
  projectSlug?: string;
};

export type CapabilityGroup = {
  number: string;
  title: string;
  summary: string;
  items: CapabilityItem[];
};

export const capabilityGroups: CapabilityGroup[] = [
  {
    number: "01",
    title: "Frontend",
    summary: "Component architectures, SSR/SSG, and type-safe interfaces built for speed.",
    items: [
      {
        name: "React.js",
        usage: "Modular UI architecture, custom hooks, and optimized state boundaries.",
        project: "NeuroNexus & Acolyte Living",
        projectSlug: "acolyte-living",
      },
      {
        name: "Next.js",
        usage: "App Router, server components, metadata/SEO, and production deployments.",
        project: "Skye Careers & HIM World",
        projectSlug: "skye-careers",
      },
      {
        name: "TypeScript",
        usage: "End-to-end type safety across UI props, API payloads, and data models.",
        project: "Skye Careers & Acolyte Living",
        projectSlug: "skye-careers",
      },
      {
        name: "JavaScript (ES6+)",
        usage: "Async pipelines, DOM/video frame processing, and browser APIs.",
        project: "HIM World & Visualizer",
        projectSlug: "him",
      },
      {
        name: "Tailwind CSS",
        usage: "Responsive layouts, custom design tokens, and utility-first styling.",
        project: "Skye Careers & Portfolio",
        projectSlug: "skye-careers",
      },
      {
        name: "Responsive UI",
        usage: "Fluid typography and accessible layouts across mobile, tablet, and desktop.",
        project: "8+ Client Projects",
      },
    ],
  },
  {
    number: "02",
    title: "Backend",
    summary: "RESTful services, web scrapers, payment flows, and server operations.",
    items: [
      {
        name: "Node.js",
        usage: "API servers, multi-source scraping workers, URL resolvers, and backend services.",
        project: "Skye Careers & Acolyte Living",
        projectSlug: "skye-careers",
      },
      {
        name: "Express.js",
        usage: "Structured routing, middleware, CRM webhooks, and backend services.",
        project: "Acolyte Living",
        projectSlug: "acolyte-living",
      },
      {
        name: "Web Scraping",
        usage: "10+ production scrapers, including authenticated sign-in and pagination workflows.",
        project: "Acolyte Living & Skye Careers",
        projectSlug: "acolyte-living",
      },
      {
        name: "REST APIs",
        usage: "Schema design, third-party integrations, and production debugging.",
        project: "Acolyte Living & NeuroNexus",
        projectSlug: "acolyte-living",
      },
      {
        name: "Razorpay",
        usage: "End-to-end e-commerce checkout, payment verification, and order status.",
        project: "HIM World",
        projectSlug: "him",
      },
    ],
  },
  {
    number: "03",
    title: "Databases",
    summary: "Relational modeling, indexing, and ORM-backed persistence.",
    items: [
      {
        name: "PostgreSQL",
        usage: "20,000+ property records, job indexing, and CRM data storage.",
        project: "Acolyte Living & Skye Careers",
        projectSlug: "acolyte-living",
      },
      {
        name: "MySQL",
        usage: "Dynamic product catalogues, order records, and launch registrations.",
        project: "HIM World",
        projectSlug: "him",
      },
      {
        name: "Prisma",
        usage: "Type-safe database queries, schema migrations, and relational modeling.",
        project: "Full-Stack Applications",
      },
      {
        name: "MongoDB & SQLite",
        usage: "Flexible document storage and lightweight local data prototyping.",
        project: "Internal Utilities",
      },
    ],
  },
  {
    number: "04",
    title: "CMS & Integrations",
    summary: "Empowering non-technical teams and connecting marketing to engineering.",
    items: [
      {
        name: "Sanity CMS",
        usage: "Reusable schemas and content migration workflows for property and review pages.",
        project: "Acolyte Living",
        projectSlug: "acolyte-living",
      },
      {
        name: "CRM Integrations",
        usage: "Lead-capture pipelines and backend-driven operational modules.",
        project: "Acolyte Living",
        projectSlug: "acolyte-living",
      },
      {
        name: "Server Hosting & Ops",
        usage: "Managing server deployments and production hosting for client and internal apps.",
        project: "Acolyte Living",
        projectSlug: "acolyte-living",
      },
      {
        name: "PostHog & Sharp",
        usage: "Product analytics tracking and server-side image optimization.",
        project: "HIM World",
        projectSlug: "him",
      },
    ],
  },
  {
    number: "05",
    title: "Motion & UI",
    summary: "Purposeful choreography that guides attention without sacrificing performance.",
    items: [
      {
        name: "GSAP",
        usage: "Scroll-triggered choreography, timeline sequences, and launch motion.",
        project: "HIM World & Portfolio",
        projectSlug: "him",
      },
      {
        name: "Framer Motion",
        usage: "Component transitions, layout animations, and interactive micro-states.",
        project: "Portfolio & Client Sites",
      },
      {
        name: "Three.js / WebGL",
        usage: "Interactive 3D/canvas visuals and hardware-accelerated experiences.",
        project: "HIM World & Portfolio",
        projectSlug: "him",
      },
      {
        name: "Figma & Shadcn/UI",
        usage: "Design-system translation and accessible UI primitives.",
        project: "Client Web Apps",
      },
    ],
  },
  {
    number: "06",
    title: "Engineering Workflow",
    summary: "Testing, observability, SEO, and reliable production delivery.",
    items: [
      {
        name: "Git & GitHub Actions",
        usage: "Version control, PR reviews, and deployment workflows.",
        project: "All Production Projects",
      },
      {
        name: "Jest & Postman",
        usage: "Unit testing, API contract verification, and integration debugging.",
        project: "Acolyte Living",
        projectSlug: "acolyte-living",
      },
      {
        name: "Performance & SEO",
        usage: "Core Web Vitals tuning, metadata, sitemaps, and semantic HTML.",
        project: "Acolyte Living & NeuroNexus",
      },
      {
        name: "Docker & AWS",
        usage: "Containerized environments and cloud hosting workflows.",
        project: "Learning & Server Deployments",
      },
    ],
  },
  {
    number: "07",
    title: "AI & Emerging Technologies",
    summary:
      "Exploring AI-assisted development, LLM integrations, and tools that help users work with job descriptions and resumes.",
    items: [
      {
        name: "Resume & JD Analysis",
        usage: "ATS score checking and keyword gap comparison between resumes and job descriptions.",
        project: "Skye Careers",
        projectSlug: "skye-careers",
      },
      {
        name: "LLM Integrations",
        usage: "Experimenting with structured prompting and tool-calling workflows for product features.",
        project: "Experiments",
      },
      {
        name: "RAG Exploration",
        usage: "Prototyping retrieval-augmented Q&A workflows over structured docs.",
        project: "Experiments",
      },
      {
        name: "AI-Assisted Development",
        usage: "Accelerating prototyping, test authoring, and codebase refactoring.",
        project: "Daily Engineering",
      },
    ],
  },
];

// Keep compatibility for /resume page
export const toolkitGroups = [
  {
    title: "Frontend",
    tools: ["React.js", "Next.js", "JavaScript (ES6+)", "TypeScript", "Tailwind CSS", "GSAP", "Framer Motion"],
  },
  {
    title: "Backend & APIs",
    tools: ["Node.js", "Express.js", "REST APIs", "Web Scraping", "Razorpay"],
  },
  {
    title: "Databases",
    tools: ["PostgreSQL", "MySQL", "Prisma", "MongoDB", "SQLite"],
  },
  {
    title: "CMS, Testing & Ops",
    tools: ["Sanity CMS", "Server Hosting", "Git/GitHub", "Docker", "AWS", "Jest", "Postman", "Figma"],
  },
  {
    title: "AI & Emerging Tech",
    tools: ["Resume/JD Analysis", "LLM Integrations", "RAG Exploration", "AI-Assisted Development"],
  },
];
