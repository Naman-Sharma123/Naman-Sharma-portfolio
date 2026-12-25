import { existsSync } from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import ResumeScrapbookClient from "@/components/ResumeScrapbookClient";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Resume | Naman Sharma",
  description:
    "Resume of Naman Sharma, Software Developer at Acolyte Living.",
};

export default function ResumePage() {
  const resumeExists = existsSync(
    path.join(process.cwd(), "public", site.resumeFile)
  );

  return <ResumeScrapbookClient resumeExists={resumeExists} />;
}
