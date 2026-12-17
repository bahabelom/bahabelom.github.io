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
        title="Five years of shipping production software."
        intro="From public-service systems in Mekelle to enterprise SaaS and, now, speech and language AI."
      />
      <ol className="relative">
        {experience.map((role, i) => (
          <TimelineItem key={role.company} role={role} current={i === 0} />
        ))}
      </ol>
    </Section>
  );
}
