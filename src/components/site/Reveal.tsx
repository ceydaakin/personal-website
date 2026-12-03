import { motion, useReducedMotion, type Variants } from "motion/react";
import type { ReactNode } from "react";
import { EASE, SPRING } from "./motion";

type Segment = { text: string; serif?: boolean };

export function Segments({ parts }: { parts: Segment[] }) {
  return (
    <>
      {parts.map((p, i) =>
        p.serif ? (
          <em key={i} className="font-serif font-normal italic tracking-[-0.02em]">
            {p.text}
          </em>
        ) : (
          <span key={i}>{p.text}</span>
        ),
      )}
    </>
  );
}

/** Lines slide up out of a clipping mask, one after another. */
export function MaskLines({
  lines,
  delay = 0,
  stagger = 0.12,
  className = "",
  inView = false,
}: {
  lines: Segment[][];
  delay?: number;
  stagger?: number;
  className?: string;
  inView?: boolean;
}) {
  const reduce = useReducedMotion();
  const trigger = inView
    ? { whileInView: "show", viewport: { once: true, amount: 0.6 } }
    : { animate: "show" };
  return (
    <motion.span className={`block ${className}`} initial="hidden" {...trigger}>
      {lines.map((line, i) => (
        <span key={i} className="block overflow-hidden pb-[0.08em] -mb-[0.08em]">
          <motion.span
            className="block will-change-transform"
            variants={{
              hidden: reduce ? { opacity: 0 } : { y: "110%" },
              show: reduce ? { opacity: 1 } : { y: "0%" },
            }}
            transition={{ duration: reduce ? 0.4 : 1.1, ease: EASE, delay: delay + i * stagger }}
          >
            <Segments parts={line} />
          </motion.span>
        </span>
      ))}
    </motion.span>
  );
}

const group: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
};

/** A container whose Item children fade and rise in sequence when it scrolls into view. */
export function Stagger({
  children,
  className = "",
  as = "div",
  amount = 0.2,
}: {
  children: ReactNode;
  className?: string;
  as?: "div" | "ul" | "ol" | "dl" | "section";
  amount?: number;
}) {
  const Tag = motion[as];
  return (
    <Tag className={className} variants={group} initial="hidden" whileInView="show" viewport={{ once: true, amount }}>
      {children}
    </Tag>
  );
}

export function Item({
  children,
  className = "",
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  as?: "div" | "li" | "p" | "span";
}) {
  const reduce = useReducedMotion();
  const Tag = motion[as];
  return (
    <Tag
      className={className}
      variants={{
        hidden: reduce ? { opacity: 0 } : { opacity: 0, y: 28, filter: "blur(6px)" },
        show: reduce
          ? { opacity: 1, transition: { duration: 0.4 } }
          : { opacity: 1, y: 0, filter: "blur(0px)", transition: { ...SPRING, opacity: { duration: 0.8, ease: EASE } } },
      }}
    >
      {children}
    </Tag>
  );
}
