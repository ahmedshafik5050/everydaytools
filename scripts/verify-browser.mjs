#!/usr/bin/env node
/**
 * Drives the built site in headless Chrome and checks the things a visitor and
 * a crawler both see:
 *
 *  - every route at 390, 768 and 1440 CSS pixels: one h1, sensible heading
 *    order, correct canonical, valid JSON-LD, no horizontal scroll, no console
 *    or network errors
 *  - every calculator with normal, empty and invalid input
 *  - every internal link resolves and lands on a page with an h1
 *  - sitemap.xml, robots.txt and ads.txt agree with the routes on disk
 *
 * Prints a JSON report and exits non-zero if any check fails.
 */
import puppeteer from 'puppeteer-core';
import { mkdir, writeFile } from 'node:fs/promises';
import { SITE, TOOLS } from '../src/data/tools.js';

const ORIGIN = process.env.PREVIEW_ORIGIN || 'http://127.0.0.1:4173';
const BASE = process.env.PREVIEW_URL || `${ORIGIN}/everydaytools/`;
const SHOTS = process.env.SHOTS_DIR || '/downloads';
const CHROME = process.env.CHROME_PATH || '/usr/bin/google-chrome';
const VIEWPORTS = [
  { width: 390, height: 844, label: '390' },
  { width: 768, height: 1024, label: '768' },
  { width: 1440, height: 900, label: '1440' },
];

const SITE_ROOT = SITE.url.replace(/\/+$/, '');
const ROUTES = [
  { path: '', name: 'home' },
  ...TOOLS.map((tool) => ({ path: `tools/${tool.slug}/`, name: tool.slug })),
  { path: 'about/', name: 'about' },
  { path: 'contact/', name: 'contact' },
  { path: 'privacy-policy/', name: 'privacy' },
  { path: 'terms-of-use/', name: 'terms' },
  { path: 'disclaimer/', name: 'disclaimer' },
  { path: '404.html', name: 'not-found' },
];

const report = { checks: [], failures: [], calculators: [], links: [], screenshots: [] };

function check(name, ok, detail = '') {
  report.checks.push({ name, ok, detail });
  if (!ok) report.failures.push(`${name}${detail ? `: ${detail}` : ''}`);
}

const browser = await puppeteer.launch({
  executablePath: CHROME,
  headless: true,
  args: ['--no-sandbox', '--disable-dev-shm-usage', '--font-render-hinting=none'],
});

await mkdir(SHOTS, { recursive: true });

function watch(page, sink) {
  page.on('console', (message) => {
    if (message.type() === 'error') sink.push(`console: ${message.text()}`);
  });
  page.on('pageerror', (error) => sink.push(`pageerror: ${String(error)}`));
  page.on('requestfailed', (request) => sink.push(`requestfailed: ${request.url()} ${request.failure()?.errorText}`));
  page.on('response', (response) => {
    if (response.status() >= 400) sink.push(`http ${response.status()}: ${response.url()}`);
  });
}

async function newPage(viewport = VIEWPORTS[2]) {
  const page = await browser.newPage();
  await page.setViewport({ width: viewport.width, height: viewport.height });
  await page.setCacheEnabled(false);
  return page;
}

// ---------------------------------------------------------------------------
// 1. Page level checks at three widths
// ---------------------------------------------------------------------------
const internalLinks = new Set();

