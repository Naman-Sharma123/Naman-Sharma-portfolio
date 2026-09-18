export type ProjectSection = {
  heading: string;
  body: string[];
};

export type Project = {
  slug: string;
  number: string;
  name: string;
  category: string;
  description: string;
  role: string;
  technologies: string[];
  liveUrl?: string; 
  result?: string;
  isPlaceholder?: boolean;
  image?: string;
  screenshots: number;

  caseStudy: {
    overview: string[];
    role: string[];
    features: string[];
    challenge: string[];
    approach: string[];
    result: string[];
  };
};

export const projects: Project[] = [
  {
    slug: "him",
    number: "01",
    name: "HIM",
    category: "Full-Stack E-Commerce Platform",
    description:
      "A celebrity-backed fashion brand launch, built in two phases. A pre-launch hype campaign that captured 1,000+ registrations in 24 hours, followed by a scroll-driven store experience built with Framer Motion.",
    role: "Sole Developer",
    technologies: ["Next.js", "TypeScript", "React", "Framer Motion", "Node.js", "PostgreSQL"],
    liveUrl: "https://thehim.in",
    result: "1,000+ registrations within 24 hours",
  
    image: "/projects/Him/him.png",
  
    screenshots: 3,
    caseStudy: {
      overview: [
        "HIM is a celebrity-backed clothing brand launch, built as the sole developer across two phases. Phase 1 was a pre-launch hype campaign designed to capture interest and registrations ahead of the brand's public debut. Phase 2 introduced a dedicated, scroll-driven store experience built on top of the original site.",
        "Because the brand already had a large, celebrity-driven audience, the pre-launch phase needed to convert that attention into a real, engaged list and the store experience that followed needed to feel as considered and on-brand as the launch itself.",
      ],
      role: [
        "I independently owned both phases end to end. For the pre-launch campaign, that meant building the lead-capture questionnaire, handling SEO and sitemap setup, and owning deployment through launch day.",
        "For Phase 2, I designed and built a dedicated store page, accessible from a \"Visit Store\" entry point on the main site, and built its scroll-driven interaction using Framer Motion.",
      ],
      features: [
        "Phase 1 — 50+ question lead-capture questionnaire that recorded each visitor's registration along with their choices and preferences.",
        "Phase 1 — Full SEO setup and sitemap configuration ahead of launch, to support discoverability from day one.",
        "Phase 1 — A post-registration E-mail flow to notify everyone who registered once the main store goes live.",
        "Phase 2 — \"Visit Store\" entry point on the main site leading to a dedicated store page.",
        "Phase 2 — Scroll-driven browsing experience built with Framer Motion, where content moves in a continuous circular motion as the user scrolls.",
        "Phase 2 — SEO and sitemap work carried through to the store page, extending what was set up in Phase 1.",
      ],
      challenge: [
        "The main challenge was transforming the brand's existing audience attention into an immersive digital experience. I designed and developed a VR-style store experience where users could explore the environment through scroll-based animations and interactions, creating the feeling of moving through a virtual store. The experience then transitioned into a dedicated shopping section where users could browse and purchase products. Managing the scroll interactions, animations, transitions, and e-commerce flow as a single developer was challenging, but I successfully brought the complete experience together while maintaining a smooth and engaging user journey.",
      ],
      approach: [
        "For Phase 1, I built a 50+ question questionnaire to capture registrations along with each visitor's preferences, paired with full SEO and sitemap work so the campaign page itself was discoverable. Once registrations closed, I set up an email flow to keep everyone who signed up informed ahead of the full launch.",
        "For Phase 2, I built a dedicated store page using Framer Motion's scroll-linked animation to drive a continuous circular motion as the user scrolls, turning scroll position itself into the store's core interaction, rather than a standard static product grid.",
      ],
      result: [
        "The Phase 1 campaign captured 1,000+ registrations within 24 hours of launch, each with their stated preferences on record. Everyone who registered is being emailed directly now that the store experience is live.",
        "Phase 2 shipped a scroll-driven store experience built with Framer Motion, live and accessible from the main site.",
      ],
    },
  },
  {
    slug: "acolyte-living",
    number: "02",
    name: "Acolyte Living",
    category: "Production Web Platform",
    description:
      "A production web platform built and maintained as part of a full-stack internship, spanning dynamic client-facing pages, CMS-driven content, and a cron-scheduled scraping system maintaining 12,000+ properties.",
    role: "Full-Stack Developer",
    technologies: [
      "Next.js",
      "TypeScript",
      "React",
      "Sanity CMS",
      "PostgreSQL",
      "Framer Motion",
      "GSAP",
      "Tailwind CSS",
      "Google Maps API",
      "React Query",
      "Chart.js",
    ],
    result: "12,000+ properties maintained via 1,000+ automated scraping runs",
    liveUrl: "https://acolyteliving.com/",
    image: "/projects/acolyte/Acolyte-img-1.png",
    screenshots: 3,
    caseStudy: {
      overview: [
        "As a Full-Stack Developer at Acolyte Living, I worked across multiple live production web pages and platforms, building and maintaining dynamic, client-facing functionality rather than a single isolated feature.",
        "The work spanned frontend interfaces, backend logic, Sanity CMS content modelling, and a cron-scheduled scraping system, built together with a senior developer and that has run 1,000+ times to keep a dataset of 12,000+ properties current.",
      ],
      role: [
        "I built and maintained production web pages end to end, created multiple dynamic page templates connected to Sanity and the platform's inventory data, and worked alongside a senior developer to build a cron-scheduled scraping job that keeps property data current automatically.",
        "I also worked on API integrations connecting the frontend to backend services, UI/UX improvements across existing pages, and split my time across both frontend and backend functionality depending on what each feature needed.",
      ],
      features: [
        "Multiple dynamic pages connected to Sanity CMS and the platform's inventory data.",
        "A cron-scheduled scraping job, built with a senior developer, that has run 1,000+ times to automatically sync property data.",
        "A maintained dataset of 12,000+ properties kept current through the scraping system.",
        "API integrations linking frontend interfaces to backend services and data.",
        "Ongoing UI/UX improvements and production maintenance across multiple live pages.",
      ],
      challenge: [
        "The work meant operating across several live, already-in-production websites rather than a single greenfield build, with a property dataset large and dynamic enough (12,000+ properties) that manual upkeep wasn't viable, the scraping job had to run reliably and repeatedly on its own schedule, which I helped build under a senior developer's guidance.",
      ],
      approach: [
        "I moved across the stack as each feature required, building React and Next.js interfaces connected to Sanity and inventory data, wiring up Node.js and API integrations, and touching the PostgreSQL layer where data needed to persist, while using Framer Motion to keep new interfaces feeling polished rather than static.",
        "For inventory, I worked alongside a senior developer to build a cron-scheduled scraping job that has now run 1,000+ times, keeping the platform's dataset of 12,000+ properties current without manual entry.",
      ],
      result: [
        "The scraping system has run 1,000+ times, maintaining a live dataset of 12,000+ properties across multiple dynamic, Sanity-connected pages in a production environment.",
      ],
    },
  },
  {
    slug: "adwin-power",
    number: "03",
    name: "Adwin Power",
    category: "Admin Panel & Site Architecture",
    description:
      "A production site for a battery, inverter and power storage manufacturer with 3.5M+ units sold across 14+ international markets. Built on a self-hosted Payload CMS admin panel for managing SEO, blog content, and the product catalog.",
    role: "Full-Stack Developer",
    technologies: [
      "Next.js",
      "TypeScript",
      "React",
      "Payload CMS",
      "PostgreSQL",
      "GraphQL",
      "Tailwind CSS",
      "Framer Motion",
    ],
    liveUrl: "https://adwinpower.com/",
    isPlaceholder: false,
    image: "/projects/adwin/adwin-1.png",
    screenshots: 2,
    caseStudy: {
      overview: [
        "Adwin Power is a production site for a battery, inverter, and power storage manufacturer spanning multiple product lines, energy storage, solar, e-mobility, lighting, and agricultural and automotive batteries, with 3.5M+ units sold across India and 14+ international markets.",
        "As a Full-Stack Developer on the project, I worked on the site's structure and built out its Payload CMS admin panel, used to manage SEO, blog content, and the product catalog.",
      ],
      role: [
        "I worked on the site's overall structure and built the Payload CMS admin panel. The system used to manage SEO metadata, publish blog content, and add and update the product catalog directly, without needing a developer involved in every content change.",
      ],
      features: [
        "A Payload CMS admin panel for managing SEO fields, titles, descriptions, and metadata across site pages.",
        "A blog content management system for publishing and editing posts.",
        "Product catalog management, with the ability to add and update products directly through the admin panel.",
        "A PostgreSQL-backed data layer, including a migration from an earlier SQLite setup.",
      ],
      challenge: [
        "The site spans a large, frequently changing product catalog across several business lines, plus SEO and blog content that needs to stay current, the goal was giving non-technical team members direct control over that content rather than routing every change through a developer.",
      ],
      approach: [
        "I built out the Payload CMS admin panel so SEO metadata, blog posts, and the product catalog could all be managed directly by the team, backed by a PostgreSQL data layer migrated from an earlier SQLite setup, and contributed to the site's overall structure on Next.js and TypeScript.",
      ],
      result: [
        "The Payload CMS admin panel is in active use for SEO, blog, and product catalog management on a live production site for a manufacturer with 3.5M+ units sold across 14+ international markets.",
      ],
    },
  },
];

export function getProjectBySlug(slug: string) {
  return projects.find((p) => p.slug === slug);
}
