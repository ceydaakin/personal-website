import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";
import { siteConfig } from "../../config";
import { EASE } from "./motion";
import { MaskLines } from "./Reveal";
import { SectionLabel } from "./SectionLabel";

type Project = (typeof siteConfig.projects)[number];

// Alternating wide/narrow spans so the grid reads as a composed spread, not a uniform list.
const SPANS = ["md:col-span-7", "md:col-span-5 md:mt-28", "md:col-span-5 md:col-start-2", "md:col-span-6"];

function target(p: Project) {
  if ("caseStudy" in p && p.caseStudy) return { href: `/work/${p.caseStudy}/`, external: false };
  if ("link" in p && p.link) return { href: p.link, external: true };
  return null;
}

function Card({ project, index }: { project: Project; index: number }) {
  const reduce = useReducedMotion();
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const rotateX = useSpring(useTransform(my, [0, 1], [5, -5]), { stiffness: 160, damping: 20 });
  const rotateY = useSpring(useTransform(mx, [0, 1], [-6, 6]), { stiffness: 160, damping: 20 });
  const glowX = useTransform(mx, (v) => `${v * 100}%`);
  const glowY = useTransform(my, (v) => `${v * 100}%`);
  const t = target(project);

  function move(e: React.PointerEvent<HTMLElement>) {
    if (reduce || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width);
    my.set((e.clientY - r.top) / r.height);
  }
  function leave() {
    mx.set(0.5);
    my.set(0.5);
  }

  const body = (
    <>
      <motion.span
        aria-hidden
        className="card-glow pointer-events-none absolute inset-0 rounded-[inherit]"
        style={{ "--gx": glowX, "--gy": glowY } as never}
      />
      <div className="relative flex items-start justify-between gap-6">
        <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--muted)]">
          {String(index + 1).padStart(2, "0")}
        </span>
        {t && (
          <span aria-hidden className="card-arrow font-mono text-sm">
            {t.external ? "↗" : "→"}
          </span>
        )}
      </div>
      <h3 className="relative mt-10 text-3xl font-medium leading-[1.02] tracking-[-0.045em] md:mt-16 md:text-[2.75rem]">
        {project.name}
      </h3>
      <p className="relative mt-3 font-mono text-[11px] uppercase leading-6 tracking-[0.1em] text-[var(--muted)]">
        {project.skills.join(" / ")}
      </p>
      <div className="card-detail relative">
        <div className="overflow-hidden">
          <p className="pt-5 text-[15px] leading-relaxed text-[var(--muted)]">{project.description}</p>
          {t && (
            <p className="pt-4 font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--accent)]">
              {t.external ? "Open project ↗" : "Read the case study →"}
            </p>
          )}
        </div>
      </div>
    </>
  );

  const className = "project-card group relative block h-full rounded-2xl border p-6 md:p-9 [border-color:var(--line)]";
  const style = { rotateX: reduce ? 0 : rotateX, rotateY: reduce ? 0 : rotateY, transformPerspective: 1100 };
  const handlers = { onPointerMove: move, onPointerLeave: leave };

  return (
    <motion.div
      className={`${SPANS[index % SPANS.length]}`}
      initial={{ opacity: 0, y: reduce ? 0 : 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 1, ease: EASE, delay: (index % 2) * 0.12 }}
    >
      {t ? (
        <motion.a
          href={t.href}
          {...(t.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          data-cursor={t.external ? "Open" : "Read"}
          className={className}
          style={style}
          {...handlers}
        >
          {body}
        </motion.a>
      ) : (
        <motion.div className={className} style={style} {...handlers}>
          {body}
        </motion.div>
      )}
    </motion.div>
  );
}

export function Projects() {
  return (
    <section id="projects" data-tone="paper" className="section">
      <div className="wrap">
        <div className="grid gap-y-8 md:grid-cols-12">
          <div className="md:col-span-3">
            <SectionLabel index="04">Projects</SectionLabel>
          </div>
          <h2 className="display-md md:col-span-9">
            <MaskLines inView lines={[[{ text: "Selected " }, { text: "work", serif: true }, { text: "." }]]} />
          </h2>
        </div>
        <div className="mt-20 grid gap-6 md:mt-28 md:grid-cols-12 md:gap-8">
          {siteConfig.projects.map((p, i) => (
            <Card key={p.name} project={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
