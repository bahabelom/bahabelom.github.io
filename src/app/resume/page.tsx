import type { Metadata } from "next";
import type { ReactNode } from "react";
import {
  education,
  experience,
  leadership,
  person,
  research,
  resumeExtras,
  skills,
  spokenLanguages,
  training,
} from "@/content/profile";

export const metadata: Metadata = {
  title: "Resume",
  description: `Resume of ${person.name}.`,
  robots: { index: false, follow: true },
  alternates: { canonical: "/resume/" },
};

/**
 * Print-optimized resume. `npm run resume:pdf` prints this page to public/resume.pdf,
 * so the PDF always matches the website content.
 */
export default function ResumePage() {
  const strip = (url: string) => url.replace(/^https?:\/\//, "");
  return (
    <main className="theme-light min-h-dvh bg-subtle py-10 print:min-h-0 print:bg-surface print:py-0">
      <article className="mx-auto max-w-a4 bg-surface px-14 py-14 text-print-base text-ink shadow-card print:max-w-none print:p-0 print:shadow-none">
        <header className="border-b border-border pb-4">
          <h1 className="text-print-name font-semibold">{person.name}</h1>
          <p className="mt-1 font-display text-print-lg font-medium text-accent-ink">
            {person.role} | {person.focus}
          </p>
          <p className="mt-2 text-slate">
            {person.location} · {person.phone} ·{" "}
            <a href={`mailto:${person.email}`} className="text-ink">
              {person.email}
            </a>
          </p>
          <p className="text-slate">
            {[person.links.portfolio, person.links.github, person.links.linkedin].map((l, i) => (
              <span key={l}>
                {i > 0 ? " · " : ""}
                <a href={l} className="text-ink">
                  {strip(l)}
                </a>
              </span>
            ))}
          </p>
        </header>

        <Block title="Summary">
          <p className="text-slate">{resumeExtras.summary}</p>
        </Block>

        <Block title="Experience">
          <div className="space-y-3.5">
            {experience.map((r) => (
              <Entry
                key={r.company}
                title={r.company}
                right={r.period}
                sub={r.title}
                subRight={r.location}
              >
                {r.titleNote ? <p className="text-slate">{r.titleNote}</p> : null}
                {r.summary ? <p className="mt-1 text-slate italic">{r.summary}</p> : null}
                <Bullets items={r.highlights} />
                <p className="mt-1 text-slate">
                  <span className="font-medium text-ink">Technologies:</span> {r.tags.join(", ")}
                </p>
              </Entry>
            ))}
            <Entry
              title={resumeExtras.internship.company}
              right={resumeExtras.internship.period}
              sub={resumeExtras.internship.title}
              subRight={resumeExtras.internship.location}
            >
              <Bullets items={[resumeExtras.internship.highlight]} />
            </Entry>
          </div>
        </Block>

        <Block title="Research">
          <div className="space-y-2.5">
            {research.map((r) => (
              <Entry key={r.title} title={r.title} right={r.year} sub={`${r.status} · ${r.org}`}>
                <p className="mt-0.5 text-slate">{r.description}</p>
              </Entry>
            ))}
          </div>
        </Block>

        <Block title="Education">
          <Entry
            title={education.school}
            right={education.period}
            sub={`${education.degree} | CGPA ${education.cgpa}, ${education.distinction}`}
            subRight={education.location}
          >
            <Bullets
              items={[
                `Relevant coursework: ${education.coursework.join(", ")}.`,
                `Final-year projects: ${education.finalProjects}`,
              ]}
            />
          </Entry>
        </Block>

        <Block title="Technical skills">
          <dl className="grid grid-cols-[7rem_1fr] gap-x-3 gap-y-1">
            {skills.map((s) => (
              <div key={s.group} className="contents">
                <dt className="font-semibold">{s.group}</dt>
                <dd className="text-slate">{s.items.join(", ")}</dd>
              </div>
            ))}
            <dt className="font-semibold">Spoken</dt>
            <dd className="text-slate">{spokenLanguages.map((l) => `${l.name} (${l.level.toLowerCase()})`).join(", ")}</dd>
          </dl>
        </Block>

        <Block title="Leadership and community">
          <Bullets
            items={[
              ...leadership.map((l) => `${l.role}, ${l.org}${l.period ? ` (${l.period})` : ""}.`),
              ...resumeExtras.community,
            ]}
          />
        </Block>

        <Block title="Training and certificates">
          <Bullets items={[...training.map((t) => `${t.name}, ${t.issuer}.`), ...resumeExtras.extraTraining]} />
        </Block>
      </article>
    </main>
  );
}

function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-4 break-inside-auto">
      <h2 className="mb-2 border-b border-border pb-1 font-mono text-print-sm font-medium tracking-wider text-accent-ink uppercase">
        {title}
      </h2>
      {children}
    </section>
  );
}

function Entry({
  title,
  right,
  sub,
  subRight,
  children,
}: {
  title: string;
  right?: string;
  sub?: string;
  subRight?: string;
  children?: ReactNode;
}) {
  return (
    <div className="break-inside-avoid">
      <div className="flex items-baseline justify-between gap-4">
        <h3 className="font-sans text-print-md font-semibold tracking-normal">{title}</h3>
        {right ? <span className="shrink-0 font-mono text-print-sm text-slate">{right}</span> : null}
      </div>
      {sub || subRight ? (
        <div className="flex items-baseline justify-between gap-4">
          <p className="font-medium">{sub}</p>
          {subRight ? <span className="shrink-0 text-slate">{subRight}</span> : null}
        </div>
      ) : null}
      {children}
    </div>
  );
}

function Bullets({ items }: { items: readonly string[] }) {
  return (
    <ul className="mt-1 space-y-0.5">
      {items.map((i) => (
        <li key={i} className="relative pl-3 text-slate">
          <span aria-hidden="true" className="absolute top-[0.6em] left-0 size-1 rounded-full bg-accent" />
          {i}
        </li>
      ))}
    </ul>
  );
}
