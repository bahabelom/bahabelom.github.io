# bahabelom.github.io

Personal portfolio of **Bahabelom Gebremedhn Hailu**, software engineer working on speech and language technology for Ethiopian languages.

Next.js 16 (App Router) · TypeScript · Tailwind CSS 4 · static export, served by GitHub Pages.
Design tokens and rules: [DESIGN.md](DESIGN.md).

## Run locally

Requires Node.js 20.9+.

```bash
npm install
npm run dev        # http://localhost:3000 with hot reload
```

Preview the production build exactly as GitHub Pages serves it:

```bash
npm run build      # writes the static site to out/
npm start          # http://localhost:4173
```

## Editing content

All text lives in [`src/content/profile.ts`](src/content/profile.ts). The homepage and the printable resume (`/resume`) both read from it.

| Task | Command |
| --- | --- |
| Regenerate `public/resume.pdf` after content changes | `npm run build && npm run resume:pdf && npm run build` |
| Replace the profile photo | Overwrite `assets/profile-source.jpeg`, then `npm run images` |
| Regenerate favicons from the brand mark | `npm run icons` |
| Regenerate the social share image | `npm run og` |
| Lint + typecheck + build | `npm run check` |

`resume:pdf` uses your local Chrome or Edge (set `CHROME_PATH` if it isn't found).

## Deploy (GitHub Pages)

`.github/workflows/deploy.yml` lints, typechecks, builds and publishes `out/` on every push to `master`.

One-time setup: **Repository → Settings → Pages → Build and deployment → Source: GitHub Actions.**

To serve from another domain (for example the Vercel URL or a custom domain), set `NEXT_PUBLIC_SITE_URL` in the workflow so canonical URLs, the sitemap and social tags point to the right place. The same `out/` folder also deploys to Vercel or Netlify without changes.

## Project structure

```
src/
  app/          layout, page, resume page, metadata routes (sitemap, robots, manifest), icons
  components/   design-system components (Button, Card, Tag, Section, Navbar, ...)
  sections/     homepage sections (Hero, About, Experience, Work, Research, Skills, Education, Contact)
  content/      profile.ts: all copy
  lib/          site config, token hex mirror
scripts/        image, icon, OG image and resume PDF generators; local static server
assets/         source images (not served)
```
