import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";
import { useRef } from "react";
import { siteConfig } from "../../config";
import { Item, MaskLines, Stagger } from "./Reveal";
import { SectionLabel } from "./SectionLabel";

export function Experience() {
  const list = useRef<HTMLOListElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: list, offset: ["start 75%", "end 55%"] });
  const draw = useSpring(scrollYProgress, { stiffness: 90, damping: 24, mass: 0.6 });
  const jobs = siteConfig.experience;

  return (
    <section id="experience" data-tone="stone" className="section">
      <div className="wrap grid gap-y-12 md:grid-cols-12">
        <div className="md:col-span-4">
          <div className="md:sticky md:top-28">
            <SectionLabel index="02">Experience</SectionLabel>
            <h2 className="display-md mt-6">
              <MaskLines
                inView
                lines={[[{ text: "Where I've" }], [{ text: "shipped", serif: true }, { text: "." }]]}
              />
            </h2>
            <p className="mt-6 font-mono text-xs uppercase tracking-[0.14em] text-[var(--muted)]">
              {String(jobs.length).padStart(2, "0")} roles · 2024 to now
            </p>
          </div>
        </div>

        <ol ref={list} className="relative md:col-span-8">
          <span aria-hidden className="absolute bottom-0 left-0 top-0 w-px bg-[var(--line)] md:left-[9.5rem]" />
          <motion.span
            aria-hidden
            style={{ scaleY: reduce ? 1 : draw }}
            className="absolute bottom-0 left-0 top-0 w-px origin-top bg-[var(--accent)] md:left-[9.5rem]"
          />
          {jobs.map((job) => (
            <li key={job.company + job.title} className="relative pb-16 pl-6 last:pb-0 md:pl-0">
              <Stagger className="grid md:grid-cols-[9.5rem_1fr]" amount={0.25}>
                <Item className="mb-3 font-mono text-[11px] uppercase leading-5 tracking-[0.12em] text-[var(--muted)] md:mb-0 md:pr-8">
                  {job.dateRange}
                </Item>
                <div className="relative md:pl-10">
                  <span aria-hidden className="timeline-dot absolute -left-[1.85rem] top-2 md:-left-[5px]" />
                  <Item as="p" className="eyebrow text-[var(--accent)]">
                    {job.company}
                  </Item>
                  <Item>
                    <h3 className="mt-2 text-2xl font-medium leading-tight tracking-[-0.035em] md:text-[2rem]">{job.title}</h3>
                  </Item>
                  {job.skills && (
                    <Item as="p" className="mt-3 font-mono text-[11px] uppercase leading-6 tracking-[0.1em] text-[var(--muted)]">
                      {job.skills.join(" / ")}
                    </Item>
                  )}
                  <Stagger as="ul" className="mt-5 space-y-3">
                    {job.bullets.map((b) => (
                      <Item as="li" key={b} className="bullet text-[15px] leading-relaxed md:text-base">
                        {b}
                      </Item>
                    ))}
                  </Stagger>
                  {job.caseStudy && (
                    <Item>
                      <a href={`/work/${job.caseStudy}/`} className="link-draw mt-5 inline-block font-mono text-xs uppercase tracking-[0.14em]">
                        Read the case study →
                      </a>
                    </Item>
                  )}
                </div>
              </Stagger>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
