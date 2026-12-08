#!/usr/bin/env node
/**
 * Drives the built site in headless Chrome: checks every page renders, runs
 * each calculator with real input, checks the error path, follows every
 * internal link, and saves screenshots. Prints a JSON report.
 */
import puppeteer from 'puppeteer-core';
import { mkdir, writeFile } from 'node:fs/promises';

const BASE = process.env.PREVIEW_URL || 'http://127.0.0.1:4173/everydaytools/';
const SHOTS = process.env.SHOTS_DIR || '/downloads';
const CHROME = process.env.CHROME_PATH || '/usr/bin/google-chrome';

const report = { pages: [], calculators: [], errors: [], links: [], screenshots: [] };

const browser = await puppeteer.launch({
  executablePath: CHROME,
  headless: true,
  args: ['--no-sandbox', '--disable-dev-shm-usage', '--font-render-hinting=none'],
});

await mkdir(SHOTS, { recursive: true });

async function newPage(viewport = { width: 1440, height: 1000 }) {
  const page = await browser.newPage();
  await page.setViewport(viewport);
  page.on('console', (message) => {
    if (message.type() === 'error') report.errors.push({ page: page.url(), type: 'console', text: message.text() });
  });
  page.on('pageerror', (error) => report.errors.push({ page: page.url(), type: 'pageerror', text: String(error) }));
  page.on('requestfailed', (request) =>
    report.errors.push({ page: page.url(), type: 'requestfailed', text: `${request.url()} ${request.failure()?.errorText}` }),
  );
  page.on('response', (response) => {
    if (response.status() >= 400) report.errors.push({ page: page.url(), type: 'http', text: `${response.status()} ${response.url()}` });
  });
  return page;
}

async function shot(page, name) {
  const path = `${SHOTS}/${name}.png`;
  await page.screenshot({ path, fullPage: false });
  report.screenshots.push(path);
  return path;
}

async function fill(page, fields) {
  for (const [name, value] of Object.entries(fields)) {
    const selector = `[name="${name}"]`;
    const kind = await page.$eval(selector, (el) => el.tagName.toLowerCase() + ':' + (el.type || ''));
    if (kind.startsWith('select')) {
      await page.select(selector, value);
    } else if (kind === 'input:date') {
      // Date inputs use locale segments, so set the value directly and fire
      // the same events a person would produce.
      await page.$eval(
        selector,
        (el, next) => {
          el.value = next;
          el.dispatchEvent(new Event('input', { bubbles: true }));
          el.dispatchEvent(new Event('change', { bubbles: true }));
        },
        value,
      );
    } else {
      await page.click(selector);
      await page.keyboard.down('Control');
      await page.keyboard.press('KeyA');
      await page.keyboard.up('Control');
      await page.keyboard.press('Backspace');
      await page.type(selector, value, { delay: 1 });
    }
  }
}

async function runCalculator({ path, name, fields, submit = true }) {
  const page = await newPage();
  await page.goto(`${BASE}${path}`, { waitUntil: 'networkidle0' });
  if (fields) await fill(page, fields);
  if (submit) await page.click('form[data-tool] button[type="submit"]');
  await new Promise((resolve) => setTimeout(resolve, 250));
  const result = await page.evaluate(() => {
    const box = document.querySelector('[data-result]');
    const error = document.querySelector('[data-error]');
    const rows = Array.from(document.querySelectorAll('[data-rows] .result__row')).map((row) => ({
      label: row.querySelector('dt')?.textContent,
      value: row.querySelector('dd')?.textContent,
    }));
    const table = document.querySelector('[data-table] table');
    return {
      visible: box ? !box.hidden : false,
      headline: document.querySelector('[data-headline]')?.textContent || '',
      rows,
      error: error && !error.hidden ? error.textContent : '',
      tableRows: table ? table.querySelectorAll('tbody tr').length : 0,
      tableLastRow: table ? Array.from(table.querySelectorAll('tbody tr')).at(-1)?.textContent : '',
    };
  });
  report.calculators.push({ name, path, ...result });
  return { page, result };
}

// 1. Home page
{
  const page = await newPage();
  await page.goto(BASE, { waitUntil: 'networkidle0' });
  const info = await page.evaluate(() => ({
    title: document.title,
    h1: document.querySelector('h1')?.textContent,
    cards: document.querySelectorAll('[data-tool-card]').length,
    theme: document.documentElement.getAttribute('data-theme'),
  }));
  report.pages.push({ path: '/', ...info });
  await shot(page, 'everydaytools-home');

  // search filter
  await page.type('[data-search-input]', 'loan');
  await new Promise((resolve) => setTimeout(resolve, 150));
  const search = await page.evaluate(() => ({
    visible: Array.from(document.querySelectorAll('[data-tool-card]')).filter((card) => !card.hidden).length,
    status: document.querySelector('[data-search-status]')?.textContent,
  }));
  report.search = search;
  await page.click('[data-search-input]', { clickCount: 3 });
  await page.keyboard.press('Backspace');

  // dark theme toggle
  await page.click('[data-theme-toggle]');
  await new Promise((resolve) => setTimeout(resolve, 150));
  report.themeAfterToggle = await page.evaluate(() => document.documentElement.getAttribute('data-theme'));
  await shot(page, 'everydaytools-home-dark');
  await page.click('[data-theme-toggle]');
  await page.close();
}

