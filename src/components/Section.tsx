import type { ReactNode } from "react";

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-content px-5 sm:px-8 ${className}`}>{children}</div>;
}

type SectionProps = {
  id: string;
  children: ReactNode;
  className?: string;
  labelledBy?: string;
};

/** Consistent vertical rhythm for every page section: 80px mobile, 112px desktop. */
export function Section({ id, children, className = "", labelledBy }: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy ?? `${id}-heading`}
      className={`border-t border-border py-20 md:py-28 ${className}`}
    >
      <Container>{children}</Container>
    </section>
  );
}

type SectionHeadingProps = {
  id: string;
  index: string;
  eyebrow: string;
  title: string;
  intro?: string;
};

export function SectionHeading({ id, index, eyebrow, title, intro }: SectionHeadingProps) {
  return (
    <header className="mb-12 max-w-prose md:mb-16" data-reveal>
      <p className="mb-4 font-mono text-step--1 tracking-wide text-accent-ink uppercase">
        <span className="text-slate">{index} /</span> {eyebrow}
      </p>
      <h2 id={`${id}-heading`} className="text-step-3 font-semibold text-ink">
        {title}
      </h2>
      {intro ? <p className="mt-4 text-step-1 text-slate">{intro}</p> : null}
    </header>
  );
}
