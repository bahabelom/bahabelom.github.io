import { experience } from "@/content/profile";
import { Section, SectionHeading } from "@/components/Section";
import { TimelineItem } from "@/components/TimelineItem";

export function Experience() {
  return (
    <Section id="experience">
      <SectionHeading
        id="experience"
        index="02"
        eyebrow="Experience"
        title="Five years of shipping, from junior developer to team lead."
        intro="I started as a junior web developer in Mekelle and now lead development teams on enterprise and AI products."
      />
      <ol className="relative">
        {experience.map((role, i) => (
          <TimelineItem key={role.company} role={role} current={i === 0} />
        ))}
      </ol>
    </Section>
  );
}
