import { siteConfig } from "../../config";
import { CountUp } from "./CountUp";
import { Item, MaskLines, Stagger } from "./Reveal";
import { SectionLabel } from "./SectionLabel";

/** A before/after range ("9.4e-3 → 4.7e-8") stacks at the arrow; a single value counts up. */
function Metric({ value }: { value: string }) {
  const arrow = value.indexOf("→");
  if (arrow < 0) {
    // "315× faster": the figure counts up large, the word sits under it.
    const space = value.indexOf(" ");
    const figure = space < 0 ? value : value.slice(0, space);
    const word = space < 0 ? "" : value.slice(space + 1);
    return (
      <span className="block">
        <span className="block whitespace-nowrap text-5xl md:text-6xl xl:text-7xl">
          <CountUp value={figure} />
        </span>
        {word && <span className="mt-1 block text-2xl text-[var(--muted)] md:text-3xl">{word}</span>}
      </span>
    );
  }
  return (
    <span className="block text-3xl md:text-4xl xl:text-5xl">
      <span className="block whitespace-nowrap text-[var(--muted)]">{value.slice(0, arrow).trim()}</span>
      <span className="block whitespace-nowrap">→ {value.slice(arrow + 1).trim()}</span>
    </span>
  );
}

export function Research() {
  return (
    <section id="research" data-tone="sand" className="section">
      <div className="wrap">
        <div className="grid gap-y-8 md:grid-cols-12">
          <div className="md:col-span-3">
            <SectionLabel index="03">Research</SectionLabel>
          </div>
          <h2 className="display-md md:col-span-9">
            <MaskLines inView lines={[[{ text: "Research, " }, { text: "measured", serif: true }, { text: "." }]]} />
          </h2>
        </div>

        {siteConfig.research.map((r, i) => (
          <article key={r.title} className="mt-24 grid gap-y-10 md:mt-32 md:grid-cols-12">
            <Stagger className="md:col-span-3">
              <Item as="p" className="font-mono text-[11px] uppercase leading-6 tracking-[0.12em] text-[var(--muted)]">
                {String(i + 1).padStart(2, "0")} · {r.dateRange}
              </Item>
              <Item as="p" className="mt-2 font-mono text-[11px] uppercase leading-6 tracking-[0.12em] text-[var(--accent)]">
                {r.group}
              </Item>
            </Stagger>

            <Stagger className="md:col-span-9">
              <Item>
                <h3 className="max-w-[22ch] text-3xl font-medium leading-[1.02] tracking-[-0.045em] md:text-6xl">{r.title}</h3>
              </Item>
              <Item as="p" className="mt-6 max-w-[62ch] text-lg leading-relaxed text-[var(--muted)]">
                {r.summary}
              </Item>
            </Stagger>

            {/* Metric strip runs wider than the text column on purpose. */}
            <Stagger
              as="dl"
              className={`grid grid-cols-2 border-t [border-color:var(--line)] md:col-span-12 md:-mx-12 ${
                r.metrics.length > 3 ? "md:grid-cols-4" : "md:grid-cols-3"
              }`}
            >
              {r.metrics.map((m) => (
                <Item key={m.label} className="metric border-b px-0 py-8 [border-color:var(--line)] md:border-b-0 md:px-12">
                  <dd className="font-medium leading-[0.95] tracking-[-0.05em]">
                    <Metric value={m.value} />
                  </dd>
                  <dt className="mt-4 font-mono text-[10px] uppercase leading-snug tracking-[0.12em] text-[var(--muted)]">{m.label}</dt>
                </Item>
              ))}
            </Stagger>

            <Stagger as="ul" className="grid gap-x-12 gap-y-5 md:col-span-9 md:col-start-4 md:grid-cols-2">
              {r.bullets.map((b) => (
                <Item as="li" key={b} className="bullet text-[15px] leading-relaxed">
                  {b}
                </Item>
              ))}
            </Stagger>

            <Stagger className="flex flex-wrap items-center gap-x-8 gap-y-3 md:col-span-9 md:col-start-4">
              <Item as="p" className="font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--muted)]">
                {r.skills.join(" / ")}
              </Item>
              {r.caseStudy && (
                <Item>
                  <a href={`/work/${r.caseStudy}/`} className="link-draw font-mono text-xs uppercase tracking-[0.14em]">
                    Case study →
                  </a>
                </Item>
              )}
              {r.link && (
                <Item>
                  <a href={r.link} target="_blank" rel="noopener noreferrer" className="link-draw font-mono text-xs uppercase tracking-[0.14em]">
                    Code ↗
                  </a>
                </Item>
              )}
            </Stagger>
          </article>
        ))}
      </div>
    </section>
  );
}
