import Container from "./Container";
import Reveal from "./Reveal";
import { experience, experienceHighlights } from "@/data/experience";

export default function Experience() {
  return (
    <section id="experience" className="py-12 sm:py-14 md:py-16 border-t border-line">
      <Container>
        <Reveal>
          <p className="section-label mb-3">03 / THE JOURNEY</p>
          <h2 className="font-display font-medium tracking-[-0.02em] text-[9vw] sm:text-[6vw] lg:text-[3.4vw] leading-[1.02] mb-8 sm:mb-10 md:mb-12">
            The Path So Far.
          </h2>
        </Reveal>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-5 sm:gap-6 md:gap-10 mb-10 sm:mb-12 md:mb-14 pb-8 sm:pb-10 md:pb-12 border-b border-line">
          {experienceHighlights.map((h, i) => (
            <Reveal key={h.label} delay={i * 0.06}>
              <p className="font-display text-[8vw] xs:text-[7vw] sm:text-[4vw] md:text-[3.5vw] lg:text-[2.6vw] leading-none">
                {h.value}
              </p>
              <p className="font-mono mt-2 sm:mt-3 text-[11px] sm:text-xs text-muted leading-snug">{h.label}</p>
            </Reveal>
          ))}
        </div>

        <div className="space-y-10 md:space-y-12">
          {experience.map((job, i) => (
            <Reveal key={job.company} delay={i * 0.05}>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10">
                <div className="lg:col-span-4">
                  <h3 className="font-display text-[1.6rem] tracking-tight">
                    {job.company}
                  </h3>
                  <p className="text-gold text-[14.5px] mt-1">{job.role}</p>
                  <p className="font-mono text-muted text-xs mt-3">
                    {job.period}
                    {job.location ? ` · ${job.location}` : ""}
                  </p>
                </div>

                <div className="lg:col-span-8">
                  <p className="text-[15.5px] leading-relaxed text-paper/60 max-w-[64ch] mb-6">
                    {job.summary}
                  </p>
                  <ul className="space-y-4">
                    {job.bullets.map((b, idx) => (
                      <li
                        key={idx}
                        className="flex gap-4 text-[14.5px] leading-relaxed text-paper/60 max-w-[68ch]"
                      >
                        <span className="text-gold mt-1.5 h-1 w-1 rounded-full bg-gold shrink-0" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

