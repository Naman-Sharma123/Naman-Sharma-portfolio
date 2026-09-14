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
      "API Integration",
      "Authentication",
      "Server-Side Logic",
    ],
  },
  {
    number: "03",
    title: "Data & Content",
    items: [
      "PostgreSQL",
      "SQL",
      "Sanity CMS",
      "Database-Driven Applications",
    ],
  },
  {
    number: "04",
    title: "AI & Modern Web",
    items: [
      "AI Integrations",
      "LLM-Powered Features",
      "RAG Pipelines",
      "AI-Driven Tooling",
    ],
  },
];

export const toolkitGroups = [
  {
    title: "Frontend",
    tools: ["React.js", "Next.js", "JavaScript", "TypeScript", "Tailwind CSS", "Framer Motion"],
  },
  {
    title: "Backend",
    tools: ["Node.js", "REST APIs"],
  },
  {
    title: "Database",
    tools: ["PostgreSQL", "SQL"],
  },
  {
    title: "CMS",
    tools: ["Sanity"],
  },
  {
    title: "Tools",
    tools: ["Git", "GitHub", "Vercel"],
  },
  {
    title: "AI",
    tools: ["LLM Integrations", "RAG", "AI-Powered Applications"],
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
