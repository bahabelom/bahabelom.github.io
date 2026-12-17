import type { ReactNode } from "react";

type TagProps = {
  children: ReactNode;
  tone?: "neutral" | "accent";
};

/** Monospace chip for technologies and labels. */
export function Tag({ children, tone = "neutral" }: TagProps) {
  const tones = {
    neutral: "border-border bg-subtle text-slate",
    accent: "border-transparent bg-accent-soft text-accent-ink",
  };
  return (
    <span
      className={`inline-flex items-center rounded-full border px-3 py-1 font-mono text-step--1 leading-none ${tones[tone]}`}
    >
      {children}
    </span>
  );
}

export function TagList({ items, label }: { items: readonly string[]; label: string }) {
  return (
    <ul className="flex flex-wrap gap-2" aria-label={label}>
      {items.map((item) => (
        <li key={item}>
          <Tag>{item}</Tag>
        </li>
      ))}
    </ul>
  );
}

/** Small status badge with a warm dot: the one place the warm highlight is used. */
export function StatusBadge({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-border bg-surface py-1 pr-3 pl-2 text-step--1 text-slate shadow-card">
      <span className="inline-flex size-2 rounded-full bg-warm" aria-hidden="true" />
      {children}
    </span>
  );
}
