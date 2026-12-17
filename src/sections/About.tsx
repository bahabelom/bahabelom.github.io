import { about, education, person, spokenLanguages } from "@/content/profile";
import { Card } from "@/components/Card";
import { Section, SectionHeading } from "@/components/Section";

export function About() {
  return (
    <Section id="about">
      <SectionHeading id="about" index="01" eyebrow="About" title="Software that works for people, in their own language." />
      <div className="grid gap-12 *:min-w-0 lg:grid-cols-[1fr_22rem] lg:gap-16">
        <div className="max-w-prose space-y-5 text-step-1 text-slate" data-reveal>
          {about.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>

        <Card as="div" className="h-fit overflow-hidden" data-reveal>
          <div className="relative flex items-center gap-4 p-6">
            <div aria-hidden="true" className="hero-glow absolute inset-0 opacity-80" />
            {/* TODO: replace assets/profile-source.jpeg with a recent, well-lit headshot (≥ 800px), then run `npm run images`. */}
            <picture className="relative shrink-0 rounded-full bg-gradient-brand p-0.5">
              <source type="image/avif" srcSet="/images/profile-160.avif 1x, /images/profile-320.avif 2x" />
              <source type="image/webp" srcSet="/images/profile-160.webp 1x, /images/profile-320.webp 2x" />
              <img
                src="/images/profile-160.webp"
                alt={`Portrait of ${person.name}`}
                width={80}
                height={80}
                loading="lazy"
                decoding="async"
                className="size-20 rounded-full border-2 border-surface object-cover"
              />
            </picture>
            <div className="relative">
              <p className="font-display text-step-1 font-semibold text-ink">{person.shortName}</p>
              <p className="text-step--1 text-slate">{person.location}</p>
            </div>
          </div>

          <dl className="space-y-5 border-t border-border p-6 text-step--1">
            <div>
              <dt className="font-mono tracking-wide text-accent-ink uppercase">Focus</dt>
              <dd className="mt-1 text-step-0 text-ink">{person.focus}</dd>
            </div>
            <div>
              <dt className="font-mono tracking-wide text-accent-ink uppercase">Education</dt>
              <dd className="mt-1 text-step-0 text-ink">
                {education.degree}, {education.school}
              </dd>
              <dd className="mt-0.5 text-slate">
                CGPA {education.cgpa} · {education.distinction}
              </dd>
            </div>
            <div>
              <dt className="font-mono tracking-wide text-accent-ink uppercase">Languages</dt>
              <dd className="mt-1 text-step-0 text-ink">
                {spokenLanguages.map((l) => `${l.name} (${l.level.toLowerCase()})`).join(", ")}
              </dd>
            </div>
          </dl>
        </Card>
      </div>
    </Section>
  );
}
