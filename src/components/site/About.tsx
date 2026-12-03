import { siteConfig } from "../../config";
import { Item, MaskLines, Stagger } from "./Reveal";
import { SectionLabel } from "./SectionLabel";

export function About() {
  const { statement, aboutMe, skillGroups } = siteConfig;
  return (
    <section id="about" data-tone="paper" className="section">
      <div className="wrap grid gap-y-10 md:grid-cols-12">
        <div className="md:col-span-3">
          <SectionLabel index="01">About</SectionLabel>
        </div>

        <h2 className="display-md md:col-span-9">
          <MaskLines lines={[statement]} inView />
        </h2>

        <Stagger className="md:col-span-5 md:col-start-4" amount={0.3}>
          <Item as="p" className="text-lg leading-relaxed text-[var(--muted)] md:text-xl">
            {aboutMe}
          </Item>
        </Stagger>

        <Stagger
          as="dl"
          className="grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-3 md:col-span-12 md:mt-16 md:grid-cols-5 md:-mr-6"
        >
          {skillGroups.map((g) => (
            <Item key={g.label} className="border-t pt-4 [border-color:var(--line)]">
              <dt className="eyebrow mb-3">{g.label}</dt>
              {g.items.map((s) => (
                <dd key={s} className="text-[15px] leading-7 tracking-[-0.01em]">
                  {s}
                </dd>
              ))}
            </Item>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
