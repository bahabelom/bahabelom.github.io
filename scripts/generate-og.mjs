// Renders the Open Graph / Twitter card image to src/app/opengraph-image.png (1200×630).
// A static PNG (not a route) so static hosts serve it with the right content type.
// Run after changing the name or headline:  node scripts/generate-og.mjs
import { ImageResponse } from "next/og.js";
import { createElement as h } from "react";
import { writeFile } from "node:fs/promises";

// Mirrors src/lib/tokens.ts (light theme) and src/content/profile.ts.
const t = { ink: "#0b1220", slate: "#475569", paper: "#f8f7f4", accent: "#0ea5a4", accentInk: "#0b7a79" };
const bars = [
  { x: 5.5, h: 8 },
  { x: 10.5, h: 14 },
  { x: 15.5, h: 20 },
  { x: 20.5, h: 12 },
  { x: 25.5, h: 6 },
];

const mark = h(
  "svg",
  { width: 64, height: 64, viewBox: "0 0 32 32" },
  h("rect", { width: 32, height: 32, rx: 8, fill: t.ink }),
  ...bars.map((b) => h("rect", { key: b.x, x: b.x - 1.5, y: 16 - b.h / 2, width: 3, height: b.h, rx: 1.5, fill: t.accent })),
);

const tree = h(
  "div",
  {
    style: {
      width: "100%",
      height: "100%",
      display: "flex",
      flexDirection: "column",
      justifyContent: "space-between",
      padding: 80,
      background: t.paper,
      color: t.ink,
    },
  },
  h("div", { style: { display: "flex", alignItems: "center", gap: 20 } }, mark, h("div", { style: { fontSize: 28, color: t.slate } }, "Portfolio")),
  h(
    "div",
    { style: { display: "flex", flexDirection: "column" } },
    h("div", { style: { fontSize: 68, fontWeight: 700, letterSpacing: -2, lineHeight: 1.05 } }, "Bahabelom Gebremedhn Hailu"),
    h("div", { style: { fontSize: 36, marginTop: 20, color: t.accentInk } }, "Software Engineer · Speech & Language Technology"),
    h("div", { style: { fontSize: 28, marginTop: 28, color: t.slate } }, "ASR · TTS · Machine translation · Live captioning · Enterprise platforms"),
  ),
  h(
    "div",
    { style: { display: "flex", justifyContent: "space-between", fontSize: 24, color: t.slate } },
    h("span", null, "Addis Ababa, Ethiopia · Remote"),
    h("span", null, "Leading development at Lesan AI"),
  ),
);

const res = new ImageResponse(tree, { width: 1200, height: 630 });
await writeFile("src/app/opengraph-image.png", Buffer.from(await res.arrayBuffer()));
console.log("✓ src/app/opengraph-image.png");
