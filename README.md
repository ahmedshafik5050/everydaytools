# EverydayTools

Seven free browser calculators: percentage, age, discount, salary, tip, word
count and loan. Plain HTML, CSS and vanilla JavaScript built with Vite. No
backend, no database, no accounts, no paid services.

Every route is a real HTML file, so each tool has its own crawlable URL and
the site works on any static host.

## Requirements

- Node.js 22 or newer
- npm

## Commands

```bash
npm install          # install dev dependencies (Vite, Vitest, puppeteer-core)
npm run generate     # write the HTML pages into the project root
npm test             # run the unit tests (Vitest, node environment)
npm run build        # generate the pages and build dist/
npm run preview      # serve dist/ locally
npm run dev          # generate the pages and start the Vite dev server
npm run check:content # content checks: FAQ counts, title lengths, no duplicated copy
npm run verify:browser # drive the built site in headless Chrome (needs a preview server)
```

`npm run build` runs the generator first, so the HTML in the repository root is
always regenerated from `templates/page.html` and the copy in `src/data/`.

## How the pages are produced

`scripts/generate-pages.mjs` reads the tool and page copy from `src/data/`,
renders each route through `src/pages/*.js` and writes one HTML file per route:

```
/                     index.html
/tools/<slug>/        tools/<slug>/index.html
/about/               about/index.html
/contact/             contact/index.html
/privacy-policy/      privacy-policy/index.html
/terms-of-use/        terms-of-use/index.html
/disclaimer/          disclaimer/index.html
404.html              404.html
```

It also regenerates `public/sitemap.xml`, `public/robots.txt` and
`public/ads.txt`. `ads.txt` stays empty on purpose: the site shows no ads and
has no AdSense publisher ID.

Each tool page loads `src/main.js` (theme, navigation, search) plus one small
module from `src/ui/` that wires the form to the calculation in
`src/tools/`. The calculations themselves are pure functions with no DOM
access, which is what the unit tests exercise.

## Deployment on GitHub Pages (free)

1. Create a public repository named `everydaytools` under your own GitHub
   account and push this project to it (see the commands below).
2. In the repository, open **Settings → Pages** and set **Build and
   deployment → Source** to **GitHub Actions**.
3. Push to `main`. `.github/workflows/deploy.yml` runs the tests, builds
   `dist/` and deploys it.
4. The site appears at `https://USERNAME.github.io/everydaytools/`.

```bash
git init
git branch -M main
git add .
git commit -m "EverydayTools initial release"
git remote add origin https://github.com/USERNAME/everydaytools.git
git push -u origin main
```

### Base path

`vite.config.js` reads the `BASE` environment variable and defaults to
`/everydaytools/`, which matches a project site. For a user site
(`USERNAME.github.io`) or a custom domain, build with `BASE=/`:

```bash
BASE=/ npm run build
```

The page generator uses the same variable, so links, canonical URLs and the
sitemap stay consistent with the build.

## Before launch

- The published contact mailbox is `everydaytools.team@gmail.com`, set in
  `src/data/tools.js` (`SITE.contactEmail`) and in the Contact page copy in
  `src/data/pages.js`. If it changes, update both places.
- The site URL defaults to `https://ahmedshafik5050.github.io/everydaytools`,
  which matches the deploy workflow. Build with `SITE_URL=https://... npm run
  build` if the site ever moves to a custom domain; canonical links, Open Graph
  tags and the sitemap all follow that value.
- Decide whether to add advertising. If AdSense is added, update the privacy
  policy first and add the publisher line to `public/ads.txt`.

## Checks

- `npm test`: unit tests for the seven calculations, validation helpers and
  the age edge cases (leap days, end of month, future dates).
- `npm run check:content`: reads the copy in `src/data/tools/` and checks that
  every tool page has a formula glossary, at least two worked examples, four to
  six FAQs, a title and description of a sensible length, and no sentence or
  phrase repeated across pages.
- `npm run verify:browser`: opens the built site in headless Chrome at 390, 768
  and 1440 CSS pixels, checks every route for one h1, heading order, canonical
  URL, valid JSON-LD, horizontal overflow and console or network errors, runs
  every calculator with normal, empty and invalid input, follows every internal
  link and checks sitemap.xml, robots.txt and ads.txt. It needs a preview
  server: `npm run build`, then `npm run preview` in another shell, then
  `npm run verify:browser`.

## Content on a tool page

Each tool page carries, in order: the calculator, an explanation of what the
calculation does, step by step instructions, the formula with a glossary of its
variables, three worked examples, six questions and answers specific to that
tool, and links to the tools that answer a neighbouring question. The copy for
each page lives in its own module under `src/data/tools/` so one page can be
read and edited without touching the other six.
