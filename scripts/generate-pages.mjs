#!/usr/bin/env node
/**
 * Generates one real HTML file per route from templates/page.html.
 * Static pages mean every tool has its own crawlable URL, while the
 * calculator itself is wired up by a small module script per tool page.
 */
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

import { SITE, TOOLS } from '../src/data/tools.js';
import { ABOUT, CONTACT, DISCLAIMER, HOME, NOT_FOUND, PRIVACY, TERMS } from '../src/data/pages.js';
import { BASE, canonical } from '../src/data/site-paths.js';
import { renderHeader } from '../src/components/header.js';
import { renderFooter } from '../src/components/footer.js';
import { renderHomePage } from '../src/pages/home.js';
import { renderToolPage } from '../src/pages/tool-page.js';
import { renderStaticPage } from '../src/pages/static-page.js';
import { renderNotFoundPage } from '../src/pages/not-found.js';
import {
  breadcrumbSchema,
  buildHead,
  faqSchema,
  organizationSchema,
  webApplicationSchema,
  websiteSchema,
} from '../src/utils/seo.js';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
// OUT_DIR lets tests render the site into a throwaway directory; unset means
// the repository root, which is what `npm run generate` and the build use.
const outRoot = process.env.OUT_DIR ? resolve(process.env.OUT_DIR) : root;
const template = await readFile(join(root, 'templates/page.html'), 'utf8');

function page({ route, head, body, scripts }) {
  const currentPath = route;
  return template
    .replace('{{HEAD}}', head)
    .replace('{{HEADER}}', renderHeader({ currentPath }))
    .replace('{{BODY}}', body)
    .replace('{{FOOTER}}', renderFooter())
    .replace('{{SCRIPTS}}', scripts);
}

function scriptTags(modules) {
  return modules
    .map((src) => `<script type="module" src="/src/${src}"></script>`)
    .join('\n    ');
}

const UI_MODULE = {
  percentage: 'percentage.js',
  age: 'age.js',
  discount: 'discount.js',
  salary: 'salary.js',
  tip: 'tip.js',
  wordCounter: 'word-counter.js',
  loan: 'loan.js',
};

const pages = [];

pages.push({
  file: 'index.html',
  html: page({
    route: '/',
    head: buildHead({
      title: HOME.title,
      description: HOME.metaDescription,
      canonicalUrl: canonical(SITE.url, '/'),
      jsonLd: [websiteSchema(SITE), organizationSchema(SITE), faqSchema(HOME.faq.items)],
    }),
    body: renderHomePage(),
    scripts: scriptTags(['main.js']),
  }),
});

for (const tool of TOOLS) {
  const route = `/tools/${tool.slug}/`;
  const pageUrl = canonical(SITE.url, `tools/${tool.slug}/`);
  pages.push({
    file: `tools/${tool.slug}/index.html`,
    html: page({
      route,
      head: buildHead({
        title: tool.title,
        description: tool.metaDescription,
        canonicalUrl: pageUrl,
        jsonLd: [
          webApplicationSchema({ site: SITE, tool, pageUrl }),
          faqSchema(tool.faqs),
          breadcrumbSchema({
            site: SITE,
            items: [
              { name: 'Home', url: canonical(SITE.url, '/') },
              { name: 'Tools', url: canonical(SITE.url, '/#tools') },
              { name: tool.name, url: pageUrl },
            ],
          }),
        ],
      }),
      body: renderToolPage(tool),
      scripts: scriptTags(['main.js', `ui/${UI_MODULE[tool.id]}`]),
    }),
  });
}

for (const infoPage of [ABOUT, CONTACT, PRIVACY, TERMS, DISCLAIMER]) {
  pages.push({
    file: `${infoPage.path}/index.html`,
    html: page({
      route: `/${infoPage.path}/`,
      head: buildHead({
        title: `${infoPage.title} | ${SITE.name}`,
        description: infoPage.metaDescription,
        canonicalUrl: canonical(SITE.url, `${infoPage.path}/`),
        jsonLd: [
          breadcrumbSchema({
            site: SITE,
            items: [
              { name: 'Home', url: canonical(SITE.url, '/') },
              { name: infoPage.title, url: canonical(SITE.url, `${infoPage.path}/`) },
            ],
          }),
        ],
      }),
      body: renderStaticPage(infoPage),
      scripts: scriptTags(['main.js']),
    }),
  });
}

pages.push({
  file: '404.html',
  html: page({
    route: '/404.html',
    head: buildHead({
      title: `Page not found | ${SITE.name}`,
      description: NOT_FOUND.metaDescription,
      // A missing page should never be indexed and has no canonical URL of its
      // own; GitHub Pages serves this file for any unknown path.
      robots: 'noindex, follow',
    }),
    body: renderNotFoundPage(),
    scripts: scriptTags(['main.js']),
  }),
});

for (const entry of pages) {
  const target = join(outRoot, entry.file);
  await mkdir(dirname(target), { recursive: true });
  await writeFile(target, entry.html, 'utf8');
}

const siteRoot = SITE.url.replace(/\/+$/, '');
const routes = [
  { path: '/', priority: '1.0', changefreq: 'weekly' },
  ...TOOLS.map((tool) => ({ path: `/tools/${tool.slug}/`, priority: '0.8', changefreq: 'monthly' })),
  ...[ABOUT, CONTACT, PRIVACY, TERMS, DISCLAIMER].map((infoPage) => ({
    path: `/${infoPage.path}/`,
    priority: infoPage === CONTACT ? '0.6' : '0.4',
    changefreq: 'yearly',
  })),
];

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes
  .map(
    (route) => `  <url>
    <loc>${siteRoot}${route.path}</loc>
    <changefreq>${route.changefreq}</changefreq>
    <priority>${route.priority}</priority>
  </url>`,
  )
  .join('\n')}
</urlset>
`;

const robots = `User-agent: *
Allow: /

Sitemap: ${siteRoot}/sitemap.xml
`;

const ads = `# ads.txt
# Intentionally empty: this site shows no advertising and has no AdSense
# publisher ID yet. Add the real line from Google only after an AdSense
# account exists.
`;

await mkdir(join(outRoot, 'public'), { recursive: true });
await writeFile(join(outRoot, 'public/sitemap.xml'), sitemap, 'utf8');
await writeFile(join(outRoot, 'public/robots.txt'), robots, 'utf8');
await writeFile(join(outRoot, 'public/ads.txt'), ads, 'utf8');

console.log(`Generated ${pages.length} pages with base ${BASE}`);
for (const entry of pages) console.log(`  ${entry.file}`);
