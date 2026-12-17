import type { Project } from "@/content/profile";

/**
 * Abstract illustrations for each project: no stock photos.
 * Colors come from theme tokens (CSS variables), including the brand gradient,
 * so every visual follows light/dark mode automatically.
 */
export function ProjectVisual({ kind }: { kind: Project["visual"] }) {
  const g = `grad-${kind}`;
  const glow = `glow-${kind}`;
  return (
    <svg viewBox="0 0 400 200" className="h-auto w-full" role="presentation" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={g} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" style={{ stopColor: "var(--c-accent)" }} />
          <stop offset="55%" style={{ stopColor: "var(--c-accent-2)" }} />
          <stop offset="100%" style={{ stopColor: "var(--c-accent-3)" }} />
        </linearGradient>
        <radialGradient id={glow} cx="50%" cy="45%" r="60%">
          <stop offset="0%" style={{ stopColor: "var(--c-accent-2)", stopOpacity: 0.22 }} />
          <stop offset="100%" style={{ stopColor: "var(--c-accent-2)", stopOpacity: 0 }} />
        </radialGradient>
      </defs>
      <rect width="400" height="200" className="fill-subtle" />
      <Pattern />
      <rect width="400" height="200" fill={`url(#${glow})`} />
      {kind === "waveform" && <Waveform g={g} />}
      {kind === "services" && <Services g={g} />}
      {kind === "workflow" && <Workflow g={g} />}
      {kind === "campaign" && <Campaign g={g} />}
    </svg>
  );
}

function Pattern() {
  const dots = [];
  for (let x = 10; x < 400; x += 20) {
    for (let y = 10; y < 200; y += 20) dots.push(<circle key={`${x}-${y}`} cx={x} cy={y} r="1" className="fill-border-strong" opacity="0.5" />);
  }
  return <g>{dots}</g>;
}

const BARS = [8, 14, 22, 30, 18, 40, 56, 38, 62, 48, 30, 44, 70, 52, 34, 58, 42, 26, 36, 50, 64, 40, 28, 18, 30, 22, 12, 8];

function Waveform({ g }: { g: string }) {
  return (
    <g>
      {BARS.map((h, i) => (
        <rect key={i} x={60 + i * 10} y={78 - h / 2} width="5" height={h} rx="2.5" fill={i > 3 && i < 24 ? `url(#${g})` : undefined} className={i > 3 && i < 24 ? "" : "fill-border-strong"} />
      ))}
      <rect x="60" y="22" width="52" height="18" rx="9" className="fill-surface stroke-border" />
      <circle cx="72" cy="31" r="3.5" className="fill-warm" />
      <rect x="80" y="28.5" width="24" height="5" rx="2.5" className="fill-slate" opacity="0.6" />
      <rect x="60" y="134" width="280" height="44" rx="8" className="fill-surface stroke-border" />
      <rect x="74" y="146" width="180" height="7" rx="3.5" className="fill-ink" opacity="0.85" />
      <rect x="74" y="160" width="120" height="7" rx="3.5" className="fill-slate" opacity="0.5" />
      <rect x="198" y="160" width="50" height="7" rx="3.5" fill={`url(#${g})`} />
    </g>
  );
}

function Services({ g }: { g: string }) {
  const nodes: [number, number][] = [
    [70, 46], [130, 30], [200, 24], [270, 30], [330, 46],
    [56, 100], [344, 100],
    [70, 154], [130, 170], [270, 170], [330, 154],
  ];
  return (
    <g>
      {nodes.map(([x, y], i) => (
        <line key={`l${i}`} x1="200" y1="100" x2={x} y2={y} stroke={`url(#${g})`} strokeWidth="1.25" opacity="0.7" />
      ))}
      {nodes.map(([x, y], i) => (
        <g key={`n${i}`}>
          <rect x={x - 14} y={y - 10} width="28" height="20" rx="5" className="fill-surface stroke-border-strong" />
          <rect x={x - 7} y={y - 1.5} width="14" height="3" rx="1.5" fill={i % 3 === 0 ? `url(#${g})` : undefined} className={i % 3 === 0 ? "" : "fill-slate"} opacity={i % 3 === 0 ? 1 : 0.6} />
        </g>
      ))}
      <rect x="164" y="76" width="72" height="48" rx="12" fill={`url(#${g})`} />
      <rect x="180" y="94" width="40" height="4" rx="2" className="fill-on-accent" />
      <rect x="180" y="103" width="26" height="4" rx="2" className="fill-on-accent" opacity="0.6" />
    </g>
  );
}

function Workflow({ g }: { g: string }) {
  const steps = [40, 128, 216, 304];
  const widths = [0.9, 0.7, 0.8, 0.6];
  return (
    <g>
      {steps.map((x, i) => (
        <g key={i}>
          <rect x={x} y="60" width="56" height="72" rx="6" className="fill-surface stroke-border-strong" />
          <rect x={x + 10} y="74" width={36 * (widths[i] ?? 1)} height="5" rx="2.5" className="fill-ink" opacity="0.8" />
          <rect x={x + 10} y="86" width="30" height="4" rx="2" className="fill-slate" opacity="0.45" />
          <rect x={x + 10} y="96" width="34" height="4" rx="2" className="fill-slate" opacity="0.45" />
          <rect x={x + 10} y="106" width="22" height="4" rx="2" className="fill-slate" opacity="0.45" />
          {i < steps.length - 1 && (
            <path d={`M${x + 62} 96h20m-6-5 6 5-6 5`} stroke={`url(#${g})`} fill="none" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
          )}
        </g>
      ))}
      <circle cx="352" cy="60" r="14" fill={`url(#${g})`} />
      <path d="m345 60 5 5 9-10" className="stroke-on-accent" fill="none" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="40" y="152" width="320" height="6" rx="3" fill={`url(#${g})`} />
    </g>
  );
}

function Campaign({ g }: { g: string }) {
  const bars = [30, 42, 38, 56, 64, 72, 88, 104];
  return (
    <g>
      <rect x="40" y="28" width="320" height="36" rx="8" className="fill-surface stroke-border" />
      <rect x="54" y="40" width="90" height="5" rx="2.5" className="fill-ink" opacity="0.8" />
      <rect x="54" y="50" width="220" height="5" rx="2.5" className="fill-border-strong" />
      <rect x="54" y="50" width="160" height="5" rx="2.5" fill={`url(#${g})`} />
      <rect x="300" y="40" width="46" height="14" rx="7" className="fill-accent-soft" />
      {bars.map((h, i) => (
        <rect key={i} x={56 + i * 26} y={176 - h} width="16" height={h} rx="3" fill={`url(#${g})`} opacity={0.35 + i * 0.09} />
      ))}
      {[0, 1, 2, 3].map((i) => (
        <circle key={i} cx={300 + (i % 2) * 28} cy={100 + Math.floor(i / 2) * 34} r="12" className="fill-surface stroke-border-strong" />
      ))}
      {[0, 1, 2, 3].map((i) => (
        <circle key={`d${i}`} cx={300 + (i % 2) * 28} cy={96 + Math.floor(i / 2) * 34} r="4" className="fill-slate" opacity="0.5" />
      ))}
    </g>
  );
}
