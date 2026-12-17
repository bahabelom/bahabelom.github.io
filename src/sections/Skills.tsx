import { skills } from "@/content/profile";
import { Section, SectionHeading } from "@/components/Section";
import { TagList } from "@/components/Tag";

export function Skills() {
  return (
    <Section id="skills">
      <SectionHeading id="skills" index="05" eyebrow="Skills" title="The tools I use in production." />
      <div className="grid gap-x-12 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((group) => (
          <div key={group.group} data-reveal>
            <h3 className="mb-4 border-b border-border pb-3 text-step-0 font-semibold text-ink">{group.group}</h3>
            <TagList items={group.items} label={`${group.group} skills`} />
          </div>
        ))}
      </div>
    </Section>
  );
}
