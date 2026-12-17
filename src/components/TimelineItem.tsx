import type { Role } from "@/content/profile";
import { TagList } from "./Tag";

export function TimelineItem({ role, current = false }: { role: Role; current?: boolean }) {
  return (
    <li className="relative grid gap-4 pb-14 pl-8 last:pb-0 md:grid-cols-[13rem_1fr] md:gap-10 md:pl-0" data-reveal>
      {/* Rail + node (mobile: left edge; desktop: between date and content) */}
      <span
        aria-hidden="true"
        className={`absolute top-2 bottom-0 left-[5px] w-px md:left-[calc(13rem+1.25rem-0.5px)] ${
          current ? "bg-linear-to-b from-accent via-accent-2 to-border" : "bg-border"
        }`}
      />
      <span
        aria-hidden="true"
        className={`absolute top-1.5 left-0 size-[11px] rounded-full border-2 md:left-[calc(13rem+1.25rem-5.5px)] ${
          current ? "border-accent bg-accent ring-4 ring-accent-soft" : "border-border-strong bg-paper"
        }`}
      />

      <div className="md:pt-0.5">
        <p className="font-mono text-step--1 text-slate">{role.period}</p>
        <p className="mt-1 text-step--1 text-slate">{role.location}</p>
      </div>

      <div className="md:pl-10">
        <h3 className="text-step-2 font-semibold text-ink">{role.company}</h3>
        <p className="mt-1 font-medium text-ink">{role.title}</p>
        {role.titleNote ? <p className="mt-1 text-step--1 text-slate">{role.titleNote}</p> : null}
        {role.summary ? <p className="mt-3 max-w-prose text-slate">{role.summary}</p> : null}
        <ul className="mt-5 max-w-prose space-y-3">
          {role.highlights.map((h) => (
            <li key={h} className="relative pl-5 text-slate">
              <span aria-hidden="true" className="absolute top-[0.7em] left-0 h-px w-2.5 bg-accent" />
              {h}
            </li>
          ))}
        </ul>
        <div className="mt-6">
          <TagList items={role.tags} label={`Technologies at ${role.company}`} />
        </div>
      </div>
    </li>
  );
}
