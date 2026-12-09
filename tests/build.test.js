/**
 * Build checks: run the page generator into a throwaway directory with the
 * three configurations the site must support (GitHub Pages project site, a
 * custom domain at the root, and a base path without its trailing slash) and
 * assert that BASE, SITE_URL and the canonical URLs agree everywhere.
 *
 * Nothing here writes into the repository: the generator writes only under
 * OUT_DIR, and this test never runs vite build, so dist/ is untouched.
 */
import { describe, it, expect } from 'vitest';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

import { TOOLS } from '../src/data/tools.js';

const root = join(import.meta.dirname, '..');
const INFO_PAGES = ['about', 'contact', 'privacy-policy', 'terms-of-use', 'disclaimer'];

const routes = [
  { file: 'index.html', path: '/' },
  ...TOOLS.map((tool) => ({ file: `tools/${tool.slug}/index.html`, path: `/tools/${tool.slug}/` })),
  ...INFO_PAGES.map((page) => ({ file: `${page}/index.html`, path: `/${page}/` })),
];

function generate({ base = null, siteUrl = null }) {
  const outDir = mkdtempSync(join(tmpdir(), 'everydaytools-build-'));
  const env = { ...process.env, OUT_DIR: outDir };
  // Always start from the defaults, whatever the shell happens to export.
  delete env.BASE;
  delete env.SITE_URL;
  if (base !== null) env.BASE = base;
  if (siteUrl !== null) env.SITE_URL = siteUrl;
  execFileSync(process.execPath, ['scripts/generate-pages.mjs'], { cwd: root, env });
  return outDir;
}

const CONFIGS = [
  { base: '/everydaytools/', siteUrl: 'https://ahmedshafik5050.github.io/everydaytools' },
  { base: '/', siteUrl: 'https://everydaytools.example' },
  { base: '/everydaytools', siteUrl: 'https://ahmedshafik5050.github.io/everydaytools/' },
];

for (const config of CONFIGS) {
  describe(`generated site with BASE=${config.base} SITE_URL=${config.siteUrl}`, () => {
    const outDir = generate(config);
    const base = config.base.endsWith('/') ? config.base : `${config.base}/`;
    const siteUrl = config.siteUrl.replace(/\/+$/, '');

    for (const route of routes) {
      it(`${route.path} has canonical, og:url and base-prefixed links`, () => {
        const html = readFileSync(join(outDir, route.file), 'utf8');
        const canonical = `${siteUrl}${route.path}`;

        expect(html).toContain(`<link rel="canonical" href="${canonical}">`);
        expect(html).toContain(`<meta property="og:url" content="${canonical}">`);
        expect(html).toContain(
          `<meta property="og:image" content="${siteUrl}/images/everydaytools-og-image-1200x630.png">`,
        );
        expect(html).not.toContain('{{');

        if (route.file.startsWith('tools/')) {
          const uiScript = html.match(/src="\/src\/(ui\/[a-z0-9-]+\.js)"/);
          expect(uiScript).not.toBe(null);
          expect(existsSync(join(root, 'src', uiScript[1]))).toBe(true);
        }

        const links = [...html.matchAll(/href="([^"]+)"/g)].map((match) => match[1]);
        const internal = links.filter(
          (href) => href.startsWith('/') && !href.startsWith('/src/') && href !== '/favicon.svg',
        );
        expect(internal.length).toBeGreaterThan(3);
        for (const href of internal) expect(href.startsWith(base)).toBe(true);
      });
    }

    it('404 is noindex and has no canonical', () => {
      const html = readFileSync(join(outDir, '404.html'), 'utf8');
      expect(html).toContain('<meta name="robots" content="noindex, follow">');
      expect(html).not.toContain('rel="canonical"');
    });

    it('sitemap and robots follow SITE_URL', () => {
      const sitemap = readFileSync(join(outDir, 'public/sitemap.xml'), 'utf8');
      const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
      expect(locs).toEqual(routes.map((route) => `${siteUrl}${route.path}`));
      expect(readFileSync(join(outDir, 'public/robots.txt'), 'utf8')).toContain(`Sitemap: ${siteUrl}/sitemap.xml`);
      expect(existsSync(join(outDir, 'public/ads.txt'))).toBe(true);
    });
  });
}

describe('committed pages match the generator', () => {
  it('regenerating with the defaults reproduces the HTML in the repository', () => {
    const outDir = generate({});
    for (const route of [...routes, { file: '404.html' }]) {
      expect(readFileSync(join(outDir, route.file), 'utf8')).toBe(readFileSync(join(root, route.file), 'utf8'));
    }
  });
});
