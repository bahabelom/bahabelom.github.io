// Minimal static server for the exported site in /out (mirrors GitHub Pages behaviour).
// Usage: npm run build && npm start   →  http://localhost:4173
import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { extname, join, normalize } from "node:path";
import { gzipSync } from "node:zlib";

const root = join(process.cwd(), "out");
const port = Number(process.env.PORT ?? 4173);
const types = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript",
  ".css": "text/css",
  ".json": "application/json",
  ".webmanifest": "application/manifest+json",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".ico": "image/x-icon",
  ".webp": "image/webp",
  ".avif": "image/avif",
  ".woff2": "font/woff2",
  ".pdf": "application/pdf",
  ".txt": "text/plain; charset=utf-8",
  ".xml": "application/xml",
};

async function resolve(urlPath) {
  const safe = normalize(decodeURIComponent(urlPath.split("?")[0])).replace(/^(\.\.[/\\])+/, "");
  let file = join(root, safe);
  if (!file.startsWith(root)) return null;
  try {
    if ((await stat(file)).isDirectory()) file = join(file, "index.html");
    await stat(file);
    return file;
  } catch {
    return null;
  }
}

export function startServer(p = port) {
  const server = createServer(async (req, res) => {
    const file = (await resolve(req.url ?? "/")) ?? join(root, "404.html");
    const status = file.endsWith("404.html") && !req.url?.startsWith("/404") ? 404 : 200;
    const type = types[extname(file)] ?? "application/octet-stream";
    let body = await readFile(file);
    // Compress text like GitHub Pages does, so local Lighthouse numbers match production.
    const gzip = /text|javascript|json|xml|svg/.test(type) && /gzip/.test(req.headers["accept-encoding"] ?? "");
    if (gzip) body = gzipSync(body);
    res.writeHead(status, {
      "Content-Type": type,
      ...(gzip ? { "Content-Encoding": "gzip", Vary: "Accept-Encoding" } : {}),
      "Cache-Control": /[\\/]_next[\\/]static[\\/]/.test(file) ? "public, max-age=31536000, immutable" : "no-cache",
    });
    res.end(body);
  });
  return new Promise((ok) => server.listen(p, () => ok(server)));
}

if (import.meta.url === `file:///${process.argv[1]?.replace(/\\/g, "/")}` || process.argv[1]?.endsWith("serve.mjs")) {
  await startServer();
  console.log(`Serving out/ at http://localhost:${port}`);
}
