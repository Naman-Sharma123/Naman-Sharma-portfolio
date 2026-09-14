export type EducationEntry = {
  degree: string;
  institution: string;
  period: string;
  location?: string;
  details?: string;
};

export type QualificationEntry = {
  exam: string;
  board: string;
  year: string;
  score: string;
  school?: string;
};

export const aboutIntro = {
  headline: "Building software with curiosity, ownership, and care.",
  paragraphs: [
    "I'm Naman Sharma, a Software Developer based in Gurugram, India. I work across the full stack — from polished frontend interfaces to backend APIs, databases, and production deployments.",
    "What drives me is taking ideas from concept to something real people use. Whether it's a client-facing platform, an AI-integrated workflow, or a solo-built product launch, I care about clarity, performance, and the details that make software feel intentional.",
  ],
};

export const education: EducationEntry[] = [
  {
    degree: "Bachelor of Technology — Computer Science",
    institution: "Your University Name",
    period: "2022 — 2026",
    location: "India",
    details: "Coursework in data structures, web development, databases, and software engineering.",
  },
  // Add more degrees if needed
];

export const qualifications: QualificationEntry[] = [
  {
    exam: "Class 12th",
    board: "CBSE",
    year: "2020",
    score: "XX%",
    school: "Your School Name",
  },
  {
    exam: "Class 10th",
    board: "CBSE",
    year: "2018",
    score: "XX%",
    school: "Your School Name",
  },
];

export const aboutSections = [
  { id: "story", label: "Story" },
  { id: "education", label: "Education" },
  { id: "qualifications", label: "Qualifications" },
  { id: "experience", label: "Experience" },
  { id: "work", label: "Work" },
] as const;
