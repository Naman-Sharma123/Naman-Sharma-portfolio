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
      "A celebrity-backed full-stack e-commerce platform built to support a high-traffic product launch and a modern online shopping experience.",
    role: "Sole Developer",
    technologies: ["Next.js", "React", "Node.js", "PostgreSQL"],
    result: "10,000+ user registrations within 24 hours",
  
    image: "/projects/him.png",
  
    screenshots: 3,
    caseStudy: {
      overview: [
        "HIM is a full-stack e-commerce platform built for a celebrity-backed clothing brand ahead of a high-traffic public launch. The brand needed a storefront that could hold up under a sudden, concentrated spike in traffic while still feeling considered and on-brand.",
        "I was brought on as the sole developer on the project, which meant every layer of the product — from the customer-facing storefront to the database schema to the deployment pipeline — was my responsibility.",
      ],
      role: [
        "I independently architected and built HIM end to end, owning the checkout flow, the application infrastructure, and deployment decisions with no other engineers on the project.",
        "That included scoping the technical approach, building the frontend and backend, designing the PostgreSQL schema, and making the calls on how the application would be hosted and shipped.",
      ],
      features: [
        "A storefront and checkout flow designed to handle a launch-day surge in traffic.",
        "A full product catalog and purchase flow built on Next.js and React.",
        "A Node.js backend and PostgreSQL database supporting registrations, orders, and product data.",
        "End-to-end ownership of the release, from development through deployment.",
      ],
      challenge: [
        "The product had one launch moment, not a gradual ramp — the brand's existing audience meant a large volume of visitors and registrations would arrive in a short window, and the platform needed to hold up under that load with a single developer accountable for the outcome.",
      ],
      approach: [
        "I built the storefront and checkout on Next.js and React for a fast, responsive frontend, with a Node.js API layer and PostgreSQL handling registrations, product data, and orders. Working solo meant making deliberate, pragmatic decisions at every layer rather than deferring them to a larger team, and staying closely involved through deployment to respond quickly once the platform was live.",
      ],
      result: [
        "The platform supported 10,000+ user registrations within 24 hours of launch, with the sole developer on the project responsible for the application holding up through that surge.",
      ],
    },
  },
  {
    slug: "acolyte-living",
    number: "02",
    name: "Acolyte Living",
    category: "Production Web Platform",
    description:
      "A production web platform built and maintained as part of a full-stack internship, spanning dynamic client-facing pages, CMS-driven content, and inventory-related functionality.",
    role: "Full-Stack Developer",
    technologies: [
      "React",
      "Next.js",
      "Node.js",
      "PostgreSQL",
      "Sanity CMS",
      "Framer Motion",
    ],
    screenshots: 3,
    caseStudy: {
      overview: [
        "As a Full-Stack Developer at Acolyte Living, I worked across multiple live production web pages and platforms, building and maintaining dynamic, client-facing functionality rather than a single isolated feature.",
        "The work spanned frontend interfaces, backend logic, CMS content modelling, and inventory-related functionality, across production sites that real users and clients depended on.",
      ],
      role: [
        "I built and maintained production web pages end to end, created dynamic page templates, integrated Sanity CMS for content editors, worked on inventory-related functionality, and integrated APIs connecting the frontend to backend services.",
        "I also worked on UI/UX improvements across existing pages and split my time across both frontend and backend functionality depending on what each feature needed.",
      ],
      features: [
        "Dynamic, CMS-driven pages built with Sanity so content could be updated without a redeploy.",
        "Inventory-related functionality connected to the platform's backend.",
        "API integrations linking frontend interfaces to backend services and data.",
        "Ongoing UI/UX improvements and production maintenance across multiple live pages.",
      ],
      challenge: [
        "The work meant operating across several live, already-in-production websites rather than a single greenfield build — changes had to be made carefully, with an understanding of both the existing frontend and backend, and without disrupting content editors' workflows in the CMS.",
      ],
      approach: [
        "I moved across the stack as each feature required — building React and Next.js interfaces, wiring up Node.js and API integrations, modelling content in Sanity CMS, and touching the PostgreSQL layer where data needed to persist — while using Framer Motion to keep new interfaces feeling polished rather than static.",
      ],
      result: [
        "Multiple production web pages and platforms were shipped, maintained, and improved over the course of the role, with dynamic content and inventory-related functionality running in a live, client-facing environment.",
      ],
    },
  },
  {
    slug: "next-project",
    number: "03",
    name: "[ Project name — coming soon ]",
    category: "[ Placeholder — case study in progress ]",
    description:
      "This slot is reserved for the next production project. Details will be added here once the case study is ready — nothing on this card is invented in the meantime.",
    role: "[ Placeholder ]",
    technologies: [],
    isPlaceholder: true,
    screenshots: 1,
    caseStudy: {
      overview: ["[ Placeholder — project overview to be added. ]"],
      role: ["[ Placeholder — role and responsibilities to be added. ]"],
      features: ["[ Placeholder — key features to be added. ]"],
      challenge: ["[ Placeholder — challenge to be added. ]"],
      approach: ["[ Placeholder — approach to be added. ]"],
      result: ["[ Placeholder — result to be added. ]"],
    },
  },
];

export function getProjectBySlug(slug: string) {
  return projects.find((p) => p.slug === slug);
}
