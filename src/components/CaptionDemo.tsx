/**
 * Hero showcase: a stylized live-captioning window (an illustration of the kind of
 * product Bahabelom builds, not a recording). Waveform animation stops under
 * prefers-reduced-motion.
 */
const BARS = [10, 18, 28, 40, 30, 52, 70, 48, 78, 60, 38, 56, 86, 64, 42, 72, 54, 34, 46, 62, 80, 50, 36, 24, 38, 28, 16, 10];

const LINES = [
  { lang: "am", label: "AM", text: "ሰላም፣ እንኳን ደህና መጡ።" },
  { lang: "ti", label: "TI", text: "ሰላም፣ እንቋዕ ብደሓን መጻእኩም።" },
  { lang: "en", label: "EN", text: "Hello, and welcome." },
];

export function CaptionDemo() {
  return (
    <figure
      className="card-glow relative overflow-hidden rounded-card border border-border bg-surface shadow-glow"
      aria-label="Illustration of live radio captioning in Amharic, Tigrinya and English"
    >
      {/* Window chrome */}
      <div className="flex items-center gap-3 border-b border-border px-4 py-3">
        <span className="flex gap-1.5" aria-hidden="true">
          <span className="size-2.5 rounded-full bg-border-strong" />
          <span className="size-2.5 rounded-full bg-border-strong" />
          <span className="size-2.5 rounded-full bg-border-strong" />
        </span>
        <span className="font-mono text-step--1 text-slate">live-captioning</span>
        <span className="ml-auto inline-flex items-center gap-1.5 rounded-full bg-subtle px-2.5 py-0.5 font-mono text-step--1 text-ink">
          <span className="size-1.5 rounded-full bg-warm" aria-hidden="true" />
          LIVE
        </span>
      </div>

      {/* Waveform */}
      <div className="flex h-28 items-center justify-center gap-1 px-6" aria-hidden="true">
        {BARS.map((h, i) => (
          <span
            key={i}
            className="wave-bar bg-gradient-brand w-1.5 rounded-full"
            style={{ height: `${h}%`, animationDelay: `${(i % 7) * -0.2}s` }}
          />
        ))}
      </div>

      {/* Captions */}
      <figcaption className="space-y-2 border-t border-border p-4">
        {LINES.map((line, i) => (
          <p key={line.lang} className="flex items-baseline gap-3">
            <span className="w-7 shrink-0 font-mono text-step--1 text-accent-ink">{line.label}</span>
            <span lang={line.lang} className={i === 2 ? "text-slate" : "text-step-1 text-ink"}>
              {line.text}
              {i === 2 ? <span className="caret ml-0.5 inline-block h-4 w-px translate-y-0.5 bg-accent" aria-hidden="true" /> : null}
            </span>
          </p>
        ))}
      </figcaption>
    </figure>
  );
}