for (const route of ROUTES) {
  for (const viewport of VIEWPORTS) {
    const page = await newPage(viewport);
    const problems = [];
    watch(page, problems);
    const response = await page.goto(`${BASE}${route.path}`, { waitUntil: 'networkidle0' });
    const info = await page.evaluate(() => {
      const headings = Array.from(document.querySelectorAll('h1, h2, h3')).map((node) => ({
        level: Number(node.tagName.slice(1)),
        text: node.textContent.trim(),
      }));
      const jsonLd = Array.from(document.querySelectorAll('script[type="application/ld+json"]')).map((node) => {
        try {
          return { ok: true, data: JSON.parse(node.textContent) };
        } catch (error) {
          return { ok: false, error: String(error) };
        }
      });
      return {
        title: document.title,
        h1s: headings.filter((heading) => heading.level === 1).map((heading) => heading.text),
        headings,
        canonical: document.querySelector('link[rel="canonical"]')?.getAttribute('href') || null,
        robots: document.querySelector('meta[name="robots"]')?.getAttribute('content') || null,
        description: document.querySelector('meta[name="description"]')?.getAttribute('content') || '',
        ogImage: document.querySelector('meta[property="og:image"]')?.getAttribute('content') || '',
        scrollWidth: document.documentElement.scrollWidth,
        clientWidth: document.documentElement.clientWidth,
        bodyOverflow: getComputedStyle(document.body).overflowX,
        faqCount: document.querySelectorAll('.faq__item').length,
        links: Array.from(document.querySelectorAll('a[href]')).map((anchor) => anchor.getAttribute('href')),
        jsonLd,
        words: document.body.innerText.split(/\s+/).filter(Boolean).length,
      };
    });

    const label = `${route.name} @${viewport.label}px`;
    const status = response?.status();
    check(`${label} status 200`, status === 200 || status === 304, `got ${status}`);

    // Exactly one h1, and no skipped levels in the heading order.
    check(`${label} one h1`, info.h1s.length === 1, `found ${info.h1s.length}`);
    let previous = 1;
    let orderOk = true;
    for (const heading of info.headings) {
      if (heading.level > previous + 1) orderOk = false;
      previous = heading.level;
    }
    check(`${label} heading order`, orderOk);

    // Canonical: every real page points at its own URL, the 404 points nowhere.
    const expectedCanonical = route.path === '404.html' ? null : `${SITE_ROOT}/${route.path}`;
    check(`${label} canonical`, info.canonical === expectedCanonical, `${info.canonical} vs ${expectedCanonical}`);
    if (route.path === '404.html') {
      check(`${label} 404 is noindex`, (info.robots || '').includes('noindex'), info.robots || 'missing');
    }

    check(`${label} has a description`, info.description.length >= 60, `${info.description.length} chars`);
    check(`${label} absolute og:image`, info.ogImage.startsWith('https://'), info.ogImage);

    // No horizontal scrolling at any width.
    check(
      `${label} no horizontal scroll`,
      info.scrollWidth <= info.clientWidth + 1,
      `scrollWidth ${info.scrollWidth} vs clientWidth ${info.clientWidth}`,
    );

    check(`${label} no console or network errors`, problems.length === 0, problems.join(' | '));

    // Structured data parses and carries the expected types.
    const parsed = info.jsonLd.filter((entry) => entry.ok).map((entry) => entry.data);
    check(`${label} JSON-LD parses`, parsed.length === info.jsonLd.length, `${info.jsonLd.length} blocks`);
    if (route.name === 'home') {
      const types = parsed.map((entry) => entry['@type']);
      check(`${label} home has WebSite and Organization`, types.includes('WebSite') && types.includes('Organization'), types.join(','));
    } else if (route.path.startsWith('tools/')) {
      const types = parsed.map((entry) => entry['@type']);
      check(
        `${label} tool has WebApplication, FAQPage and BreadcrumbList`,
        types.includes('WebApplication') && types.includes('FAQPage') && types.includes('BreadcrumbList'),
        types.join(','),
      );
      const faq = parsed.find((entry) => entry['@type'] === 'FAQPage');
      check(
        `${label} FAQPage matches the visible FAQ`,
        faq && faq.mainEntity.length === info.faqCount,
        `${faq?.mainEntity?.length} schema vs ${info.faqCount} on the page`,
      );
      const app = parsed.find((entry) => entry['@type'] === 'WebApplication');
      check(
        `${label} WebApplication url matches canonical`,
        app && app.url === info.canonical,
        `${app?.url} vs ${info.canonical}`,
      );
    }

    info.links.forEach((link) => {
      if (link && link.startsWith('/everydaytools/') && !link.includes('#')) internalLinks.add(link);
    });

    if (viewport.label === '1440' || route.name === 'home') {
      const shot = `${SHOTS}/verify-${route.name}-${viewport.label}.png`;
      await page.screenshot({ path: shot, fullPage: false });
      report.screenshots.push(shot);
    }

    report.checks.push({ name: `${label} summary`, ok: true, detail: `${info.words} words, title "${info.title}"` });
    await page.close();
  }
}

