import { hero, person } from "@/content/profile";
import { site } from "@/lib/site";
import { Button } from "@/components/Button";
import { CaptionDemo } from "@/components/CaptionDemo";
import { Container } from "@/components/Section";
import { StatusBadge } from "@/components/Tag";
import { ArrowRight, Download, MapPin } from "@/components/Icons";

export function Hero() {
  return (
    <section aria-labelledby="hero-heading" className="relative overflow-hidden">
      {/* Decorative: two soft color blooms + a fading engineering grid. */}
      <div aria-hidden="true" className="hero-glow pointer-events-none absolute inset-0" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 [background-image:linear-gradient(var(--c-border)_1px,transparent_1px),linear-gradient(90deg,var(--c-border)_1px,transparent_1px)] [background-size:56px_56px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,black,transparent_80%)] opacity-60"
      />

      <Container className="relative pt-16 pb-16 md:pt-24 md:pb-20">
        <div className="grid gap-14 *:min-w-0 lg:grid-cols-[1.15fr_1fr] lg:items-center lg:gap-16">
          <div>
            <StatusBadge>{person.current.label}</StatusBadge>

            <h1 id="hero-heading" className="mt-8 text-step-4 font-semibold text-ink md:text-step-5 xl:text-step-6">
              {person.name}
            </h1>
            <p className="mt-5 font-display text-step-2 font-medium md:text-step-3">
              <span className="text-gradient">{person.headline}</span>
            </p>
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

          <CaptionDemo />
        </div>

        <dl className="mt-16 grid grid-cols-2 gap-px overflow-hidden rounded-card border border-border bg-border md:mt-20 lg:grid-cols-4">
          {hero.facts.map((fact) => (
            <div key={fact.label} className="flex flex-col-reverse justify-end gap-1 bg-paper/90 p-5 md:p-6">
              <dt className="text-step--1 text-slate">{fact.label}</dt>
              <dd className="font-display text-step-2 font-semibold md:text-step-3">
                <span className="text-gradient">{fact.value}</span>
              </dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
