import { projects } from "@/content/profile";
import { ProjectCard } from "@/components/ProjectCard";
import { Section, SectionHeading } from "@/components/Section";

export function Work() {
  return (
    <Section id="work">
      <SectionHeading
        id="work"
        index="03"
        eyebrow="Selected work"
        title="Systems people rely on every day."
        intro="Four projects across AI, enterprise SaaS and public services. Each card covers the problem, my role and the result."
      />
      <div className="grid gap-6 md:grid-cols-2 md:gap-8">
        {projects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </Section>
  );
}
