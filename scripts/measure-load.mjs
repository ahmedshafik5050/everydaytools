#!/usr/bin/env node
/**
 * Measures what a page costs to load, so a claim about speed rests on numbers
 * rather than on a feeling. Prints one JSON row per page: the median of the
 * runs for time to first byte, DOMContentLoaded, the load event, transferred
 * bytes, request count and script count.
 *
 *   node scripts/measure-load.mjs [--runs 3] [--url URL]...
 *
 * Defaults to the live site's home page and tip page plus three competitor tip
 * calculators. Every page is measured the same way, from the same machine, with
 * the cache disabled and a 2.5 s wait after the load event so late requests
 * still count. That makes the comparison fair between the pages, not between
 * networks: a single host sees GitHub Pages' CDN and each competitor's own
 * hosting from one location, so the byte counts are the sturdier half of the
 * result and the timings should be read as one vantage point, not the world.
 *
 * Uses puppeteer-core, which the project already has for verify:browser, and
 * the Chrome binary in CHROME_PATH (default /usr/bin/google-chrome).
 */
import puppeteer from 'puppeteer-core';

const args = process.argv.slice(2);

function optionValues(name) {
  const values = [];
  for (let i = 0; i < args.length; i += 1) {
    if (args[i] === name && args[i + 1]) values.push(args[i + 1]);
  }
  return values;
}

const runs = Number(optionValues('--runs')[0] || 3);
const custom = optionValues('--url');

const DEFAULT_TARGETS = [
  ['EverydayTools home (live)', 'https://ahmedshafik5050.github.io/everydaytools/'],
  ['EverydayTools tip calculator (live)', 'https://ahmedshafik5050.github.io/everydaytools/tools/tip-calculator/'],
  ['Calculator.net tip calculator', 'https://www.calculator.net/tip-calculator.html'],
  ['Omni Calculator tip calculator', 'https://www.omnicalculator.com/finance/tip'],
  ['Calculator.io tip calculator', 'https://www.calculator.io/tip-calculator/'],
];

const targets = custom.length > 0 ? custom.map((url) => [url, url]) : DEFAULT_TARGETS;

const median = (values) => {
  const sorted = [...values].sort((a, b) => a - b);
  const middle = Math.floor(sorted.length / 2);
  return sorted.length % 2 ? sorted[middle] : (sorted[middle - 1] + sorted[middle]) / 2;
};

const browser = await puppeteer.launch({
  executablePath: process.env.CHROME_PATH || '/usr/bin/google-chrome',
  headless: true,
  args: ['--no-sandbox', '--disable-dev-shm-usage'],
});

const rows = [];

for (const [label, url] of targets) {
  const measurements = [];

  for (let run = 0; run < runs; run += 1) {
    const page = await browser.newPage();
    await page.setCacheEnabled(false);
    await page.setViewport({ width: 1440, height: 900 });

    try {
      await page.goto(url, { waitUntil: 'load', timeout: 45000 });
      // Give late requests, including advertising and analytics, time to land.
      await new Promise((resolve) => setTimeout(resolve, 2500));

      measurements.push(
        await page.evaluate(() => {
          const navigation = performance.getEntriesByType('navigation')[0];
          const resources = performance.getEntriesByType('resource');
          const sum = (key) => resources.reduce((total, entry) => total + (entry[key] || 0), 0);
          return {
            ttfb: Math.round(navigation.responseStart),
            dcl: Math.round(navigation.domContentLoadedEventEnd),
            load: Math.round(navigation.loadEventEnd || navigation.duration),
            transfer: (navigation.transferSize || 0) + sum('transferSize'),
            requests: resources.length + 1,
            scripts: resources.filter((entry) => entry.initiatorType === 'script').length,
          };
        }),
      );
    } catch (error) {
      measurements.push({ error: String(error).slice(0, 120) });
    }

    await page.close();
  }

  const good = measurements.filter((entry) => !entry.error);
  const pick = (key) => (good.length ? median(good.map((entry) => entry[key])) : null);

  rows.push({
    page: label,
    url,
    runs,
    measured: good.length,
    errors: measurements.filter((entry) => entry.error).map((entry) => entry.error),
    ttfbMs: pick('ttfb'),
    domContentLoadedMs: pick('dcl'),
    loadMs: pick('load'),
    transferKB: good.length ? Math.round(pick('transfer') / 102.4) / 10 : null,
    requests: pick('requests'),
    scripts: pick('scripts'),
  });
}

await browser.close();
console.log(JSON.stringify(rows, null, 2));