// ---------------------------------------------------------------------------
// 2. Calculators: normal, empty and invalid input
// ---------------------------------------------------------------------------
async function fill(page, fields) {
  for (const [name, value] of Object.entries(fields)) {
    const selector = `[name="${name}"]`;
    const kind = await page.$eval(selector, (el) => `${el.tagName.toLowerCase()}:${el.type || ''}`);
    if (kind.startsWith('select')) {
      await page.select(selector, value);
    } else if (kind === 'input:date') {
      await page.$eval(
        selector,
        (el, next) => {
          el.value = next;
          el.dispatchEvent(new Event('input', { bubbles: true }));
          el.dispatchEvent(new Event('change', { bubbles: true }));
        },
        value,
      );
    } else if (kind.startsWith('textarea')) {
      await page.$eval(
        selector,
        (el, next) => {
          el.value = next;
          el.dispatchEvent(new Event('input', { bubbles: true }));
        },
        value,
      );
    } else {
      await page.click(selector);
      await page.keyboard.down('Control');
      await page.keyboard.press('KeyA');
      await page.keyboard.up('Control');
      await page.keyboard.press('Backspace');
      if (value !== '') await page.type(selector, value, { delay: 1 });
    }
  }
}

async function runCase({ slug, name, fields, submit = true, expect }) {
  const page = await newPage();
  const problems = [];
  watch(page, problems);
  await page.goto(`${BASE}tools/${slug}/`, { waitUntil: 'networkidle0' });
  await fill(page, fields);
  if (submit) await page.click('form[data-tool] button[type="submit"]');
  await new Promise((resolve) => setTimeout(resolve, 200));
  const result = await page.evaluate(() => {
    const box = document.querySelector('[data-result]');
    const error = document.querySelector('[data-error]');
    return {
      visible: box ? !box.hidden : false,
      headline: document.querySelector('[data-headline]')?.textContent || '',
      error: error && !error.hidden ? error.textContent : '',
      rows: Array.from(document.querySelectorAll('[data-rows] .result__row')).map(
        (row) => `${row.querySelector('dt')?.textContent}: ${row.querySelector('dd')?.textContent}`,
      ),
      tableRows: document.querySelectorAll('[data-table] tbody tr').length,
    };
  });

  const ok = expect(result);
  check(`calc ${slug} ${name}`, ok, JSON.stringify(result));
  check(`calc ${slug} ${name} no console errors`, problems.length === 0, problems.join(' | '));
  report.calculators.push({ slug, name, ...result });
  await page.close();
  return result;
}

const has = (result, text) => result.headline.includes(text) || result.rows.some((row) => row.includes(text));
const failedWith = (result, text) => !result.visible && result.error.toLowerCase().includes(text.toLowerCase());

await runCase({
  slug: 'percentage-calculator',
  name: 'normal 250 at 20%',
  fields: { value: '250', percentage: '20' },
  expect: (result) => result.visible && result.headline.trim() === '50',
});
await runCase({
  slug: 'percentage-calculator',
  name: 'empty value',
  fields: { value: '', percentage: '20' },
  expect: (result) => failedWith(result, 'required'),
});
await runCase({
  slug: 'percentage-calculator',
  name: 'invalid 100001%',
  fields: { value: '250', percentage: '100001' },
  expect: (result) => failedWith(result, 'between 0 and 100000'),
});

