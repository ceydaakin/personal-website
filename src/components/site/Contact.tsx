import { siteConfig } from "../../config";
import { Magnetic } from "./Magnetic";
import { Item, MaskLines, Stagger } from "./Reveal";
import { SectionLabel } from "./SectionLabel";

export function Contact() {
  const { social, education, name } = siteConfig;
  const links = [
    { label: "Email", href: `mailto:${social.email}` },
    { label: "LinkedIn", href: social.linkedin },
    { label: "GitHub", href: social.github },
  ];

  return (
    <section id="contact" data-tone="ember" className="section section-last">
      <div className="wrap">
        <div id="education" className="grid gap-y-8 md:grid-cols-12">
          <div className="md:col-span-3">
            <SectionLabel index="05">Education</SectionLabel>
          </div>
          <Stagger className="grid gap-y-10 md:col-span-9 md:grid-cols-2 md:gap-x-12">
            {education.map((e) => (
              <Item key={e.degree} className="border-t pt-5 [border-color:var(--line)]">
                <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--muted)]">{e.dateRange}</p>
                <h3 className="mt-3 text-2xl font-medium tracking-[-0.035em]">{e.degree}</h3>
                <p className="mt-1 text-[var(--accent)]">{e.school}</p>
                <ul className="mt-4 space-y-2">
                  {e.achievements.map((a) => (
                    <li key={a} className="bullet text-[15px] leading-relaxed">
                      {a}
                    </li>
                  ))}
                </ul>
              </Item>
            ))}
          </Stagger>
        </div>

        <div className="mt-40 md:mt-56">
          <SectionLabel index="06">Contact</SectionLabel>
          <h2 className="display mt-8">
            <MaskLines inView lines={[[{ text: "Let's " }, { text: "talk", serif: true }, { text: "." }]]} />
          </h2>
          <Stagger className="mt-12 flex flex-wrap items-center gap-x-10 gap-y-6">
            <Item>
              <Magnetic strength={0.4}>
                <a href={`mailto:${social.email}`} className="btn btn-solid btn-lg">
                  {social.email}
                </a>
              </Magnetic>
            </Item>
            {links.slice(1).map((l) => (
              <Item key={l.label}>
                <a href={l.href} target="_blank" rel="noopener noreferrer" className="link-draw font-mono text-xs uppercase tracking-[0.16em]">
                  {l.label} ↗
                </a>
              </Item>
            ))}
          </Stagger>
        </div>

        <footer className="mt-32 flex flex-col justify-between gap-3 border-t pt-6 font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--muted)] [border-color:var(--line)] sm:flex-row">
          <p>© 2026 {name}</p>
          <p>Istanbul, Türkiye</p>
          <a href="#top" className="link-draw self-start">
            Back to top ↑
          </a>
        </footer>
      </div>
    </section>
  );
}
