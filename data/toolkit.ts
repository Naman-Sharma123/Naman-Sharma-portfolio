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
      },
      {
        name: "Next.js",
        usage: "App Router, server components, metadata/SEO, and production deployments.",
        project: "HIM World & Skye Careers",
        projectSlug: "him",
      },
      {
        name: "TypeScript",
        usage: "End-to-end type safety across UI props, API payloads, and data models.",
        project: "HIM World & Skye Careers",
        projectSlug: "skye-careers",
      },
      {
        name: "JavaScript (ES6+)",
        usage: "Async pipelines, DOM/video frame processing, and browser APIs.",
        project: "HIM World",
        projectSlug: "him",
      },
      {
        name: "Tailwind CSS",
        usage: "Editorial design tokens, responsive grids, and zero-runtime utility styling.",
        project: "HIM World & Portfolio",
        projectSlug: "him",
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
    summary: "RESTful services, authentication, payment flows, and high-throughput workers.",
    items: [
      {
        name: "Node.js",
        usage: "API servers, scraping workers, URL resolvers, and email dispatch pipelines.",
        project: "Skye Careers & AMP for Email",
        projectSlug: "skye-careers",
      },
      {
        name: "Express.js",
        usage: "Structured routing, middleware, CRM webhooks, and backend services.",
        project: "Acolyte Living",
      },
      {
        name: "REST APIs",
        usage: "Schema design, third-party integrations, and production debugging.",
        project: "Acolyte Living & NeuroNexus",
      },
      {
        name: "Razorpay",
        usage: "End-to-end e-commerce checkout, payment verification, and order status.",
        project: "HIM World",
        projectSlug: "him",
      },
      {
        name: "JWT & Socket.io",
        usage: "Stateless authentication flows and real-time bidirectional events.",
        project: "Full-Stack Systems",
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
        usage: "Structured job indexing, daily refresh pipelines, and CRM data storage.",
        project: "Skye Careers & Acolyte Living",
        projectSlug: "skye-careers",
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
        usage: "Reusable schemas for property and review pages—67% less CMS workload.",
        project: "Acolyte Living",
      },
      {
        name: "CRM Integrations",
        usage: "Unified lead-capture pipelines (1,200+ leads) and dynamic offer modules.",
        project: "Acolyte Living",
      },
      {
        name: "AMP for Email",
        usage: "Interactive in-inbox experiences backed by a 20,000 emails/min pipeline.",
        project: "AMP for Email",
      },
      {
        name: "PostHog & Sharp",
        usage: "Product analytics tracking and automated server-side image optimization.",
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
        project: "HIM World & Acolyte Living",
        projectSlug: "him",
      },
      {
        name: "Framer Motion",
        usage: "Component transitions, layout animations, and interactive micro-states.",
        project: "Portfolio & Client Sites",
      },
      {
        name: "Three.js / R3F",
        usage: "Interactive 3D/spatial canvas experiences and hardware-accelerated visuals.",
        project: "HIM World",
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
        usage: "Version control, PR reviews, and automated CI/CD deployment workflows.",
        project: "All Production Projects",
      },
      {
        name: "Jest & Postman",
        usage: "Unit testing, API contract verification, and integration debugging.",
        project: "Acolyte Living",
      },
      {
        name: "Performance & SEO",
        usage: "Core Web Vitals tuning, metadata, sitemaps, and semantic HTML.",
        project: "Acolyte Living & NeuroNexus",
      },
      {
        name: "Docker & AWS",
        usage: "Containerized environments and cloud hosting infrastructure.",
        project: "Production Systems",
      },
    ],
  },
  {
    number: "07",
    title: "AI & Emerging Technologies",
    summary: "Exploring practical intelligence layers for developer and user workflows.",
    items: [
      {
        name: "LLM Tooling",
        usage: "Structured prompting, tool-calling workflows, and automated data extraction.",
        project: "R&D / Experiments",
      },
      {
        name: "RAG Pipelines",
        usage: "Retrieval-augmented generation architectures for grounded Q&A over docs.",
        project: "R&D / Experiments",
      },
      {
        name: "AI-Integrated Apps",
        usage: "Embedding intelligent search, summarization, and workflow assistants into web apps.",
        project: "Experiments",
      },
      {
        name: "AI-Assisted Development",
        usage: "Accelerating prototyping, test generation, and codebase refactoring.",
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
    tools: ["Node.js", "Express.js", "REST APIs", "JWT", "Socket.io", "Razorpay"],
  },
  {
    title: "Databases",
    tools: ["PostgreSQL", "MySQL", "Prisma", "MongoDB", "SQLite"],
  },
  {
    title: "CMS, Testing & Ops",
    tools: ["Sanity CMS", "Git/GitHub", "GitHub Actions", "Docker", "AWS", "Jest", "Postman", "Figma"],
  },
  {
    title: "AI & Emerging Tech",
    tools: ["LLM Tooling", "RAG Pipelines", "AI-Integrated Applications", "AI-Assisted Development"],
  },
];