await runCase({
  slug: 'age-calculator',
  name: 'normal 2000-01-01 to 2025-01-01',
  fields: { birthDate: '2000-01-01', targetDate: '2025-01-01' },
  expect: (result) => result.visible && result.headline === '25 years, 0 months, 0 days' && has(result, '9,132'),
});
await runCase({
  slug: 'age-calculator',
  name: 'empty birth date',
  fields: { birthDate: '', targetDate: '2025-01-01' },
  expect: (result) => failedWith(result, 'required'),
});
await runCase({
  slug: 'age-calculator',
  name: 'invalid birth after target',
  fields: { birthDate: '2025-06-01', targetDate: '2025-01-01' },
  expect: (result) => failedWith(result, 'cannot be in the future'),
});

await runCase({
  slug: 'discount-calculator',
  name: 'normal 200 at 25%',
  fields: { originalPrice: '200', discountPercent: '25' },
  expect: (result) => result.visible && result.headline.trim() === '150.00' && has(result, '50.00'),
});
await runCase({
  slug: 'discount-calculator',
  name: 'empty price',
  fields: { originalPrice: '', discountPercent: '25' },
  expect: (result) => failedWith(result, 'required'),
});
await runCase({
  slug: 'discount-calculator',
  name: 'invalid 150% off',
  fields: { originalPrice: '200', discountPercent: '150' },
  expect: (result) => failedWith(result, 'between 0 and 100'),
});

await runCase({
  slug: 'salary-calculator',
  name: 'normal 1000 at 10% with 50 deductions',
  fields: { grossSalary: '1000', taxPercent: '10', otherDeductions: '50', period: 'Monthly', currency: 'USD' },
  expect: (result) => result.visible && result.headline.trim() === '$850.00' && has(result, '$100.00'),
});
await runCase({
  slug: 'salary-calculator',
  name: 'empty gross',
  fields: { grossSalary: '', taxPercent: '10', otherDeductions: '50' },
  expect: (result) => failedWith(result, 'required'),
});
await runCase({
  slug: 'salary-calculator',
  name: 'invalid deductions above gross',
  fields: { grossSalary: '100', taxPercent: '90', otherDeductions: '50' },
  expect: (result) => failedWith(result, 'cannot add up to more'),
});

await runCase({
  slug: 'tip-calculator',
  name: 'normal 100 at 10% for 2',
  fields: { billAmount: '100', tipPercent: '10', people: '2' },
  expect: (result) => result.visible && result.headline.trim() === '55.00' && has(result, '110.00'),
});
await runCase({
  slug: 'tip-calculator',
  name: 'empty bill',
  fields: { billAmount: '', tipPercent: '10', people: '2' },
  expect: (result) => failedWith(result, 'required'),
});
await runCase({
  slug: 'tip-calculator',
  name: 'invalid zero people',
  fields: { billAmount: '100', tipPercent: '10', people: '0' },
  expect: (result) => failedWith(result, 'between 1 and 10000'),
});
await runCase({
  slug: 'tip-calculator',
  name: 'tip before tax on 120 plus 12 at 18% for 3',
  fields: { billAmount: '120', taxAmount: '12', tipBasis: 'before-tax', tipPercent: '18', people: '3' },
  expect: (result) =>
    result.visible && result.headline.trim() === '51.20' && has(result, '21.60') && has(result, '153.60'),
});
await runCase({
  slug: 'tip-calculator',
  name: 'tip on the bill plus tax, same bill',
  fields: { billAmount: '120', taxAmount: '12', tipBasis: 'after-tax', tipPercent: '18', people: '3' },
  expect: (result) =>
    result.visible && result.headline.trim() === '51.92' && has(result, '23.76') && has(result, '155.76'),
});
await runCase({
  slug: 'tip-calculator',
  name: 'a tax of zero matches no tax at all',
  fields: { billAmount: '87.40', taxAmount: '0', tipBasis: 'after-tax', tipPercent: '18', people: '1' },
  expect: (result) => result.visible && result.headline.trim() === '103.13' && has(result, '15.73'),
});
await runCase({
  slug: 'tip-calculator',
  name: 'zero bill with tax, tip before tax',
  fields: { billAmount: '0', taxAmount: '10', tipBasis: 'before-tax', tipPercent: '15', people: '2' },
  expect: (result) => result.visible && result.headline.trim() === '5.00' && has(result, '0.00'),
});
await runCase({
  slug: 'tip-calculator',
  name: 'zero bill with tax, tip after tax',
  fields: { billAmount: '0', taxAmount: '10', tipBasis: 'after-tax', tipPercent: '15', people: '2' },
  expect: (result) =>
    result.visible &&
    result.headline.trim() === '5.00' &&
    result.rows.some((row) => row.startsWith('Tip (') && row.endsWith(': 0.00')),
});
await runCase({
  slug: 'tip-calculator',
  name: 'a bill finer than a cent is refused',
  fields: { billAmount: '1.005', taxAmount: '', tipBasis: 'before-tax', tipPercent: '15', people: '1' },
  expect: (result) => failedWith(result, 'at most 2 decimal places'),
});

