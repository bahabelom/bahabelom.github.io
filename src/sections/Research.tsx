import { research } from "@/content/profile";
import { Card } from "@/components/Card";
import { Section, SectionHeading } from "@/components/Section";
import { Tag } from "@/components/Tag";

export function Research() {
  return (
    <Section id="research">
      <SectionHeading
        id="research"
        index="04"
        eyebrow="Research"
        title="Speech and language technology for Ethiopian languages."
        intro="Most language tools don't support Amharic and Tigrinya, let alone their regional dialects. My current research work addresses that."
      />
      <ul className="grid gap-6 md:grid-cols-2 md:gap-8">
        {research.map((item) => (
          <Card as="li" key={item.title} interactive className="flex flex-col p-6 md:p-8" data-reveal>
            <div className="flex flex-wrap items-center gap-3">
              <Tag tone="accent">{item.status}</Tag>
              <span className="font-mono text-step--1 text-slate">
                {item.org} · {item.year}
              </span>
            </div>
            <h3 className="mt-5 text-step-2 font-semibold text-ink">{item.title}</h3>
            <p className="mt-3 text-slate">{item.description}</p>
          </Card>
        ))}
      </ul>
    </Section>
  );
}
