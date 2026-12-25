import type { Metadata } from "next";
import AboutDeckClient from "@/components/AboutDeckClient";

export const metadata: Metadata = {
  title: "About | Naman Sharma",
  description:
    "Background, education, experience, and Résumé & contact of Naman Sharma, Software Developer at Acolyte Living.",
};

export default function AboutPage() {
  return <AboutDeckClient />;
}
