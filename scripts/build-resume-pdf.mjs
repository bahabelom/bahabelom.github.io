// Prints the /resume page to public/resume.pdf with headless Chrome or Edge.
// Usage: npm run build && npm run resume:pdf && npm run build   (second build copies the PDF into out/)
import { spawn } from "node:child_process";
import { existsSync, mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { startServer } from "./serve.mjs";

const candidates = [
  process.env.CHROME_PATH,
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
  "/usr/bin/chromium-browser",
].filter(Boolean);
const browser = candidates.find((p) => existsSync(p));
if (!browser) throw new Error("No Chrome/Edge found. Set CHROME_PATH.");
if (!existsSync("out/resume/index.html")) throw new Error("Run `npm run build` first.");

const port = 4174;
const server = await startServer(port);
const output = resolve("public/resume.pdf");
const profile = mkdtempSync(join(tmpdir(), "resume-pdf-"));
try {
  await run(browser, [
    `--user-data-dir=${profile}`,
    "--no-first-run",
    "--headless=new",
    "--disable-gpu",
    "--no-pdf-header-footer",
    "--run-all-compositor-stages-before-draw",
    "--virtual-time-budget=5000",
    `--print-to-pdf=${output}`,
    `http://localhost:${port}/resume/`,
  ]);
  console.log(`✓ ${output}`);
} finally {
  server.close();
  rmSync(profile, { recursive: true, force: true });
}

// Async on purpose: the in-process server must keep answering while the browser prints.
function run(cmd, args) {
  return new Promise((ok, fail) => {
    const child = spawn(cmd, args, { stdio: "ignore" });
    const timer = setTimeout(() => (child.kill(), fail(new Error("Browser timed out"))), 60_000);
    child.on("exit", (code) => (clearTimeout(timer), code === 0 ? ok() : fail(new Error(`Browser exited with ${code}`))));
  });
}
