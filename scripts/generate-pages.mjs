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
import {
  ABOUT,
  ABOUT_WITH_ANALYTICS,
  CONTACT,
  DISCLAIMER,
  HOME,
  NOT_FOUND,
  PRIVACY,
  PRIVACY_WITHOUT_ANALYTICS,
  TERMS,
} from '../src/data/pages.js';
import { BASE, canonical } from '../src/data/site-paths.js';
import { renderHeader } from '../src/components/header.js';
import { renderFooter } from '../src/components/footer.js';
import { renderHomePage } from '../src/pages/home.js';
import { renderToolPage } from '../src/pages/tool-page.js';
import { renderStaticPage } from '../src/pages/static-page.js';
import { renderNotFoundPage } from '../src/pages/not-found.js';
import { deriveSitemapDates } from './sitemap-dates.mjs';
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

// Cloudflare Web Analytics: the token identifies the site, not a person, and is
// public. It is read at build time so the committed HTML stays byte-identical to
// a token-free generation (the build test compares the two), and so that nothing
// is emitted on any page until a token is supplied.
const analyticsToken = process.env.CF_BEACON_TOKEN || '';

// The beacon attribute holds JSON produced by JSON.stringify, placed inside a
// single-quoted attribute. Two separate steps keep that safe, and neither of them
// is a rule about the token's format:
//
//   1. JSON.stringify escapes the double quote, the backslash and every control
//      character, so the token cannot end the JSON string or add a second key.
//   2. The attribute encoding below escapes the ampersand, the apostrophe, the
//      double quote and the angle brackets, so the value cannot end the attribute
//      and cannot be read as markup.
//
// Only one character can actually end a single-quoted attribute: the apostrophe.
// The others are encoded because a bare ampersand can start a character reference
// and change the value a parser hands back, and because a value carrying no markup
// characters cannot be read as markup even by a parser that mishandles quoting.
// Encoding is not validation: every string can be encoded, so no token is refused
// for what it contains.
const ATTRIBUTE_ENTITIES = { amp: '&', '#39': "'", quot: '"', lt: '<', gt: '>' };
const ATTRIBUTE_ENTITY = /&(amp|#39|quot|lt|gt);/g;

function encodeAttributeValue(value) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/'/g, '&#39;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function decodeAttributeValue(value) {
  return value.replace(ATTRIBUTE_ENTITY, (match, name) => ATTRIBUTE_ENTITIES[name]);
}

