export type EducationEntry = {
  degree: string;
  institution: string;
  period: string;
  location?: string;
  details?: string;
};

export const aboutIntro = {
  headline: "I build software from requirements to deployment.",
  paragraphs: [
    "I'm a Software Developer at Acolyte Living (transitioning full-time following my internship in November 2026), working directly with clients to turn requirements into live websites, CRM-connected modules, and internal tools.",
    "I've delivered work across 8+ client projects, including HIM World (1,000+ registrations in 24 hours), Skye Careers (nearly 20,000 jobs collected in a development run), and an AMP for Email system capable of 20,000 emails per minute.",
  ],
};

export const education: EducationEntry[] = [
  {
    degree: "B.Tech in Computer Science Engineering",
    institution: "SRM Institute of Science and Technology",
    period: "2022 - 2026",
  },
];

export const qualifications: {
  exam: string;
  board: string;
  year: string;
  score: string;
  school?: string;
}[] = [
  { exam: "Full Stack Web Development", board: "Udemy", year: "", score: "" },
  { exam: "Database Management System", board: "NPTEL", year: "", score: "" },
];

export const aboutSections = [
  { id: "story", label: "About" },
  { id: "education", label: "Education" },
  { id: "experience", label: "Experience" },
  { id: "work", label: "Work" },
] as const;
