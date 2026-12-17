// Renders the Open Graph / Twitter card image to src/app/opengraph-image.png (1200×630).
// A static PNG (not a route) so static hosts serve it with the right content type.
// Run after changing the name or headline:  node scripts/generate-og.mjs
import { ImageResponse } from "next/og.js";
import { createElement as h } from "react";
import { writeFile } from "node:fs/promises";

// Mirrors src/lib/tokens.ts (dark theme) and src/content/profile.ts.
const t = { ink: "#eef2f8", slate: "#9aa6ba", paper: "#070b14", night: "#070b14" };
const gradient = "linear-gradient(100deg, #2dd4bf 0%, #38bdf8 50%, #818cf8 100%)";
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
  h("defs", null, h("linearGradient", { id: "g", x1: 0, y1: 0, x2: 1, y2: 1 }, h("stop", { offset: "0", stopColor: "#2dd4bf" }), h("stop", { offset: "0.55", stopColor: "#38bdf8" }), h("stop", { offset: "1", stopColor: "#818cf8" }))),
  h("rect", { width: 32, height: 32, rx: 8, fill: "url(#g)" }),
  ...bars.map((b) => h("rect", { key: b.x, x: b.x - 1.5, y: 16 - b.h / 2, width: 3, height: b.h, rx: 1.5, fill: t.night })),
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
      background: `radial-gradient(700px 420px at 8% 0%, rgba(45,212,191,0.22), transparent 70%), radial-gradient(640px 400px at 100% 10%, rgba(129,140,248,0.24), transparent 70%), ${t.paper}`,
      color: t.ink,
    },
  },
  h("div", { style: { display: "flex", alignItems: "center", gap: 20 } }, mark, h("div", { style: { fontSize: 28, color: t.slate } }, "Portfolio")),
  h(
    "div",
    { style: { display: "flex", flexDirection: "column" } },
    h("div", { style: { fontSize: 68, fontWeight: 700, letterSpacing: -2, lineHeight: 1.05 } }, "Bahabelom Gebremedhn Hailu"),
    h("div", { style: { fontSize: 40, marginTop: 20, backgroundImage: gradient, backgroundClip: "text", color: "transparent" } }, "Software Engineer · Speech & Language Technology"),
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
