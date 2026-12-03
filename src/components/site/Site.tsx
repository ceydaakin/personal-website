import { ReactLenis } from "lenis/react";
import { MotionConfig, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";
import { siteConfig } from "../../config";
import { About } from "./About";
import { Contact } from "./Contact";
import { Cursor } from "./Cursor";
import { Experience } from "./Experience";
import { Hero } from "./Hero";
import { Nav, SECTIONS } from "./Nav";
import { Projects } from "./Projects";
import { Research } from "./Research";

/**
 * Watches which section crosses the middle of the viewport. Its data-tone drives the page
 * background (html[data-tone], transitioned in CSS) and its id drives the nav indicator.
 */
function useActiveSection() {
  const [active, setActive] = useState("");
  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>("section[data-tone]"));
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const el = e.target as HTMLElement;
          document.documentElement.dataset.tone = el.dataset.tone ?? "paper";
          setActive(SECTIONS.some((s) => s.id === el.id) ? el.id : "");
        }
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);
  return active;
}

function Page() {
  const active = useActiveSection();
  return (
    <>
      <Cursor />
      <Nav active={active} name={siteConfig.name} />
      <main>
        <Hero />
        <About />
        <Experience />
        <Research />
        <Projects />
        <Contact />
      </main>
    </>
  );
}

export default function Site() {
  const reduce = useReducedMotion();
  return (
    <MotionConfig reducedMotion="user">
      {reduce ? (
        <Page />
      ) : (
        <ReactLenis root options={{ lerp: 0.09, anchors: { offset: 0 } }}>
          <Page />
        </ReactLenis>
      )}
    </MotionConfig>
  );
}
