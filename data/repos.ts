export type Repo = {
  name: string;
  description: string;
  href: string;
  language: string;
};

// Pulled from https://api.github.com/users/Naman-Sharma123/repos
// Kept to repos with a real description — nothing here is invented.
export const repos: Repo[] = [
  {
    name: "Alogithm Visualizer",
    description:
      "Interactive algorithm visualization tool for understanding sorting and pathfinding algorithms through step-by-step animations.",
    href: "https://github.com/Naman-Sharma123/Algorithm_Visualizer",
    language: "JavaScript",
  },
  {
    name: "LeadFlow-CRM",
    description:
      "MERN-based lead management and reporting dashboard with analytics, filters, charts, CSV/XLSX exports, and authentication.",
    href: "https://github.com/Naman-Sharma123/LeadFlow-CRM",
    language: "JavaScript",
  },
  {
    name: "zorvyn-finance-dashboard",
    description: "A finance dashboard interface built with React and TypeScript.",
    href: "https://github.com/Naman-Sharma123/zorvyn-finance-dashboard",
    language: "TypeScript",
  },
  {
    name: "mqtt-backend",
    description:
      "FastAPI backend powering a sensor monitoring system — handles API requests, MQTT communication, database operations, and real-time data processing.",
    href: "https://github.com/Naman-Sharma123/mqtt-backend",
    language: "Python",
  },
  {
    name: "product-palette",
    description: "A product management dashboard built with React, TypeScript, and Tailwind CSS.",
    href: "https://github.com/Naman-Sharma123/product-palette",
    language: "TypeScript",
  },
  {
    name: "Webnest-Media",
    description:
      "A React.js frontend implementation of a Figma design, featuring a responsive layout and reusable components.",
    href: "https://github.com/Naman-Sharma123/Webnest-Media",
    language: "CSS",
  },
];
