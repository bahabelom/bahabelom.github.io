import { mark } from "@/lib/tokens";

/** Brand mark: a "b" emitting sound waves, on the brand gradient. Colors follow the theme tokens. */
export function LogoMark({ size = 32 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="logo-grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" style={{ stopColor: "var(--c-accent)" }} />
          <stop offset="55%" style={{ stopColor: "var(--c-accent-2)" }} />
          <stop offset="100%" style={{ stopColor: "var(--c-accent-3)" }} />
        </linearGradient>
      </defs>
      <rect width="32" height="32" rx="8" fill="url(#logo-grad)" />
      <g fill="none" strokeLinecap="round" className="stroke-on-accent">
        <path d={mark.stem} strokeWidth={mark.stroke} />
        <circle cx={mark.bowl.cx} cy={mark.bowl.cy} r={mark.bowl.r} strokeWidth={mark.stroke} />
        {mark.waves.map((w) => (
          <path key={w.d} d={w.d} strokeWidth={mark.waveStroke} opacity={w.opacity} />
        ))}
      </g>
    </svg>
  );
}
