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
    slug: "him",
    number: "01",
    name: "HIM World",
    tagline: "An immersive fashion-commerce experience.",
    category: "Full Stack E-Commerce",
    filterCategories: ["Full Stack", "Frontend & UI"],
    tier: "flagship",
    description:
      "An influencer-led clothing store engineered like a digital fashion show: 360° draggable mannequins, a 50+ question conditional launch questionnaire, and Razorpay checkout.",
    highlights: [
      "50+ question conditional first-launch questionnaire with interactive scroll-motion reveal.",
      "1,000+ registrations within 24 hours at a 50% completion rate.",
      "Draggable 360° mannequins built from frame-scrubbed video, linked directly to product pages.",
      "Dynamic product catalogue, admin panel for non-technical staff, and Razorpay order management.",
    ],
    role: "Sole Full Stack Developer",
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
        "An influencer-led clothing brand needed a day-one launch experience that stood apart from generic e-commerce grids while handling high launch-day traffic.",
        "Non-technical staff also needed full control over dresses, pricing, imagery, and launch registrations without touching code or the database.",
      ],
      solution: [
        "Built an interactive launch journey featuring a 50+ question conditional questionnaire, a custom scroll-motion completion experience, and 360° draggable mannequins.",
        "Engineered a complete full-stack commerce flow with dynamic product pages, a custom admin CMS, and Razorpay checkout with order tracking.",
      ],
      role: [
        "Sole developer responsible for frontend architecture, backend APIs, MySQL schema, Razorpay payment integration, admin panel, and production deployment.",
        "Worked directly with the head designer to translate mannequin video shoots into smooth, responsive interactive controls.",
      ],
      architecture: [
        "Next.js App Router frontend with TypeScript, Tailwind CSS, GSAP, Three.js / React Three Fiber, and Sharp for image optimization.",
        "Frame-extraction pipeline converting mannequin videos into scrub-mapped sequences synced to pointer drag state.",
        "MySQL-backed product, order, and questionnaire persistence paired with PostHog analytics and Razorpay webhooks.",
      ],
      challenges: [
        "Rendering smooth 360° mannequin rotation and outfit switching without lag across mobile and desktop viewports.",
        "Making every aspect of a garment—images, pricing, descriptions, and routes—fully data-driven for non-technical store operators.",
      ],
      results: [
        "Collected 1,000+ registrations within 24 hours of launch with a 50% questionnaire completion rate.",
        "Enabled non-technical team members to manage live inventory, pricing, and drops independently.",
      ],
    },
  },
  {
    slug: "skye-careers",
    number: "02",
    name: "Skye Careers",
    tagline: "A job discovery and aggregation platform.",
    category: "Full Stack Platform & Data Pipeline",
    filterCategories: ["Full Stack", "Production Systems"],
    tier: "flagship",
    description:
      "Built for students and busy job seekers: aggregates fresh listings across multiple sources, resolves third-party redirects into direct apply links, and refreshes PostgreSQL daily.",
    highlights: [
      "Collected nearly 20,000 jobs in a development run (scaled from an initial 6,000-job test run).",
      "Multi-source automated scraping workflows with daily stale-job pruning.",
      "Custom URL resolver converting third-party aggregator links into direct company job URLs.",
      "PostgreSQL-backed search, filtering, and backend processing pipeline.",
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
      "/projects/Skye/skye-homepage.png",
      "/projects/Skye/skye-jobs.png",
      "/projects/Skye/skye-internships.png",
    ],
    previewMeta: {
      domain: "career-puce-one.vercel.app",
      architectureNodes: [
        "Multi-Source Scrapers",
        "URL Resolver Worker",
        "PostgreSQL Store",
        "Next.js Search UI",
      ],
      metric: "~20,000",
      metricLabel: "Jobs indexed in development run",
    },
    caseStudy: {
      problem: [
        "Students and early-career applicants spend hours bouncing across fragmented job boards and ATS portals with stale or broken listings.",
        "Initial 6,000-job test scrapes revealed that raw links pointed back to third-party aggregators rather than actual employer application pages.",
      ],
      solution: [
        "Engineered an end-to-end job aggregation platform that scrapes multiple sources, resolves redirect chains to direct job URLs, and surfaces clean listings in a fast Next.js interface.",
      ],
      role: [
        "Owned the entire stack: scraping pipelines, URL resolution worker, PostgreSQL schema and queries, REST APIs, and frontend UI/UX.",
      ],
      architecture: [
        "Automated Node.js scraping and normalization pipeline feeding a structured PostgreSQL database.",
        "URL resolution stage that follows and validates third-party links before persisting canonical apply URLs.",
        "Daily refresh cycle that expires closed roles and indexes newly discovered openings.",
      ],
      challenges: [
        "Resolving inconsistent third-party redirect URLs at scale without stalling the ingestion pipeline.",
        "Keeping thousands of listings deduplicated and fresh across daily automated runs.",
      ],
      results: [
        "Scaled from a 6,000-job proof-of-concept to nearly 20,000 jobs collected in a development run.",
        "Delivered a fast, centralized discovery experience with verified direct application links.",
      ],
    },
  },
  {
    slug: "algorithm-visualizer",
    number: "03",
    name: "Algorithm Visualizer",
    tagline: "Interactive sorting and searching algorithm visualizer.",
    category: "Frontend & Interactive Systems",
    filterCategories: ["Frontend & UI", "Experiments"],
    tier: "flagship",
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
      "/projects/Algo/algo-homepage.png",
      "/projects/Algo/algo-sorting.png",
      "/projects/Algo/algo-searching.png",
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
