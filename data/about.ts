export type EducationEntry = {
  degree: string;
  institution: string;
  period: string;
  location?: string;
  details?: string;
};

export const aboutIntro = {
  headline: "I engineer fast, thoughtful products from concept to launch.",
  paragraphs: [
    "I’m Naman Sharma, a Software Developer at Acolyte Living based in Delhi, India.",
    "My work combines full-stack architecture, data pipelines, and interactive frontends to build seamless web experiences, from 1,000+ day-one sign-ups to 20,000+ record platforms, from idea to production.",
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
