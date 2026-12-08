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

- Replace `contact@example.com` in `src/data/tools.js` (`SITE.contactEmail`)
  and in `src/data/pages.js` (the Contact page copy). Both are marked with
  `TODO before launch`.
- Set the real site URL by building with `SITE_URL=https://... npm run build`,
  otherwise canonical links and the sitemap use the placeholder
  `https://USERNAME.github.io/everydaytools`.
- Decide whether to add advertising. If AdSense is added, update the privacy
  policy first and add the publisher line to `public/ads.txt`.

## Checks that were run

- `npm test`: unit tests for the seven calculations, validation helpers and
  the age edge cases (leap days, end of month, future dates).
- `npm run build`: production build of all 14 pages.
- `node scripts/verify-browser.mjs`: opens the built site in headless Chrome,
  fills each calculator, checks the results, checks the validation message,
  checks reset, follows every internal link and saves screenshots. It needs a
  preview server running at `http://127.0.0.1:4173/everydaytools/`.
