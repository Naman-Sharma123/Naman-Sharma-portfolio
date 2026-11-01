import fs from "node:fs";
import path from "node:path";
import * as simpleIcons from "simple-icons";

const icons = {
  "JavaScript (ES6+)": "javascript", TypeScript: "typescript", Python: "python",
  SQL: "postgresql", HTML5: "html5", CSS3: "css", "React.js": "react",
  "Next.js": "nextdotjs", "Tailwind CSS": "tailwindcss", "Shadcn/UI": "shadcnui",
  "Framer Motion": "framer", "Context API": "react", "Node.js": "nodedotjs",
  "Express.js": "express", "REST APIs": "postman", JWT: "jsonwebtokens",
  "Socket.io": "socketdotio", PostgreSQL: "postgresql", MySQL: "mysql",
  MongoDB: "mongodb", SQLite: "sqlite", "Git/GitHub": "github", Docker: "docker",
  "Sanity CMS": "sanity", "GitHub Actions": "githubactions", Jest: "jest",
  Postman: "postman", Figma: "figma", GSAP: "gsap", "Three.js": "threedotjs",
  "React Three Fiber": "react", Razorpay: "razorpay", PostHog: "posthog", Sharp: "sharp",
};
const base = path.join(process.cwd(), "node_modules", "simple-icons", "icons");
const entries = Object.entries(icons).map(([label, slug]) => {
  const svg = fs.readFileSync(path.join(base, `${slug}.svg`), "utf8");
  const d = svg.match(/<path d="([^"]+)"/)?.[1];
  if (!d) throw new Error(`No SVG path found for ${label}`);
  return `  ${JSON.stringify(label)}: ${JSON.stringify(d)},`;
});
fs.writeFileSync(path.join(process.cwd(), "data", "skill-icons.ts"), `export const skillIconPaths: Record<string, string> = {\n${entries.join("\n")}\n};\n`);
const colors = Object.entries(icons).map(([label, slug]) => {
  const icon = Object.values(simpleIcons).find((candidate) => candidate && typeof candidate === "object" && "slug" in candidate && candidate.slug === slug);
  if (!icon) throw new Error(`No Simple Icons color found for ${label}`);
  return `  ${JSON.stringify(label)}: ${JSON.stringify(`#${icon.hex}`)},`;
});
colors.push('  "Java": "#5382a1",', '  "AWS": "#ff9900",');
fs.appendFileSync(path.join(process.cwd(), "data", "skill-icons.ts"), `\nexport const skillIconColors: Record<string, string> = {\n${colors.join("\n")}\n};\n`);
