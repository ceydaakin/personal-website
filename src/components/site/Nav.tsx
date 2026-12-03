import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { useState } from "react";
import { EASE } from "./motion";

export const SECTIONS = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "research", label: "Research" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];

export function Nav({ active, name }: { active: string; name: string }) {
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);

  // Hide while scrolling down past the hero, show again on any upward scroll.
  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setHidden(y > prev && y > 160 && !open);
  });

  return (
    <motion.header
      className="fixed inset-x-0 top-0 z-50"
      animate={{ y: hidden ? "-110%" : "0%" }}
      transition={{ duration: 0.6, ease: EASE }}
    >
      <div className="mx-auto flex max-w-[1400px] items-center justify-between px-5 py-4 sm:px-8 md:px-12">
        <a href="#top" className="link-draw font-mono text-xs uppercase tracking-[0.16em]">
          {name}
        </a>

        <nav aria-label="Sections" className="hidden md:block">
          <ul className="nav-pill flex items-center gap-1 rounded-full p-1">
            {SECTIONS.map((s) => (
              <li key={s.id} className="relative">
                {active === s.id && (
                  <motion.span
                    layoutId="nav-active"
                    className="nav-indicator absolute inset-0 rounded-full"
                    transition={{ type: "spring", stiffness: 380, damping: 34 }}
                  />
                )}
                <a
                  href={`#${s.id}`}
                  aria-current={active === s.id ? "true" : undefined}
                  className="relative z-10 block rounded-full px-4 py-2 font-mono text-[11px] uppercase tracking-[0.14em]"
                >
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <button
          type="button"
          className="font-mono text-xs uppercase tracking-[0.16em] md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-menu"
            aria-label="Sections"
            className="mobile-menu md:hidden"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12, transition: { duration: 0.2 } }}
            transition={{ duration: 0.5, ease: EASE }}
          >
            <ul className="px-5 pb-8 pt-2 sm:px-8">
              {SECTIONS.map((s, i) => (
                <motion.li
                  key={s.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, ease: EASE, delay: 0.04 * i }}
                >
                  <a
                    href={`#${s.id}`}
                    onClick={() => setOpen(false)}
                    className="block border-b py-4 text-4xl font-medium tracking-[-0.04em] [border-color:var(--line)]"
                  >
                    {s.label}
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
