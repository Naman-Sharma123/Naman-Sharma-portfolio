import dynamic from "next/dynamic";
import Hero from "@/components/Hero";

const Impact = dynamic(() => import("@/components/Impact"));
const Projects = dynamic(() => import("@/components/Projects"));
const Experience = dynamic(() => import("@/components/Experience"));
const Skills = dynamic(() => import("@/components/Skills"));
const Contact = dynamic(() => import("@/components/Contact"));

export default function Home() {
  return (
    <>
      <Hero />
      <Impact />
      <Projects />
      <Experience />
      <Skills />
      <Contact />
    </>
  );
}
