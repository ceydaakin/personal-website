import { animate, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { EASE } from "./motion";

/**
 * Splits "315× faster" into prefix "", number 315, suffix "× faster".
 * Values with an arrow or exponent ("9.4e-3 → 4.7e-8") are ranges, not counts, so they return null.
 */
export function splitNumber(value: string): { prefix: string; num: number; decimals: number; suffix: string } | null {
  if (value.includes("→") || value.includes("e-")) return null;
  let start = -1;
  for (let i = 0; i < value.length; i++) {
    if (value[i] >= "0" && value[i] <= "9") {
      start = i;
      break;
    }
  }
  if (start < 0) return null;
  let end = start;
  while (end < value.length && ((value[end] >= "0" && value[end] <= "9") || value[end] === ".")) end++;
  const raw = value.slice(start, end);
  const dot = raw.indexOf(".");
  return {
    prefix: value.slice(0, start),
    num: Number(raw),
    decimals: dot < 0 ? 0 : raw.length - dot - 1,
    suffix: value.slice(end),
  };
}

export function CountUp({ value, className = "" }: { value: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduce = useReducedMotion();
  const parts = splitNumber(value);
  const [shown, setShown] = useState(parts ? `${parts.prefix}0${parts.suffix}` : value);

  useEffect(() => {
    if (!parts || !inView) return;
    if (reduce) {
      setShown(value);
      return;
    }
    const controls = animate(0, parts.num, {
      duration: 1.6,
      ease: EASE,
      onUpdate: (n) => setShown(`${parts.prefix}${n.toFixed(parts.decimals)}${parts.suffix}`),
    });
    return () => controls.stop();
  }, [inView, reduce]);

  return (
    <span ref={ref} className={`tabular-nums ${className}`} aria-label={value}>
      {shown}
    </span>
  );
}
