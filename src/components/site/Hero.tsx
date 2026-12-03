import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { siteConfig } from "../../config";
import { CountUp } from "./CountUp";
import { Magnetic } from "./Magnetic";
import { EASE } from "./motion";
import { MaskLines } from "./Reveal";

const AFTER_HEADLINE = 0.25 + siteConfig.hero.lines.length * 0.12 + 0.35;

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  // Background layers drift at different speeds; the headline lifts slightly as the hero leaves.
  const slow = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "18%"]);
  const fast = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "42%"]);
  const lift = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "-12%"]);
  const fade = useTransform(scrollYProgress, [0.25, 1], [1, reduce ? 1 : 0.25]);
  const { hero, social } = siteConfig;

  const rise = (i: number) => ({
    initial: { opacity: 0, y: reduce ? 0 : 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.9, ease: EASE, delay: AFTER_HEADLINE + i * 0.1 },
  });

  return (
    <section id="top" ref={ref} data-tone="paper" className="relative isolate min-h-[100svh] overflow-hidden">
      <motion.div aria-hidden style={{ y: slow }} className="hero-grid absolute inset-0 -z-10" />
      <motion.div
        aria-hidden
        style={{ y: fast }}
        className="hero-glow absolute -right-[20vw] -top-[25vw] -z-10 h-[70vw] w-[70vw] rounded-full"
      />
      <motion.span
        aria-hidden
        style={{ y: fast }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.6, ease: EASE, delay: 0.2 }}
        className="hero-mark pointer-events-none absolute -bottom-[6vw] right-[-2vw] -z-10 select-none font-serif italic leading-none"
      >
        Ak
      </motion.span>

      <motion.div
        style={{ y: lift, opacity: fade }}
        className="mx-auto flex min-h-[100svh] max-w-[1400px] flex-col justify-end px-5 pb-10 pt-32 sm:px-8 md:px-12 md:pb-14"
      >
        <motion.p {...rise(-3)} className="eyebrow mb-6 md:mb-10">
          <span className="accent-dot" /> {siteConfig.name} · {hero.eyebrow}
        </motion.p>

        <h1 className="display hero-display">
          <span className="sr-only">
            {hero.lines.map((l) => l.map((p) => p.text).join("")).join(" ")}
          </span>
          <span aria-hidden>
            <MaskLines lines={hero.lines} delay={0.25} />
          </span>
        </h1>

        <div className="mt-10 grid gap-10 md:mt-14 md:grid-cols-12 md:items-end">
          <motion.p {...rise(0)} className="max-w-[46ch] text-lg leading-relaxed text-[var(--muted)] md:col-span-5 md:text-xl">
            {hero.intro}
          </motion.p>

          <motion.div {...rise(1)} className="flex flex-wrap items-center gap-3 md:col-span-3 md:col-start-7">
            <Magnetic>
              <a href="#experience" className="btn btn-solid">
                See the work <span aria-hidden>↓</span>
              </a>
            </Magnetic>
            <Magnetic>
              <a href={`mailto:${social.email}`} className="btn btn-ghost">
                Email me
              </a>
            </Magnetic>
          </motion.div>

          <motion.dl
            initial="hidden"
            animate="show"
            variants={{ hidden: {}, show: { transition: { staggerChildren: 0.1, delayChildren: AFTER_HEADLINE + 0.25 } } }}
            className="grid grid-cols-2 gap-x-6 gap-y-6 md:col-span-3 md:col-start-10 md:gap-y-5"
          >
            {hero.stats.map((s) => (
              <motion.div
                key={s.label}
                variants={{
                  hidden: { opacity: 0, y: reduce ? 0 : 16 },
                  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE } },
                }}
                className="border-t pt-3 [border-color:var(--line)]"
              >
                <dt className="sr-only">{s.label}</dt>
                <dd className="text-3xl font-medium tracking-[-0.04em] md:text-[2rem]">
                  <CountUp value={s.value} />
                </dd>
                <dd className="mt-1 font-mono text-[10px] uppercase leading-snug tracking-[0.12em] text-[var(--muted)]">{s.label}</dd>
              </motion.div>
            ))}
          </motion.dl>
        </div>
      </motion.div>
    </section>
  );
}
