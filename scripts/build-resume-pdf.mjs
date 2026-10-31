import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const pages = [
  [
    ["Naman Sharma", 22, true], ["FULL STACK DEVELOPER", 10, false],
    ["namansh7022@gmail.com  |  github.com/Naman-Sharma123  |  linkedin.com/in/naman-sharma-09a32924b", 9, false],
    ["SUMMARY", 13, true], ["I build production web applications with React, Next.js, Node.js and PostgreSQL.", 10],
    ["At Acolyte Living, I work directly with clients and have contributed across 8+ projects.", 10],
    ["My work includes a launch site with 1,000+ registrations on day one and an AMP for Email", 10],
    ["system capable of 20,000 emails per minute. I graduated in Computer Science in 2026 and", 10],
    ["am looking for a full-time Software Developer or Full Stack role.", 10],
    ["EXPERIENCE", 13, true], ["Full Stack Developer Intern | Acolyte Living | May 2026 - Present", 11, true],
    ["- Developed, deployed and maintained applications across 8+ client projects with React.js,", 9],
    ["  Next.js, Node.js and PostgreSQL, delivering responsive interfaces and API features.", 9],
    ["- Developed interactive AMP for Email with a pipeline capable of 20,000 emails per minute;", 9],
    ["  a campaign management dashboard is in progress.", 9],
    ["- Built a 50+ question conditional questionnaire: 1,000+ launch registrations and 50%", 9],
    ["  completion. CRM lead capture recorded 1,200+ leads.", 9],
    ["- Designed reusable Sanity CMS schemas, reducing content management workload by 67%.", 9],
    ["- Improved SEO and frontend performance, debugged REST APIs, and wrote Jest and Postman tests.", 9],
    ["Web Development Intern | NeuroNexus Innovations | Apr 2025 - May 2025", 11, true],
    ["- Cut dashboard load time by 30% for 50+ users with a responsive React dashboard and", 9],
    ["  optimized component state; delivered features on schedule in an Agile workflow.", 9],
  ],
  [
    ["Naman Sharma | Resume", 18, true],
    ["PROJECTS", 13, true], ["HIM | Full Stack E-Commerce Platform", 11, true],
    ["Sole developer for an influencer-led clothing brand: built product catalogue, checkout", 9],
    ["with Razorpay payment integration and order management. Result: 1,000+ registrations", 9],
    ["within 24 hours. Stack: Next.js, React, Node.js, MySQL, TypeScript, Tailwind CSS,", 9],
    ["Framer Motion, Context API and Razorpay.", 9],
    ["Skye Careers | Careers Platform", 11, true],
    ["Careers platform for Skye.", 9],
    ["TECHNICAL SKILLS", 13, true],
    ["Languages: JavaScript (ES6+), TypeScript, Java, Python, SQL, HTML5, CSS3", 9],
    ["Frontend: React.js, Next.js, Tailwind CSS, Shadcn/UI, Framer Motion, Context API", 9],
    ["Backend & APIs: Node.js, Express.js, REST APIs, JWT, Socket.io", 9],
    ["Databases: PostgreSQL, MySQL, MongoDB, SQLite", 9],
    ["Tools & Platforms: Git/GitHub, Docker, AWS, Sanity CMS, GitHub Actions, Jest, Postman, Figma", 9],
    ["EDUCATION", 13, true], ["SRM Institute of Science and Technology", 11, true],
    ["B.Tech in Computer Science Engineering, 2022 - 2026 | CGPA 7.44/10", 9],
    ["CERTIFICATIONS", 13, true], ["Full Stack Web Development, Udemy | Database Management System, NPTEL", 9],
  ],
];
const esc = (s) => s.replace(/\\/g, "\\\\").replace(/\(/g, "\\(").replace(/\)/g, "\\)");
const objects = [];
const add = (body) => { objects.push(body); return objects.length; };
const fontRegular = add("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>");
const fontBold = add("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>");
const pageIds = [];
for (const rows of pages) {
  let y = 752;
  const commands = ["BT"];
  for (const [text, size, bold] of rows) {
    if (["SUMMARY", "EXPERIENCE", "PROJECTS", "TECHNICAL SKILLS", "EDUCATION", "CERTIFICATIONS"].includes(text)) y -= 7;
    commands.push(`/${bold ? "F2" : "F1"} ${size} Tf 1 0 0 1 48 ${y} Tm (${esc(text)}) Tj`);
    y -= size >= 18 ? 30 : size >= 13 ? 22 : size >= 11 ? 18 : 14;
  }
  commands.push("ET");
  const stream = commands.join("\n");
  const contentId = add(`<< /Length ${Buffer.byteLength(stream)} >>\nstream\n${stream}\nendstream`);
  const pageId = add(`<< /Type /Page /Parent PAGES /MediaBox [0 0 612 792] /Resources << /Font << /F1 ${fontRegular} 0 R /F2 ${fontBold} 0 R >> >> /Contents ${contentId} 0 R >>`);
  pageIds.push(pageId);
}
const pagesId = add(`<< /Type /Pages /Kids [${pageIds.map((id) => `${id} 0 R`).join(" ")}] /Count ${pageIds.length} >>`);
const catalogId = add(`<< /Type /Catalog /Pages ${pagesId} 0 R >>`);
for (const pageId of pageIds) objects[pageId - 1] = objects[pageId - 1].replace("/Parent PAGES", `/Parent ${pagesId} 0 R`);
let pdf = "%PDF-1.4\n";
const offsets = [0];
objects.forEach((body, i) => { offsets.push(Buffer.byteLength(pdf)); pdf += `${i + 1} 0 obj\n${body}\nendobj\n`; });
const xref = Buffer.byteLength(pdf);
pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
for (const offset of offsets.slice(1)) pdf += `${String(offset).padStart(10, "0")} 00000 n \n`;
pdf += `trailer\n<< /Size ${objects.length + 1} /Root ${catalogId} 0 R >>\nstartxref\n${xref}\n%%EOF`;
fs.writeFileSync(path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "public", "Naman_Sharma_Resume.pdf"), pdf);


