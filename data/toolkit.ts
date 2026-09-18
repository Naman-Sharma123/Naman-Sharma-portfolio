export type ToolkitCategory = {
  number: string;
  title: string;
  items: string[];
};

export const whatIBuild: ToolkitCategory[] = [
  {
    number: "01",
    title: "Frontend Development",
    items: ["React.js", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS"],
  },
  {
    number: "02",
    title: "Backend Development",
    items: [
      "Node.js",
      "REST APIs",
      "GraphQL",
      "JWT Authentication",
      "Cron Jobs & Scheduled Tasks",
    ],
  },
  {
    number: "03",
    title: "Data & Content",
    items: [
      "PostgreSQL",
      "MongoDB",
      "SQL",
      "Sanity CMS",
      "Payload CMS",
    ],
  },
  {
    number: "04",
    title: "Motion & Interaction",
    items: [
      "Framer Motion",
      "GSAP",
      "Scroll-Driven Animation",
      "Interactive UI",
    ],
  },
  {
    number: "05",
    title: "Design Implementation",
    items: [
      "Figma",
      "Wireframe-to-Code",
      "Responsive UI Implementation",
    ],
  },
];

export const toolkitGroups = [
  {
    title: "Frontend",
    tools: ["React.js", "Next.js", "JavaScript", "TypeScript", "Tailwind CSS"],
  },
  {
    title: "Backend",
    tools: ["Node.js", "REST APIs", "GraphQL", "JWT", "Cron Jobs"],
  },
  {
    title: "Database",
    tools: ["PostgreSQL", "MongoDB", "SQL"],
  },
  {
    title: "CMS",
    tools: ["Sanity CMS", "Payload CMS"],
  },
  {
    title: "Motion",
    tools: ["Framer Motion", "GSAP"],
  },
  {
    title: "Tools",
    tools: ["Git", "GitHub"],
  },
];

export const process = [
  {
    number: "01",
    title: "Understand",
    body: "Understand the product, requirements, and user needs before writing a line of code.",
  },
  {
    number: "02",
    title: "Architect",
    body: "Plan the application structure, data flow, APIs, and components.",
  },
  {
    number: "03",
    title: "Build",
    body: "Develop the frontend, backend, integrations, and database functionality.",
  },
  {
    number: "04",
    title: "Test",
    body: "Debug, test APIs, validate functionality, and handle edge cases.",
  },
  {
    number: "05",
    title: "Deploy",
    body: "Ship features and applications to production.",
  },
  {
    number: "06",
    title: "Improve",
    body: "Optimize, maintain, and continuously improve the product after launch.",
  },
];