await runCase({
  slug: 'word-counter',
  name: 'normal sentence',
  fields: { text: 'Hello world. This is a second sentence.' },
  submit: false,
  expect: (result) => result.visible && result.headline.trim() === '7 words' && has(result, '2'),
});
await runCase({
  slug: 'word-counter',
  name: 'empty text',
  fields: { text: '' },
  submit: false,
  expect: (result) => result.headline.trim() === '0 words',
});
await runCase({
  slug: 'word-counter',
  name: 'whitespace only',
  fields: { text: '   \n  \n ' },
  submit: false,
  expect: (result) => result.headline.trim() === '0 words',
});

await runCase({
  slug: 'loan-calculator',
  name: 'normal 12000 at 12% for 1 year',
  fields: { principal: '12000', annualRate: '12', years: '1' },
  expect: (result) => result.visible && result.headline.includes('1,066.19') && has(result, '794.28') && result.tableRows === 1,
});
await runCase({
  slug: 'loan-calculator',
  name: 'empty principal',
  fields: { principal: '', annualRate: '12', years: '1' },
  expect: (result) => failedWith(result, 'required'),
});
await runCase({
  slug: 'loan-calculator',
  name: 'invalid zero term',
  fields: { principal: '12000', annualRate: '12', years: '0' },
  expect: (result) => failedWith(result, 'between 1 and 50'),
});

// ---------------------------------------------------------------------------
// 3. Privacy: nothing typed into a calculator leaves the page
// ---------------------------------------------------------------------------
{
  const page = await newPage();
  const requests = [];
  page.on('request', (request) => {
    requests.push({ url: request.url(), body: request.postData() || '' });
  });
  await page.goto(`${BASE}tools/tip-calculator/`, { waitUntil: 'networkidle0' });

  // Values distinctive enough that they cannot appear in a hash or a path by
  // accident, typed into every field the visitor can type into.
  await fill(page, {
    billAmount: '987654.32',
    taxAmount: '13579.24',
    tipBasis: 'after-tax',
    tipPercent: '43.21',
    people: '7',
  });
  await new Promise((resolve) => setTimeout(resolve, 800));

  const marks = ['987654', '13579', '43.21'];
  const leaks = requests.filter((entry) =>
    marks.some((mark) => entry.url.includes(mark) || entry.body.includes(mark)),
  );
  check(
    'no request carries the numbers typed into the calculator',
    leaks.length === 0,
    leaks.map((entry) => entry.url).join(' | '),
  );

  const foreign = requests.filter((entry) => !entry.url.startsWith(ORIGIN));
  check(
    'the calculator page asks no other origin for anything',
    foreign.length === 0,
    foreign.map((entry) => entry.url).join(' | '),
  );

  const shown = await page.evaluate(() => document.querySelector('[data-headline]')?.textContent || '');
  check('the typed values do reach the result on screen', shown.trim() !== '', shown);
  await page.close();
}

