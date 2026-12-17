import { markBars } from "@/lib/tokens";

/** Brand mark: a speech waveform on the brand gradient. Colors follow the theme tokens. */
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
      {markBars.map((b) => (
        <rect key={b.x} x={b.x - 1.5} y={16 - b.h / 2} width="3" height={b.h} rx="1.5" className="fill-on-accent" />
      ))}
    </svg>
  );
}