// Returns the finished attribute text for the beacon, or null when the value
// cannot be embedded without being changed or without changing the page. The check
// is made on the finished text rather than on the token, so it catches a broken
// encoder as well as a value that cannot be written out unchanged.
function beaconAttribute() {
  const json = JSON.stringify({ token: analyticsToken });
  const encoded = encodeAttributeValue(json);
  const writtenUnchanged = Buffer.from(encoded, 'utf8').toString('utf8') === encoded;
  const noRawSyntax = !/['"<>&]/.test(encoded.replace(ATTRIBUTE_ENTITY, ''));
  const decodesBack = decodeAttributeValue(encoded) === json;
  return writtenUnchanged && noRawSyntax && decodesBack ? encoded : null;
}

// Runs before any page is written, so a value that cannot be embedded stops the
// build with no files touched.
const beaconData = analyticsToken ? beaconAttribute() : '';

if (analyticsToken && beaconData === null) {
  throw new Error(
    'CF_BEACON_TOKEN could not be embedded in a page attribute without changing the value or the ' +
      'page structure, so nothing was generated. The value is deliberately not printed here. Copy ' +
      'it again from the Cloudflare dashboard, or leave it unset to build without the beacon.',
  );
}

// A value pasted with a leading or trailing whitespace character is embedded exactly
// as given, so the beacon would send a different value than the dashboard holds and
// the site would record nothing. The check below tests both ends against the regular
// expression \s. In JavaScript that matches 25 code points: the ASCII space, tab,
// line feed, vertical tab, form feed and carriage return; a non-breaking space;
// U+1680; U+2000 to U+200A; U+2028 and U+2029; U+202F; U+205F; U+3000; and U+FEFF,
// the byte order mark. It is not every code point Unicode counts as whitespace:
// U+0085 (next line) is whitespace in Unicode and does not match \s, so a value
// ending in that character would pass the check unchanged. The 25 that do match are
// the ones a paste picks up in practice. A match is worth a warning, but it is not a
// reason to refuse the value or to change it, and the value itself is never printed.
if (analyticsToken && /^\s|\s$/.test(analyticsToken)) {
  console.warn(
    'Warning: CF_BEACON_TOKEN starts or ends with a whitespace character, such as a space, a tab, a ' +
      'line break or a non-breaking space. The value was embedded exactly as given, so the beacon sends ' +
      'those characters too and the site may record nothing. The build continues. Check the value ' +
      'for a stray character picked up when copying it.',
  );
}

// The two pages that describe the site are chosen from the same value that decides
// whether the beacon is added, so a build never claims something it does not do.
const aboutPage = analyticsToken ? ABOUT_WITH_ANALYTICS : ABOUT;
const privacyPage = analyticsToken ? PRIVACY : PRIVACY_WITHOUT_ANALYTICS;

function analyticsTag() {
  if (!analyticsToken) return '';
  return `\n    <script defer src="https://static.cloudflareinsights.com/beacon.min.js" data-cf-beacon='${beaconData}'></script>`;
}

function page({ route, head, body, scripts }) {
  const currentPath = route;
  return template
    .replace('{{HEAD}}', head)
    .replace('{{HEADER}}', renderHeader({ currentPath }))
    .replace('{{BODY}}', body)
    .replace('{{FOOTER}}', renderFooter())
    .replace('{{SCRIPTS}}', scripts + analyticsTag());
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

for (const infoPage of [aboutPage, CONTACT, privacyPage, TERMS, DISCLAIMER]) {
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

const siteRoot = SITE.url.replace(/\/+$/, '');
const routes = [
  { path: '/', file: 'index.html', priority: '1.0', changefreq: 'weekly' },
  ...TOOLS.map((tool) => ({
    path: `/tools/${tool.slug}/`,
    file: `tools/${tool.slug}/index.html`,
    priority: '0.8',
    changefreq: 'monthly',
  })),
  ...[aboutPage, CONTACT, privacyPage, TERMS, DISCLAIMER].map((infoPage) => ({
    path: `/${infoPage.path}/`,
    file: `${infoPage.path}/index.html`,
    priority: infoPage === CONTACT ? '0.6' : '0.4',
    changefreq: 'yearly',
  })),
];
// The sitemap dates each page from its own content, never from the shared chrome
// and never from the generated HTML (see scripts/sitemap-dates.mjs). This runs
// before the first write, so a checkout that cannot support a date stops the
// build with the repository untouched. A page with no date of its own gets none
// and the sitemap leaves lastmod off that entry rather than inventing one.
const { dates } = await deriveSitemapDates(routes.map((route) => route.path));
for (const route of routes) route.lastmod = dates.get(route.path) ?? null;

for (const entry of pages) {
  const target = join(outRoot, entry.file);
  await mkdir(dirname(target), { recursive: true });
  await writeFile(target, entry.html, 'utf8');
}


const sitemapEntry = (route) => {
  const lines = [`    <loc>${siteRoot}${route.path}</loc>`];
  if (route.lastmod) lines.push(`    <lastmod>${route.lastmod}</lastmod>`);
  lines.push(`    <changefreq>${route.changefreq}</changefreq>`, `    <priority>${route.priority}</priority>`);
  return `  <url>\n${lines.join('\n')}\n  </url>`;
};

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes.map(sitemapEntry).join('\n')}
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
