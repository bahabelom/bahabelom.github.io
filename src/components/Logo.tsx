import { markBars } from "@/lib/tokens";

/** Brand mark: a speech waveform in a rounded square. Colors follow the theme tokens. */
export function LogoMark({ size = 32 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true" focusable="false">
      <rect width="32" height="32" rx="8" className="fill-ink" />
      {markBars.map((b) => (
        <rect key={b.x} x={b.x - 1.5} y={16 - b.h / 2} width="3" height={b.h} rx="1.5" className="fill-accent dark:fill-paper" />
      ))}
    </svg>
  );
}
