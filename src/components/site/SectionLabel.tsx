import { motion } from "motion/react";
import { EASE } from "./motion";

/** Small mono label that opens each section: "(02) Experience". */
export function SectionLabel({ index, children }: { index: string; children: string }) {
  return (
    <motion.p
      className="eyebrow"
      initial={{ opacity: 0, x: -12 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 1 }}
      transition={{ duration: 0.8, ease: EASE }}
    >
      <span className="text-[var(--accent)]">({index})</span> {children}
    </motion.p>
  );
}
