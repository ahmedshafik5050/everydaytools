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
import { execFileSync, spawnSync } from 'node:child_process';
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

function generate({ base = null, siteUrl = null, token = null } = {}) {
  const outDir = mkdtempSync(join(tmpdir(), 'everydaytools-build-'));
  const env = { ...process.env, OUT_DIR: outDir };
  // Always start from the defaults, whatever the shell happens to export.
  delete env.BASE;
  delete env.SITE_URL;
  delete env.CF_BEACON_TOKEN;
  if (base !== null) env.BASE = base;
  if (siteUrl !== null) env.SITE_URL = siteUrl;
  if (token !== null) env.CF_BEACON_TOKEN = token;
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

/**
 * The site is built in two states, and two pages describe the site: the about page
 * and the privacy policy. Each build has to describe itself, so a build with no
 * token never claims analytics is in use and a build with a token never claims it is
 * absent.
 */
describe('the pages describe the analytics state the build is in', () => {
  const BEACON = 'https://static.cloudflareinsights.com/beacon.min.js';
  const allFiles = [...routes.map((route) => route.file), '404.html'];

  it('without a token: no beacon anywhere and no claim that analytics is in use', () => {
    const outDir = generate();
    for (const file of allFiles) expect(readFileSync(join(outDir, file), 'utf8')).not.toContain(BEACON);

    const privacy = readFileSync(join(outDir, 'privacy-policy/index.html'), 'utf8');
    expect(privacy).not.toContain('Cloudflare Web Analytics');
    expect(privacy).toContain('The site runs no analytics service.');
    expect(privacy).toContain('There are no advertising cookies, no analytics scripts');

    const about = readFileSync(join(outDir, 'about/index.html'), 'utf8');
    expect(about).toContain('There is no analytics script');
  });

  it('with a token: the beacon is on every page and the policy describes it', () => {
    const outDir = generate({ token: 'abc.def-123_XYZ.9' });
    for (const file of allFiles) {
      expect(readFileSync(join(outDir, file), 'utf8')).toContain(`data-cf-beacon='{&quot;token&quot;:&quot;abc.def-123_XYZ.9&quot;}'`);
    }

    const privacy = readFileSync(join(outDir, 'privacy-policy/index.html'), 'utf8');
    expect(privacy).toContain('Cloudflare Web Analytics');
    expect(privacy).toContain('as described in its privacy notice');
    expect(privacy).not.toContain('The site runs no analytics service.');
    expect(privacy).not.toContain('There are no advertising cookies, no analytics scripts');

    const about = readFileSync(join(outDir, 'about/index.html'), 'utf8');
    expect(about).not.toContain('There is no analytics script');
    expect(about).not.toContain('It does not track you.');
    expect(about).toContain('The only third party script is the analytics service');
  });

  it('names browser local storage in both states, and the committed page matches the token-free build', () => {
    const phrase = "your browser's local storage";
    const withoutToken = readFileSync(join(generate(), 'privacy-policy/index.html'), 'utf8');
    const withToken = readFileSync(
      join(generate({ token: 'abc.def-123_XYZ.9' }), 'privacy-policy/index.html'),
      'utf8',
    );
    const committed = readFileSync(join(root, 'privacy-policy/index.html'), 'utf8');

    expect(withoutToken).toContain(phrase);
    expect(withToken).toContain(phrase);
    expect(committed).toContain(phrase);
    expect(withoutToken).toBe(committed);
  });

  it('warns about a pasted leading or trailing space without printing or trimming it', () => {
    const outDir = mkdtempSync(join(tmpdir(), 'everydaytools-build-'));
    const token = 'abc.def-123_XYZ.9 ';
    const env = { ...process.env, OUT_DIR: outDir, CF_BEACON_TOKEN: token };
    const result = spawnSync(process.execPath, ['scripts/generate-pages.mjs'], { cwd: root, env, encoding: 'utf8' });

    expect(result.status).toBe(0);
    expect(result.stderr).toContain('starts or ends with a whitespace character');
    expect(result.stderr).not.toContain('abc.def-123_XYZ.9');
    // The value is embedded as given, trailing space included, and never trimmed.
    expect(readFileSync(join(outDir, 'index.html'), 'utf8')).toContain(
      'data-cf-beacon=\'{&quot;token&quot;:&quot;abc.def-123_XYZ.9 &quot;}\'',
    );

    // The warning covers every kind of whitespace, not only a plain space: a
    // non-breaking space at the end is caught and described by the same message.
    const nbspOut = mkdtempSync(join(tmpdir(), 'everydaytools-build-'));
    const nbsp = spawnSync(process.execPath, ['scripts/generate-pages.mjs'], {
      cwd: root,
      env: { ...process.env, OUT_DIR: nbspOut, CF_BEACON_TOKEN: 'abc.def-123_XYZ.9\u00a0' },
      encoding: 'utf8',
    });
    expect(nbsp.status).toBe(0);
    expect(nbsp.stderr).toContain('starts or ends with a whitespace character');
    expect(nbsp.stderr).toContain('non-breaking space');
    expect(nbsp.stderr).not.toContain('abc.def-123_XYZ.9');
  });
});
