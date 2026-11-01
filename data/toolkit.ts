export const toolkitGroups = [
  { title: "Languages", tools: ["JavaScript (ES6+)", "TypeScript", "Java", "Python", "SQL", "HTML5", "CSS3"] },
  { title: "Frontend", tools: ["React.js", "Next.js", "Tailwind CSS", "Shadcn/UI", "Framer Motion", "Context API", "GSAP", "Three.js", "React Three Fiber"] },
  { title: "Backend & APIs", tools: ["Node.js", "Express.js", "REST APIs", "JWT", "Socket.io", "Razorpay"] },
  { title: "Databases", tools: ["PostgreSQL", "MySQL", "MongoDB", "SQLite"] },
  { title: "Tools & Platforms", tools: ["Git/GitHub", "Docker", "AWS", "Sanity CMS", "GitHub Actions", "Jest", "Postman", "Figma", "PostHog", "Sharp"] },
];
export const whatIBuild = toolkitGroups.map((group, i) => ({ number: String(i + 1).padStart(2, "0"), ...group, items: group.tools }));
