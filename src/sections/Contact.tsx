import { person } from "@/content/profile";
import { site } from "@/lib/site";
import { Button } from "@/components/Button";
import { Card } from "@/components/Card";
import { Section } from "@/components/Section";
import { ArrowUpRight, Download, GitHub, LinkedIn, Mail } from "@/components/Icons";

const channels = [
  { label: "Email", value: person.email, href: `mailto:${person.email}`, Icon: Mail },
  { label: "GitHub", value: "github.com/bahabelom", href: person.links.github, Icon: GitHub },
  { label: "LinkedIn", value: "linkedin.com/in/bahabelom", href: person.links.linkedin, Icon: LinkedIn },
];

export function Contact() {
  return (
    <Section id="contact">
      <div className="relative overflow-hidden rounded-card border border-border bg-surface px-6 py-12 shadow-glow md:px-14 md:py-16">
        <div aria-hidden="true" className="hero-glow pointer-events-none absolute inset-0" />
        <div className="relative grid gap-12 *:min-w-0 lg:grid-cols-[1fr_30rem] lg:items-center lg:gap-16">
          <div data-reveal>
            <p className="mb-4 font-mono text-step--1 tracking-wide text-accent-ink uppercase">
              <span className="text-slate">06 /</span> Contact
            </p>
            <h2 id="contact-heading" className="text-step-4 font-semibold text-ink">
              Let&apos;s build technology that <span className="text-gradient">speaks every language.</span>
            </h2>
            <p className="mt-6 max-w-prose text-step-1 text-slate">
              {/* TODO: adjust to what you're open to right now (roles, collaborations, freelance). */}
              Whether it&apos;s an engineering role, a research collaboration in speech and language technology, or a
              product for African markets, I&apos;d like to hear about it. Email is the fastest way to reach me.
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <Button href={`mailto:${person.email}`}>
                <Mail width={16} height={16} />
                Email me
              </Button>
              <Button href={site.resumePath} variant="secondary" download>
                <Download width={16} height={16} />
                Download resume
              </Button>
            </div>
          </div>

          <Card as="div" className="bg-paper/60 p-2" data-reveal>
            <ul className="divide-y divide-border">
              {channels.map(({ label, value, href, Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    className="group flex items-center gap-4 rounded-card p-4 transition-colors hover:bg-subtle"
                  >
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-subtle text-ink group-hover:bg-surface">
                      <Icon />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-step--1 text-slate">{label}</span>
                      <span className="block text-step--1 font-medium break-words text-ink sm:text-step-0">{value}</span>
                    </span>
                    <ArrowUpRight className="text-slate transition-colors group-hover:text-accent-ink" />
                  </a>
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </div>
    </Section>
  );
}
