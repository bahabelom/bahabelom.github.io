import { education, leadership, training } from "@/content/profile";
import { Card } from "@/components/Card";
import { Section, SectionHeading } from "@/components/Section";
import { TagList } from "@/components/Tag";

export function Education() {
  return (
    <Section id="education">
      <SectionHeading id="education" index="06" eyebrow="Education" title="Education, leadership and training." />
      <div className="grid gap-8 *:min-w-0 lg:grid-cols-[1.4fr_1fr]">
        <Card as="article" className="p-6 md:p-8" data-reveal aria-labelledby="degree-title">
          <p className="font-mono text-step--1 text-slate">{education.period}</p>
          <h3 id="degree-title" className="mt-2 text-step-2 font-semibold text-ink">
            {education.degree}
          </h3>
          <p className="mt-1 text-slate">
            {education.school}, {education.location}
          </p>

          <dl className="mt-6 grid grid-cols-2 gap-4 border-y border-border py-6">
            <div>
              <dt className="text-step--1 text-slate">CGPA</dt>
              <dd className="mt-1 font-display text-step-3 font-semibold text-ink">{education.cgpa}</dd>
            </div>
            <div>
              <dt className="text-step--1 text-slate">Graduated with</dt>
              <dd className="mt-1 font-display text-step-1 font-semibold text-ink">{education.distinction}</dd>
            </div>
          </dl>

          <h4 className="mt-6 text-step--1 font-semibold tracking-wide text-ink uppercase">Relevant coursework</h4>
          <div className="mt-3">
            <TagList items={education.coursework} label="Relevant coursework" />
          </div>
          <h4 className="mt-6 text-step--1 font-semibold tracking-wide text-ink uppercase">Final-year projects</h4>
          <p className="mt-2 text-slate">{education.finalProjects}</p>
        </Card>

        <div className="grid gap-8" data-reveal>
          <div>
            <h3 className="border-b border-border pb-3 text-step-0 font-semibold text-ink">Leadership</h3>
            <ul className="divide-y divide-border">
              {leadership.map((l) => (
                <li key={l.role} className="py-4">
                  <p className="font-medium text-ink">{l.role}</p>
                  <p className="mt-1 text-step--1 text-slate">
                    {l.org}
                    {l.period ? ` · ${l.period}` : ""}
                  </p>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="border-b border-border pb-3 text-step-0 font-semibold text-ink">Training & certificates</h3>
            <ul className="divide-y divide-border">
              {training.map((t) => (
                <li key={t.name} className="py-4">
                  <p className="font-medium text-ink">{t.name}</p>
                  <p className="mt-1 text-step--1 text-slate">{t.issuer}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </Section>
  );
}
