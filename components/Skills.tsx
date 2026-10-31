"use client";
import { motion } from "framer-motion";
import Container from "./Container";
import Reveal from "./Reveal";
import { toolkitGroups } from "@/data/toolkit";
import { skillIconColors, skillIconPaths } from "@/data/skill-icons";
import { viewportOnce } from "@/lib/motion";

function SkillMark({ name }: { name: string }) {
  const path = skillIconPaths[name];
  if (path) return <svg aria-hidden="true" viewBox="0 0 24 24" className="h-8 w-8 shrink-0" fill={skillIconColors[name]}><path d={path}/></svg>;
  if (name === "Java") return <svg aria-hidden="true" viewBox="0 0 24 24" className="h-8 w-8 shrink-0" fill="none" stroke={skillIconColors.Java} strokeWidth="1.5"><path d="M9 7c3-2 3-3 1-5m4 6c3-2 3-3 1-5M6 12h12l-1 6H7l-1-6Zm-1 9h14M4 15c1 1 2 1 3 1m10-1c1 0 2 0 3-1M8 20c2 1 6 1 8 0"/></svg>;
  return <svg aria-hidden="true" viewBox="0 0 32 24" className="h-8 w-10 shrink-0" fill="none" stroke={skillIconColors.AWS} strokeWidth="1.2"><path d="M3 14a5 5 0 0 1 8-4 7 7 0 0 1 13 2 4 4 0 0 1 0 8H8a5 5 0 0 1-5-6Z"/><text x="15" y="17" textAnchor="middle" fontSize="7" fill={skillIconColors.AWS} stroke="none">AWS</text></svg>;
}

export default function Skills() {
  return <section id="skills" className="border-t border-line py-20 sm:py-28"><Container>
    <Reveal><p className="section-label">04 / Technical skills</p><h2 className="section-title skill-title">Technologies and knowledge</h2></Reveal>
    <div className="skill-tree mt-12 ml-2 border-l-2 border-gold/60 pl-6 sm:ml-6 sm:pl-10">
      {toolkitGroups.map((group, i) => <motion.section key={group.title} initial={{ opacity: 0, x: -10 }} whileInView={{ opacity: 1, x: 0 }} viewport={viewportOnce} transition={{ duration: 0.45, delay: i * 0.08 }} className="skill-branch relative pb-10 last:pb-0">
        <h3 className="inline-flex border-b-2 border-gold/70 pb-1 font-display text-xl font-semibold uppercase tracking-wide text-paper sm:text-2xl"><span className="mr-3 font-mono text-xs text-gold">0{i + 1}</span>{group.title}</h3>
        <div className="skill-scroll mt-5 overflow-x-auto border border-gold/55 px-4 py-4 sm:ml-12 sm:px-6" role="region" aria-label={`${group.title} skills`} tabIndex={0}>
          <ul className="flex w-max items-center gap-5 sm:gap-7">{group.tools.map((skill) => <li key={skill} className="flex min-w-[76px] flex-col items-center gap-2 text-center text-[11px] text-paper/85 transition-transform duration-200 hover:-translate-y-0.5 sm:min-w-[88px] sm:text-xs"><SkillMark name={skill}/><span className="max-w-[100px] leading-tight">{skill}</span></li>)}</ul>
        </div>
      </motion.section>)}
    </div>
  </Container></section>;
}
