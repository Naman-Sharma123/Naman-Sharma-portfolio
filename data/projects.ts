import { HIM_REGISTRATIONS, projectUrls } from "@/data/site";

export type Project = {
  slug: string;
  number: string;
  name: string;
  category: string;
  description: string;
  highlights: string[];
  role: string;
  technologies: string[];
  liveUrl?: string;
  result?: string;
  images?: string[];
  caseStudy: { overview: string[]; role: string[]; features: string[]; challenge: string[]; approach: string[]; result: string[] };
};

export const projects: Project[] = [
   {
    slug: "him", number: "01", name: "HIM", category: "Full Stack E-Commerce Website",
    description: "A clothing store that feels like a fashion show. Drag the mannequins, change the outfit and land straight on checkout. Built entirely by me.",
    highlights: [
      // "Built draggable 360° mannequins from video frames, with outfit switching and links to each product page.",
      // "Created a dynamic product catalogue and admin panel for managing clothing, images, prices and details.",
      // "Integrated Razorpay checkout with order management for the full ecommerce flow.",
      // "Added a launch registration flow that collected 1,000+ registrations within 24 hours.",
    ],
    role: "Sole developer",
    technologies: ["Next.js",
  "React",
  "TypeScript",
  "Tailwind CSS",
  "GSAP",
  "Three.js",
  "React Three Fiber",
  "MySQL",
  "Razorpay",
  "PostHog",
  "Sharp",],
    liveUrl: projectUrls.him, result: `${HIM_REGISTRATIONS} registrations within 24 hours`, images: [
      "/projects/Him/him-homepage.webp",
      "/projects/Him/him-characterpage.webp",
      "/projects/Him/him-menequene.webp",
    ],
    caseStudy: {
      overview: [
        "HIM is the online store for an influencer-led clothing brand. Instead of a plain product grid, customers drag mannequins around in 360°, switch between outfits, and click through to the exact product page and a smooth checkout with Razorpay payments.",
        "The brand launched to an existing audience, so the site had to feel polished and work properly from day one."
      ],
      role: [
        "I was the only developer. I built the frontend, backend, database, payments, admin panel and deployment, and worked directly with the head designer on the mannequin experience."
      ],
      features: [
        "Draggable 360° mannequins that look like a live 3D model but are built from video frames.",
        "Outfit switching between mannequins, with a click that redirects to that product's page.",
        "Checkout flow with Razorpay payment integration and order management.",
        "Admin panel where a non-coder can change prices and upload new clothes that go live on the site without touching code or the database.",
        "Registration flow that collected sign-ups during the launch."
      ],
      challenge: [
        "Most of my time went into the mannequin experience. The head designer gave me videos of the different mannequins, and I had to show them in slides, link them to each other when the clothes change, and add drag-to-rotate, all without lag. It was my first time doing anything like this.",
        "The second big piece was the admin panel. Every part of a single dress (images, price, details, pages) had to be dynamic so that someone who doesn't code could run the store."
      ],
      approach: [
        "I researched how to turn videos into frames and how to map drag position to movement, then wrote a JavaScript script that converts each video into frames. I wired the frames so that dragging scrubs through them and the result doesn't look like a video.",
        "I built and tested the whole flow on one mannequin first, all the way to the checkout page. Once it worked, I repeated the same process for every other video and optimised them so the experience stayed smooth.",
        "For the admin panel, I made each dress fully data-driven, so uploading or editing an item in the panel updates the live site."
      ],
      result: [
        `${HIM_REGISTRATIONS} registrations within 24 hours of launch.`,
        "The mannequin experience was highly appreciated by my seniors, and the admin panel lets non-technical staff run the store on their own."
      ],
    },
  },
  {
    slug: "skye-careers", number: "02", name: "Skye Careers", category: "Careers Platform",
    description: "A job platform for students and busy job seekers who don't have time to tailor a resume for every job description. It brings fresh jobs into one place so you can find and apply faster.",
    highlights: [
      // "Built the job scraping pipeline, backend, database and frontend end to end.",
      // "Resolved third-party URLs to direct job pages so listings lead applicants to the right place.",
      // "Refreshed listings daily by removing old jobs and adding new ones.",
      // "Scaled the scraper to collect 25,000+ jobs after an initial 6,000-job test run.",
    ],
    role: "Full stack developer",
    technologies: ["Next.js", "React", "TypeScript", "Node.js", "PostgreSQL", "REST APIs", "Web Scraping"],
    caseStudy: {
      overview: [
        "Skye Careers started from a simple problem: students and people with busy schedules don't have time to build a different resume for every job description and then work through different platforms and ATS systems.",
        "I set out to build a platform that brings jobs into one place."
      ],
      role: [
        "I built it end to end: the scraping system, the backend, the database, the connection to the frontend, and the frontend design."
      ],
      features: [
        "Automated job scraping from third-party sources.",
        "A URL resolver that turns third-party links into the real job links.",
        "Daily refresh that removes old jobs and shows new ones.",
        "A database that is kept up to date over time.",
        "A frontend whose design I chose and built myself."
      ],
     challenge: [
  "I spent most of my time on the backend. I first scraped 6,000 jobs as a test, and when I checked them, the job URLs pointed to the third-party source I scraped from, not to the real job pages. The data looked complete but wasn't usable.",
  "The hardest part was fixing this: building a URL resolver for the third-party links and keeping the job data fresh."
],
approach: [
  "I built a URL resolver to resolve each third-party link, then set up the pipeline to remove old jobs, add new ones daily, and update the database over time.",
  "Once the test run worked, I scaled the scraper up to 25,000+ jobs. After the backend was stable, I connected it to the frontend and redesigned the interface to my own design choices."
],
result: [
  "Scraped 25,000+ jobs after a 6,000-job test run, with the listings refreshed daily."
],
    },
  },
];

export function getProjectBySlug(slug: string) { return projects.find((project) => project.slug === slug); }
