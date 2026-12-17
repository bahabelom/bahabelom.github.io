// Generates the favicon set from the brand mark (same geometry as src/lib/tokens.ts).
// Output: src/app/icon.svg, src/app/favicon.ico, src/app/apple-icon.png, public/icon-192.png, public/icon-512.png
import sharp from "sharp";
import { writeFile } from "node:fs/promises";

// Mirrors the dark theme in src/lib/tokens.ts: brand gradient tile, night-colored bars.
const night = "#070b14";
const stops = ["#2dd4bf", "#38bdf8", "#818cf8"];
const bars = [
  { x: 5.5, h: 8 },
  { x: 10.5, h: 14 },
  { x: 15.5, h: 20 },
  { x: 20.5, h: 12 },
  { x: 25.5, h: 6 },
];

const svg = (radius = 8) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${stops[0]}"/><stop offset=".55" stop-color="${stops[1]}"/><stop offset="1" stop-color="${stops[2]}"/></linearGradient></defs><rect width="32" height="32" rx="${radius}" fill="url(#g)"/>${bars
    .map((b) => `<rect x="${b.x - 1.5}" y="${16 - b.h / 2}" width="3" height="${b.h}" rx="1.5" fill="${night}"/>`)
    .join("")}</svg>`;

await writeFile("src/app/icon.svg", svg());
const png = (size, radius) => sharp(Buffer.from(svg(radius)), { density: 72 * (size / 32) * 2 }).resize(size, size).png().toBuffer();

await writeFile("src/app/apple-icon.png", await png(180, 0)); // iOS applies its own mask
await writeFile("public/icon-192.png", await png(192, 8));
await writeFile("public/icon-512.png", await png(512, 0)); // maskable: full-bleed

// favicon.ico containing a single 32×32 PNG (valid ICO since Vista).
const p32 = await png(32, 8);
const header = Buffer.alloc(22);
header.writeUInt16LE(0, 0); // reserved
header.writeUInt16LE(1, 2); // type: icon
header.writeUInt16LE(1, 4); // count
header.writeUInt8(32, 6); // width
header.writeUInt8(32, 7); // height
header.writeUInt8(0, 8); // palette
header.writeUInt8(0, 9); // reserved
header.writeUInt16LE(1, 10); // planes
header.writeUInt16LE(32, 12); // bpp
header.writeUInt32LE(p32.length, 14); // size
header.writeUInt32LE(22, 18); // offset
await writeFile("src/app/favicon.ico", Buffer.concat([header, p32]));
console.log("✓ icons generated");
