import { skills } from "@/content/profile";
import { Card } from "@/components/Card";
import { Section, SectionHeading } from "@/components/Section";
import { TagList } from "@/components/Tag";

export function Skills() {
  return (
    <Section id="skills">
      <SectionHeading id="skills" index="05" eyebrow="Skills" title="The tools I use in production." />
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((group) => (
          <Card key={group.group} interactive className="p-6" data-reveal>
            <h3 className="mb-4 flex items-center gap-2 text-step-0 font-semibold text-ink">
              <span aria-hidden="true" className="size-2 rounded-full bg-gradient-brand" />
              {group.group}
            </h3>
            <TagList items={group.items} label={`${group.group} skills`} />
          </Card>
        ))}
      </div>
    </Section>
  );
}