// Reset clears the panel.
{
  const page = await newPage();
  await page.goto(`${BASE}tools/tip-calculator/`, { waitUntil: 'networkidle0' });
  await fill(page, { billAmount: '80', tipPercent: '20', people: '4' });
  await page.click('form[data-tool] button[type="submit"]');
  await new Promise((resolve) => setTimeout(resolve, 200));
  const before = await page.evaluate(() => !document.querySelector('[data-result]').hidden);
  await page.click('form[data-tool] button[type="reset"]');
  await new Promise((resolve) => setTimeout(resolve, 250));
  const after = await page.evaluate(() => !document.querySelector('[data-result]').hidden);
  check('reset clears the result panel', before && !after, `before ${before}, after ${after}`);
  await page.close();
}

// Theme toggle and search still work.
{
  const page = await newPage();
  await page.goto(BASE, { waitUntil: 'networkidle0' });
  await page.click('[data-theme-toggle]');
  await new Promise((resolve) => setTimeout(resolve, 150));
  const theme = await page.evaluate(() => document.documentElement.getAttribute('data-theme'));
  await page.type('[data-search-input]', 'loan');
  await new Promise((resolve) => setTimeout(resolve, 200));
  const search = await page.evaluate(() => ({
    visible: Array.from(document.querySelectorAll('[data-tool-card]')).filter((card) => !card.hidden).length,
    status: document.querySelector('[data-search-status]')?.textContent || '',
  }));
  check('theme toggle switches theme', theme === 'dark', String(theme));
  check('search filters to one tool', search.visible === 1, `${search.visible} cards, status "${search.status}"`);
  await page.close();
}

// ---------------------------------------------------------------------------
// 4. Internal links
// ---------------------------------------------------------------------------
for (const link of Array.from(internalLinks).sort()) {
  const page = await newPage(VIEWPORTS[2]);
  const problems = [];
  watch(page, problems);
  const response = await page.goto(`${ORIGIN}${link}`, { waitUntil: 'domcontentloaded' });
  const h1 = await page.evaluate(() => document.querySelector('h1')?.textContent || '');
  const status = response?.status() ?? 0;
  const okStatus = status === 200 || status === 304;
  check(`link ${link}`, okStatus && h1.length > 0 && problems.length === 0, `${status} h1 "${h1}" ${problems.join(' | ')}`);
  report.links.push({ link, status, h1 });
  await page.close();
}

// ---------------------------------------------------------------------------
// 5. Crawler files
// ---------------------------------------------------------------------------
{
  const page = await newPage();
  const sitemap = await page.goto(`${BASE}sitemap.xml`);
  const sitemapText = await sitemap.text();
  const locs = [...sitemapText.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
  const expected = ROUTES.filter((route) => route.path !== '404.html').map((route) => `${SITE_ROOT}/${route.path}`);
  check(
    'sitemap lists every real route',
    expected.every((url) => locs.includes(url)) && locs.length === expected.length,
    `${locs.length} urls for ${expected.length} routes`,
  );
  check('sitemap excludes the 404 page', !locs.some((url) => url.includes('404')), locs.join(' '));

  const robots = await page.goto(`${BASE}robots.txt`);
  const robotsText = await robots.text();
  check('robots.txt points at the sitemap', robotsText.includes(`Sitemap: ${SITE_ROOT}/sitemap.xml`), robotsText.trim());

  const ads = await page.goto(`${BASE}ads.txt`);
  const adsText = await ads.text();
  check('ads.txt has no publisher line', !/google\.com\s*,/.test(adsText), adsText.trim().split('\n').at(-1));
  await page.close();
}

await browser.close();

report.summary = {
  checks: report.checks.length,
  failed: report.failures.length,
  calculators: report.calculators.length,
  links: report.links.length,
  routes: ROUTES.length,
  widths: VIEWPORTS.map((viewport) => viewport.width),
};

await writeFile('/tmp/browser-report.json', JSON.stringify(report, null, 2));
console.log(JSON.stringify({ summary: report.summary, failures: report.failures }, null, 2));
if (report.failures.length > 0) process.exitCode = 1;
