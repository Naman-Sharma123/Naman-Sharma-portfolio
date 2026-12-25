import { HIM_REGISTRATIONS, projectUrls } from "@/data/site";

export type ProjectCategory =
  | "All"
  | "Full Stack"
  | "Frontend & UI"
  | "Production Systems"
  | "Experiments";

export const projectCategories: ProjectCategory[] = [
  "All",
  "Full Stack",
  "Frontend & UI",
  "Production Systems",
  "Experiments",
];

export type Project = {
  slug: string;
  number: string;
  name: string;
  tagline: string;
  category: string;
  filterCategories: Exclude<ProjectCategory, "All">[];
  tier: "flagship" | "editorial";
  description: string;
  highlights: string[];
  role: string;
  technologies: string[];
  liveUrl?: string;
  githubUrl?: string;
  result: string;
  images?: string[];
  previewMeta?: {
    domain: string;
    architectureNodes: string[];
    metric: string;
    metricLabel: string;
  };
  caseStudy: {
    problem: string[];
    solution: string[];
    role: string[];
    architecture: string[];
    challenges: string[];
    results: string[];
  };
};

export const projects: Project[] = [
  {
    slug: "skye-careers",
    number: "01",
    name: "Skye Careers",
    tagline: "A job search and application platform built end to end.",
    category: "Full Stack Platform & Data Pipeline",
    filterCategories: ["Full Stack", "Production Systems"],
    tier: "flagship",
    description:
      "A job search and application platform that helps candidates discover opportunities, build resumes, check their fit for a role, and track applications in one place.",
    highlights: [
      "Collected nearly 20,000 jobs in a development run through automated multi-source scraping.",
      "Built a Resume Studio with ATS-friendly templates and a LaTeX editor.",
      "Added an ATS score checker to compare resumes with job descriptions and identify keyword gaps.",
      "Created a swipe-to-apply experience and application tracker.",
    ],
    role: "End-to-End Full Stack Developer",
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Node.js",
      "PostgreSQL",
      "REST APIs",
      "Web Scraping",
    ],
    liveUrl: projectUrls.skye,
    githubUrl: projectUrls.skyeGithub,
    result: "~20,000 jobs collected in dev run",
    images: [
      "/projects/Skye/skye-homepage.webp",
      "/projects/Skye/skye-jobs.webp",
      "/projects/Skye/skye-internships.webp",
    ],
    previewMeta: {
      domain: "career-puce-one.vercel.app",
      architectureNodes: [
        "Multi-Source Scrapers",
        "Resume Studio & LaTeX",
        "ATS Score Checker",
        "Application Tracker",
      ],
      metric: "~20,000",
      metricLabel: "Jobs collected in a development run",
    },
    caseStudy: {
      problem: [
        "Candidates bounce across fragmented job boards, separate resume builders, and spreadsheets just to find openings, tailor a resume, and track applications.",
      ],
      solution: [
        "Built a unified job discovery and application workspace combining multi-source job aggregation, a Resume Studio with ATS-friendly templates and a LaTeX editor, an ATS score checker, swipe-to-apply, and an application tracker.",
      ],
      role: [
        "Owned the full stack: scraping pipelines, PostgreSQL schema and queries, REST APIs, Resume Studio, ATS comparison tools, and frontend UI.",
      ],
      architecture: [
        "Automated Node.js scraping and URL resolution pipeline indexing job listings into PostgreSQL.",
        "Interactive Resume Studio supporting ATS-friendly structured templates alongside live LaTeX editing.",
        "ATS score checker comparing resume content against target job descriptions to highlight keyword gaps.",
      ],
      challenges: [
        "Normalizing inconsistent third-party job listings and redirect URLs while keeping ingestion reliable.",
        "Designing a fast, responsive workspace that connects job search, resume editing, and application tracking cleanly.",
      ],
      results: [
        "Collected nearly 20,000 jobs in a development run (scaled from an initial 6,000-job test run).",
        "Shipped live at career-puce-one.vercel.app with Resume Studio, ATS score checking, swipe-to-apply, and tracking.",
      ],
    },
  },
  {
    slug: "acolyte-living",
    number: "02",
    name: "Acolyte Living",
    tagline: "A student accommodation platform connecting listings, CRM, and operations.",
    category: "Full Stack Platform & Data Systems",
    filterCategories: ["Full Stack", "Production Systems"],
    tier: "flagship",
    description:
      "A student accommodation platform connecting property listings, CRM workflows, and operational data. Revamped and rewired from frontend to backend APIs and PostgreSQL database to serve dynamic data across 20,000+ properties.",
    highlights: [
      "Revamped the platform across frontend, backend APIs, and PostgreSQL database for 20,000+ properties.",
      "Built and scaled 10+ production scrapers, including authenticated workflows.",
      "Connected dynamic property data across listings, CRM workflows, and content operations.",
    ],
    role: "Software Developer",
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Node.js",
      "PostgreSQL",
      "Sanity CMS",
      "Web Scraping",
      "REST APIs",
    ],
    liveUrl: projectUrls.acolyte,
    result: "20,000+ properties · 10+ scrapers",
    images: [
      "/projects/Acolyte/acolyte-homepage.webp",
      "/projects/Acolyte/acolyte-listings.webp",
      "/projects/Acolyte/acolyte-property.webp",
    ],
    previewMeta: {
      domain: "https://acolyteliving.com/",
      architectureNodes: [
        "20,000+ Property Listings",
        "10+ Production Scrapers",
        "CRM Workflows",
        "Content & Server Ops",
      ],
      metric: "20,000+",
      metricLabel: "Properties integrated across listings & CRM",
    },
    caseStudy: {
      problem: [
        "Property listings, CRM lead pipelines, and operational data needed tighter integration across a growing catalogue of 20,000+ properties, alongside reliable automated data ingestion.",
      ],
      solution: [
        "Revamped the platform across frontend UI, backend REST APIs, and PostgreSQL database layers so property data flows dynamically across listings, CRM modules, and internal operations.",
        "Built 10+ production scrapers—including authenticated sign-in workflows—and managed server deployments and hosting.",
      ],
      role: [
        "Owned end-to-end rewiring across frontend components, backend APIs, PostgreSQL database queries, production web scrapers, server deployments, and CRM/content migration workflows.",
      ],
      architecture: [
        "Next.js and React frontend backed by Node.js services and PostgreSQL storing 20,000+ property records.",
        "Automated scraping workers handling authenticated sessions to keep property availability and details fresh.",
        "CRM lead-capture integration and Sanity CMS content workflows for non-technical teams.",
      ],
      challenges: [
        "Keeping 20,000+ property records consistent across listings, CRM tools, and internal operations.",
        "Maintaining resilient scrapers across authenticated third-party portals and managing live server hosting.",
      ],
      results: [
        "Integrated dynamic data for 20,000+ properties across listings, CRM, and operations.",
        "Built and scaled 10+ production scrapers and handled server hosting for client and internal projects.",
      ],
    },
  },
  {
    slug: "him",
    number: "03",
    name: "HIM World",
    tagline: "An immersive fashion-commerce launch experience.",
    category: "Full Stack E-Commerce",
    filterCategories: ["Full Stack", "Frontend & UI"],
    tier: "flagship",
    description:
      "An influencer-led clothing store engineered like a digital fashion show: 360° draggable mannequins, a 50+ question conditional launch questionnaire, and Razorpay checkout.",
    highlights: [
      "50+ question conditional launch questionnaire with interactive scroll-motion reveal.",
      "1,000+ registrations within 24 hours of launch.",
      "Draggable 360° mannequins built from frame-scrubbed video, linked directly to product pages.",
      "Dynamic product catalogue, admin panel for non-technical staff, and Razorpay checkout.",
    ],
    role: "Full Stack Developer",
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "GSAP",
      "Three.js",
      "React Three Fiber",
      "MySQL",
      "Razorpay",
      "PostHog",
      "Sharp",
    ],
    liveUrl: projectUrls.him,
    result: `${HIM_REGISTRATIONS} registrations in 24h`,
    images: [
      "/projects/Him/him-homepage.webp",
      "/projects/Him/him-characterpage.webp",
      "/projects/Him/him-menequene.webp",
    ],
    caseStudy: {
      problem: [
        "An influencer-led clothing brand needed a distinctive day-one launch experience that stood apart from generic e-commerce grids while handling launch-day traffic.",
        "Non-technical staff also needed full control over products, pricing, imagery, and launch registrations without touching code.",
      ],
      solution: [
        "Built an interactive launch journey featuring a 50+ question conditional questionnaire, a scroll-motion completion experience, and 360° draggable mannequins.",
        "Engineered a full-stack commerce flow with dynamic product pages, an admin CMS, and Razorpay checkout.",
      ],
      role: [
        "Built the frontend architecture, backend APIs, MySQL schema, Razorpay integration, admin panel, and production deployment.",
        "Collaborated directly with the head designer to translate mannequin video shoots into smooth interactive controls.",
      ],
      architecture: [
        "Next.js App Router frontend with TypeScript, Tailwind CSS, GSAP, Three.js / React Three Fiber, and Sharp.",
        "Frame-extraction pipeline converting mannequin videos into scrub-mapped sequences synced to pointer drag state.",
        "MySQL-backed product, order, and questionnaire persistence paired with PostHog analytics and Razorpay webhooks.",
      ],
      challenges: [
        "Rendering smooth 360° mannequin rotation and outfit switching across mobile and desktop viewports.",
        "Making garment imagery, pricing, descriptions, and routes fully data-driven for store operators.",
      ],
      results: [
        "Received 1,000+ registrations within 24 hours of launch.",
        "Enabled non-technical team members to manage live inventory, pricing, and drops independently.",
      ],
    },
  },
  {
    slug: "algorithm-visualizer",
    number: "04",
    name: "Algorithm Visualizer",
    tagline: "Interactive sorting and searching algorithm visualizer.",
    category: "Frontend & Interactive Systems",
    filterCategories: ["Frontend & UI", "Experiments"],
    tier: "editorial",
    description:
      "An interactive web application for visualizing classic sorting and searching algorithms step by step, complete with real-time array animations, audio cues, and syntax-highlighted source code.",
    highlights: [
      "Visualizes 5 sorting algorithms: Bubble Sort, Insertion Sort, Merge Sort, Quick Sort, and Selection Sort.",
      "Visualizes 2 searching algorithms: Binary Search and Linear Search with step-by-step state highlighting.",
      "Interactive audio feedback cues and Prism.js syntax-highlighted code inspection alongside live execution.",
      "Dark and light theme support built with vanilla JavaScript, HTML5, and CSS3.",
    ],
    role: "Frontend Developer",
    technologies: ["JavaScript (ES6+)", "HTML5", "CSS3", "Prism.js"],
    liveUrl: "https://algorithm-visualizer123.netlify.app/",
    githubUrl: "https://github.com/Naman-Sharma123/Algorithm_Visualizer",
    result: "7 classic algorithms visualized live",
    images: [
      "/projects/Algo/algo-homepage.webp",
      "/projects/Algo/algo-sorting.webp",
      "/projects/Algo/algo-searching.webp",
    ],
    caseStudy: {
      problem: [
        "Understanding how sorting and searching algorithms compare, swap, and partition data in memory is difficult from static textbook pseudocode alone.",
      ],
      solution: [
        "Built a browser-based visualizer that animates array comparisons, swaps, and search boundaries in real time alongside syntax-highlighted JavaScript implementations.",
      ],
      role: [
        "Implemented the sorting and searching visualization engines, interactive DOM controls, audio feedback hooks, and responsive UI.",
      ],
      architecture: [
        "Modular vanilla JavaScript implementations for Bubble, Insertion, Merge, Quick, and Selection Sort plus Linear and Binary Search.",
        "Async step-delay loop synchronizing DOM bar heights/colors, Web Audio sound effects, and Prism.js code panels.",
      ],
      challenges: [
        "Keeping recursive algorithms like Merge Sort and Quick Sort smooth and interruptible during live step-by-step async animations.",
      ],
      results: [
        "Shipped a live interactive learning tool covering 7 foundational CS algorithms deployed on Netlify.",
      ],
    },
  },
];

export function getProjectBySlug(slug: string) {
  return projects.find((project) => project.slug === slug);
}
