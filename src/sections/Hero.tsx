import { hero, person } from "@/content/profile";
import { site } from "@/lib/site";
import { Button } from "@/components/Button";
import { Container } from "@/components/Section";
import { StatusBadge } from "@/components/Tag";
import { ArrowRight, Download, MapPin } from "@/components/Icons";

export function Hero() {
  return (
    <section aria-labelledby="hero-heading" className="relative overflow-hidden">
      {/* Faint engineering grid, fading out from the top-right. Decorative only. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 [background-image:linear-gradient(var(--c-border)_1px,transparent_1px),linear-gradient(90deg,var(--c-border)_1px,transparent_1px)] [background-size:48px_48px] [mask-image:radial-gradient(ellipse_70%_60%_at_80%_0%,black,transparent_75%)]"
      />
      <Container className="relative grid gap-14 *:min-w-0 pt-16 pb-20 md:pt-24 md:pb-28 lg:grid-cols-[1fr_22rem] lg:items-end lg:gap-16">
        <div>
          <StatusBadge>{person.current.label}</StatusBadge>

          <h1 id="hero-heading" className="mt-8 text-step-4 font-semibold text-ink md:text-step-5">
            {person.name}
          </h1>
          <p className="mt-4 font-display text-step-1 font-medium text-accent-ink md:text-step-2">{person.headline}</p>
          <p className="mt-6 max-w-prose text-step-1 text-slate">{hero.valueLine}</p>

          <p className="mt-6 inline-flex items-center gap-2 text-step--1 text-slate">
            <MapPin width={16} height={16} />
            {person.location} · {person.workMode}
          </p>

          <div className="mt-10 flex flex-wrap gap-3">
            <Button href="#work">
              View work
              <ArrowRight width={16} height={16} />
            </Button>
            <Button href={site.resumePath} variant="secondary" download>
              <Download width={16} height={16} />
              Download resume
            </Button>
            <Button href="#contact" variant="ghost">
              Contact
            </Button>
          </div>
        </div>

        <dl
          className="grid grid-cols-2 overflow-hidden rounded-card border border-border bg-surface shadow-card"
          aria-label="At a glance"
        >
          {hero.facts.map((fact, i) => (
            <div
              key={fact.label}
              className={`flex flex-col-reverse justify-end gap-1 p-5 ${i % 2 === 0 ? "border-r border-border" : ""} ${
                i < 2 ? "border-b border-border" : ""
              }`}
            >
              <dt className="text-step--1 text-slate">{fact.label}</dt>
              <dd className="font-display text-step-3 font-semibold text-ink">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
