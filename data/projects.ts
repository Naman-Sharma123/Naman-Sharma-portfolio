import { HIM_REGISTRATIONS, projectUrls } from "@/data/site";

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
  image?: string;
  screenshots: number;
  caseStudy: { overview: string[]; role: string[]; features: string[]; challenge: string[]; approach: string[]; result: string[] };
};

export const projects: Project[] = [
  {
    slug: "him", number: "01", name: "HIM", category: "Full Stack E-Commerce Website",
    description: "I built a full-stack e-commerce website for an influencer-led clothing brand. It includes a product catalogue, checkout with Razorpay payment integration, and order management. I was the sole developer and handled deployment and scaling decisions.",
    role: "Sole developer", technologies: ["Next.js", "React", "Node.js", "MySQL", "TypeScript", "Tailwind CSS", "Framer Motion", "Context API", "Razorpay"],
    liveUrl: projectUrls.him, result: `${HIM_REGISTRATIONS} registrations within 24 hours`, image: "/projects/Him/him.png", screenshots: 1,
    caseStudy: {
      overview: ["HIM is a full-stack e-commerce website for an influencer-led clothing brand. The store takes customers from browsing products through checkout, Razorpay payment and order management."],
      role: ["I built the full stack store as the sole developer and made the deployment and scaling decisions."],
      features: ["Product catalogue and browsing.", "Checkout flow with Razorpay payment integration.", "Order management for the clothing store.", "Responsive storefront built for launch traffic."],
      challenge: ["The launch needed a complete shopping flow that could handle product discovery, checkout and payment in one experience."],
      approach: ["I built the storefront and backend with Next.js, React, Node.js and MySQL, then integrated Razorpay into checkout. The stack also includes TypeScript, Tailwind CSS, Framer Motion and Context API."],
      result: [`${HIM_REGISTRATIONS} registrations within 24 hours.`],
    },
  },
  {
    slug: "skye-careers", number: "02", name: "Skye Careers", category: "Careers Platform",
    description: "Careers platform for Skye.", role: "", technologies: [], screenshots: 0,
    caseStudy: { overview: ["Careers platform for Skye."], role: [], features: [], challenge: [], approach: [], result: [] },
  },
];

export function getProjectBySlug(slug: string) { return projects.find((project) => project.slug === slug); }