// 2. Every other page loads with a title and an h1
const otherPages = [
  'tools/percentage-calculator/',
  'tools/age-calculator/',
  'tools/discount-calculator/',
  'tools/salary-calculator/',
  'tools/tip-calculator/',
  'tools/word-counter/',
  'tools/loan-calculator/',
  'about/',
  'contact/',
  'privacy-policy/',
  'terms-of-use/',
  'disclaimer/',
  '404.html',
];
const internalLinks = new Set();
for (const path of otherPages) {
  const page = await newPage();
  const response = await page.goto(`${BASE}${path}`, { waitUntil: 'networkidle0' });
  const info = await page.evaluate(() => ({
    title: document.title,
    h1: document.querySelector('h1')?.textContent,
    description: document.querySelector('meta[name="description"]')?.getAttribute('content')?.slice(0, 60),
    canonical: document.querySelector('link[rel="canonical"]')?.getAttribute('href'),
    words: document.body.innerText.split(/\s+/).filter(Boolean).length,
  }));
  report.pages.push({ path, status: response?.status(), ...info });
  const links = await page.evaluate(() => Array.from(document.querySelectorAll('a[href^="/everydaytools/"]')).map((a) => a.getAttribute('href')));
  links.forEach((link) => internalLinks.add(link.split('#')[0]));
  await page.close();
}

// 3. Calculators
const percentage = await runCalculator({ path: 'tools/percentage-calculator/', name: 'Percentage 250 x 20%', fields: { value: '250', percentage: '20' } });
await shot(percentage.page, 'everydaytools-percentage');
await percentage.page.close();

const age = await runCalculator({ path: 'tools/age-calculator/', name: 'Age 2000-01-01 to 2025-01-01', fields: { birthDate: '2000-01-01', targetDate: '2025-01-01' } });
await age.page.close();

const discount = await runCalculator({ path: 'tools/discount-calculator/', name: 'Discount 200 at 25%', fields: { originalPrice: '200', discountPercent: '25' } });
await discount.page.close();

const salary = await runCalculator({ path: 'tools/salary-calculator/', name: 'Salary 1000, 10% tax, 50 deductions', fields: { grossSalary: '1000', taxPercent: '10', otherDeductions: '50' } });
await salary.page.close();

const tip = await runCalculator({ path: 'tools/tip-calculator/', name: 'Tip 100, 10%, 2 people', fields: { billAmount: '100', tipPercent: '10', people: '2' } });
await shot(tip.page, 'everydaytools-tip');
await tip.page.close();

const words = await runCalculator({ path: 'tools/word-counter/', name: 'Word count sample', fields: { text: 'Hello world. This is a second sentence.' }, submit: false });
await shot(words.page, 'everydaytools-word-counter');
await words.page.close();

const loan = await runCalculator({ path: 'tools/loan-calculator/', name: 'Loan 12000 at 12% for 1 year', fields: { principal: '12000', annualRate: '12', years: '1' } });
await shot(loan.page, 'everydaytools-loan');
await loan.page.close();

// 4. Validation path
const invalid = await runCalculator({ path: 'tools/percentage-calculator/', name: 'Percentage with empty value', fields: { value: '', percentage: '20' } });
await shot(invalid.page, 'everydaytools-validation');
await invalid.page.close();

// 5. Reset clears the panel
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
  report.reset = { before, after };
  await page.close();
}

// 6. Mobile view
{
  const page = await newPage({ width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  await page.goto(`${BASE}tools/tip-calculator/`, { waitUntil: 'networkidle0' });
  await fill(page, { billAmount: '64', tipPercent: '18', people: '3' });
  await page.click('form[data-tool] button[type="submit"]');
  await new Promise((resolve) => setTimeout(resolve, 250));
  await shot(page, 'everydaytools-mobile-tip');
  await page.close();
}

// 7. Internal link check
const origin = new URL(BASE).origin;
for (const link of Array.from(internalLinks).sort()) {
  const page = await newPage();
  const response = await page.goto(`${origin}${link}`, { waitUntil: 'domcontentloaded' });
  const status = response?.status() ?? 0;
  const h1 = await page.evaluate(() => document.querySelector('h1')?.textContent || '');
  report.links.push({ link, status, h1 });
  await page.close();
}

await browser.close();

report.summary = {
  pagesChecked: report.pages.length,
  calculatorsRun: report.calculators.length,
  consoleAndNetworkErrors: report.errors.length,
  linksChecked: report.links.length,
  brokenLinks: report.links.filter((entry) => entry.status >= 400 || !entry.h1).length,
};

await writeFile('/tmp/browser-report.json', JSON.stringify(report, null, 2));
console.log(JSON.stringify(report, null, 2));
