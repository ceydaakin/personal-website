import { motion, useMotionValue, useSpring } from "motion/react";
import { useEffect, useState } from "react";

/**
 * Desktop-only cursor: a dot that tracks the pointer and a ring that trails it,
 * growing over links and buttons and showing a label over elements with data-cursor.
 */
export function Cursor() {
  const [enabled, setEnabled] = useState(false);
  const [state, setState] = useState<{ hover: boolean; label: string }>({ hover: false, label: "" });
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const rx = useSpring(x, { stiffness: 260, damping: 28, mass: 0.6 });
  const ry = useSpring(y, { stiffness: 260, damping: 28, mass: 0.6 });

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)");
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setEnabled(fine.matches && !calm.matches);
    update();
    fine.addEventListener("change", update);
    calm.addEventListener("change", update);
    return () => {
      fine.removeEventListener("change", update);
      calm.removeEventListener("change", update);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;
    document.documentElement.classList.add("has-cursor");
    const move = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      const target = (e.target as Element | null)?.closest("a, button, [data-cursor]");
      const label = target?.getAttribute("data-cursor") ?? "";
      setState((s) => (s.hover === !!target && s.label === label ? s : { hover: !!target, label }));
    };
    window.addEventListener("pointermove", move);
    return () => {
      window.removeEventListener("pointermove", move);
      document.documentElement.classList.remove("has-cursor");
    };
  }, [enabled]);

  if (!enabled) return null;
  const big = state.label ? 84 : state.hover ? 52 : 30;
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[100]">
      <motion.div className="cursor-dot absolute left-0 top-0 h-1.5 w-1.5 rounded-full" style={{ x, y, translateX: "-50%", translateY: "-50%" }} />
      <motion.div
        className="cursor-ring absolute left-0 top-0 flex items-center justify-center rounded-full border font-mono text-[10px] uppercase tracking-[0.14em]"
        style={{ x: rx, y: ry, translateX: "-50%", translateY: "-50%" }}
        animate={{ width: big, height: big, opacity: 1 }}
        transition={{ type: "spring", stiffness: 300, damping: 26 }}
        data-filled={state.label ? "true" : "false"}
      >
        {state.label}
      </motion.div>
    </div>
  );
}
