import { about, person, spokenLanguages } from "@/content/profile";
import { Card } from "@/components/Card";
import { Section, SectionHeading } from "@/components/Section";

export function About() {
  return (
    <Section id="about">
      <SectionHeading id="about" index="01" eyebrow="About" title="Software that works for people, in their own language." />
      <div className="grid gap-12 *:min-w-0 lg:grid-cols-[1fr_20rem] lg:gap-16">
        <div className="max-w-prose space-y-5 text-step-1 text-slate" data-reveal>
          {about.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>

        <Card as="div" className="h-fit p-6" data-reveal>
          <div className="flex items-center gap-4">
            {/* TODO: replace assets/profile-source.jpeg with a recent, well-lit headshot (≥ 800px), then run `npm run images`. */}
            <picture>
              <source type="image/avif" srcSet="/images/profile-160.avif 1x, /images/profile-320.avif 2x" />
              <source type="image/webp" srcSet="/images/profile-160.webp 1x, /images/profile-320.webp 2x" />
              <img
                src="/images/profile-160.webp"
                alt={`Portrait of ${person.name}`}
                width={80}
                height={80}
                loading="lazy"
                decoding="async"
                className="size-20 rounded-full border border-border object-cover"
              />
            </picture>
            <div>
              <p className="font-display text-step-1 font-semibold text-ink">{person.shortName}</p>
              <p className="text-step--1 text-slate">{person.location}</p>
            </div>
          </div>

          <dl className="mt-6 space-y-4 border-t border-border pt-6 text-step--1">
            <div>
              <dt className="font-semibold tracking-wide text-ink uppercase">Focus</dt>
              <dd className="mt-1 text-slate">{person.focus}</dd>
            </div>
            <div>
              <dt className="font-semibold tracking-wide text-ink uppercase">Languages</dt>
              <dd className="mt-1 text-slate">
                {spokenLanguages.map((l, i) => (
                  <span key={l.name}>
                    {l.name} <span className="text-slate">({l.level.toLowerCase()})</span>
                    {i < spokenLanguages.length - 1 ? ", " : ""}
                  </span>
                ))}
              </dd>
            </div>
            <div>
              <dt className="font-semibold tracking-wide text-ink uppercase">Works</dt>
              <dd className="mt-1 text-slate">Remote, with teams across time zones</dd>
            </div>
          </dl>
        </Card>
      </div>
    </Section>
  );
}
