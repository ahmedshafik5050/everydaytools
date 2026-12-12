#!/usr/bin/env node
/**
 * Stamp a page's sitemap lastmod by hand.
 *
 * Normally each date is derived from that page's own content (scripts/sitemap-dates.mjs),
 * and the shared chrome deliberately moves no date. Occasionally a shared change
 * really does change what a page offers: adding important navigation links to the
 * header, for example, changes every URL's navigation, and a sitemap claiming
 * nothing changed would be wrong. No diff can decide that, so it is decided here,
 * by hand, and recorded with the reason.
 *
 *   node scripts/stamp-sitemap-dates.mjs --list
 *   node scripts/stamp-sitemap-dates.mjs --route /about/ --date 2026-12-20 --reason "Header gained the guide index links."
 *   node scripts/stamp-sitemap-dates.mjs --remove /about/
 *
 * A stamp only moves a date later than the page's own content date. After
 * stamping, run `npm run generate` and commit src/data/sitemap-dates.json
 * together with public/sitemap.xml.
 */
import { readFileSync, writeFileSync } from 'node:fs';

import { TOOLS } from '../src/data/tools.js';
import { ABOUT, CONTACT, DISCLAIMER, PRIVACY, TERMS } from '../src/data/pages.js';
import { STAMPS_FILE, localToday, loadStamps } from './sitemap-dates.mjs';

const knownRoutes = [
  '/',
  ...TOOLS.map((tool) => `/tools/${tool.slug}/`),
  ...[ABOUT, CONTACT, PRIVACY, TERMS, DISCLAIMER].map((page) => `/${page.path}/`),
];

const usage = `Usage:
  node scripts/stamp-sitemap-dates.mjs --list
  node scripts/stamp-sitemap-dates.mjs --route <path> --date <YYYY-MM-DD> --reason <text>
  node scripts/stamp-sitemap-dates.mjs --remove <path>

Known routes:
${knownRoutes.map((route) => `  ${route}`).join('\n')}`;

function fail(message) {
  console.error(`${message}\n\n${usage}`);
  process.exit(1);
}

const args = process.argv.slice(2);
const option = (name) => {
  const index = args.indexOf(name);
  return index === -1 ? null : args[index + 1] ?? null;
};

function readFile() {
  const raw = JSON.parse(readFileSync(STAMPS_FILE, 'utf8'));
  return { ...raw, stamps: Array.isArray(raw.stamps) ? raw.stamps : [] };
}

function writeFile(file) {
  const sorted = [...file.stamps].sort((a, b) => (a.route < b.route ? -1 : a.route > b.route ? 1 : 0));
  writeFileSync(STAMPS_FILE, `${JSON.stringify({ ...file, stamps: sorted }, null, 2)}\n`, 'utf8');
}

const file = readFile();

if (args.includes('--list') || args.length === 0) {
  loadStamps();
  if (file.stamps.length === 0) {
    console.log('No stamps: every date comes from its own page content.');
  } else {
    for (const stamp of [...file.stamps].sort((a, b) => (a.route < b.route ? -1 : 1))) {
      console.log(`${stamp.date}  ${stamp.route}\n            ${stamp.reason}`);
    }
  }
  process.exit(0);
}

const removing = option('--remove');
if (removing !== null) {
  const remaining = file.stamps.filter((stamp) => stamp.route !== removing);
  if (remaining.length === file.stamps.length) fail(`No stamp for ${removing}.`);
  writeFile({ ...file, stamps: remaining });
  console.log(`Removed the stamp for ${removing}. Run npm run generate and commit both files.`);
  process.exit(0);
}

const route = option('--route');
const date = option('--date');
const reason = option('--reason');

if (!route) fail('A stamp needs --route.');
if (!knownRoutes.includes(route)) fail(`${route} is not one of the sitemap's pages.`);
if (!date || !/^\d{4}-\d{2}-\d{2}$/.test(date)) fail('A stamp needs --date as YYYY-MM-DD.');
if (date > localToday()) fail(`${date} is in the future. A page cannot have changed on a day that has not happened.`);
if (!reason || reason.trim().length < 10) fail('A stamp needs --reason saying what changed for that URL.');

const stamps = file.stamps.filter((stamp) => stamp.route !== route);
stamps.push({ route, date, reason: reason.trim() });
writeFile({ ...file, stamps });
loadStamps();
console.log(`Stamped ${route} with ${date}. Run npm run generate and commit src/data/sitemap-dates.json with public/sitemap.xml.`);
