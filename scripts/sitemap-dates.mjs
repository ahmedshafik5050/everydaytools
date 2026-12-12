/**
 * The dates the sitemap publishes, and where each one comes from.
 *
 * A sitemap lastmod is a claim about a page, so it has to come from that page's
 * own content: its copy, and for a tool page its calculation and the code that
 * renders the result. The shared chrome (header, footer, breadcrumb, the
 * positioning line, the stylesheet) belongs to no single page, so adding the
 * positioning line to every page moved no page's date, while a change to one
 * tool's copy moves only that tool's page.
 *
 * The dates are derived, not written down. src/data/page-content.js says what
 * each page owns; this module walks the commits that touched those files and
 * compares what the page's content was in each of them. Comparing content rather
 * than file paths matters for the static pages, whose copy all lives in
 * src/data/pages.js: a path-based date would move the terms of use whenever the
 * contact page's text changed.
 *
 * Two things this deliberately does not do:
 *
 *   - It never reads the generated HTML. That file changes whenever the shared
 *     header changes, which would move every date on the site.
 *   - It never invents a date. A page with no content of its own gets none, and
 *     the sitemap leaves lastmod off that entry; a checkout without history
 *     stops the build instead of printing a date it cannot support.
 *
 * A shared change that really does matter to the affected URLs, such as adding
 * important navigation links, is a judgement no diff can make. Those pages are
 * stamped by hand in src/data/sitemap-dates.json with
 * scripts/stamp-sitemap-dates.mjs, and a stamp only ever moves a date later.
 */
import { execFileSync } from 'node:child_process';
import { cpSync, mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

import { contentFingerprint, contentSources } from '../src/data/page-content.js';

export const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
export const STAMPS_FILE = join(root, 'src/data/sitemap-dates.json');

const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;

function git(args) {
  return execFileSync('git', args, { cwd: root, encoding: 'utf8' }).trim();
}

/** Today on this machine's clock, as YYYY-MM-DD. */
export function localToday(now = new Date()) {
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${now.getFullYear()}-${month}-${day}`;
}

function isIsoDate(value) {
  if (typeof value !== 'string' || !ISO_DATE.test(value)) return false;
  const [year, month, day] = value.split('-').map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));
  return date.getUTCFullYear() === year && date.getUTCMonth() === month - 1 && date.getUTCDate() === day;
}

function isShallow() {
  try {
    return git(['rev-parse', '--is-shallow-repository']) === 'true';
  } catch {
    return true;
  }
}

/**
 * Make sure the checkout carries the history the dates need.
 *
 * A shallow clone holds one commit, so every page would look as though it
 * changed today: a date the page's content does not support. Rather than demand
 * a build flag for that, the build deepens the checkout itself with the
 * credentials the checkout already has, which is what a CI runner checking out
 * at depth 1 needs. If the history still cannot be completed the build stops,
 * rather than printing a date the repository cannot support.
 */
export function ensureFullHistory() {
  if (!isShallow()) return;

  for (const args of [['fetch', '--unshallow', '--quiet'], ['fetch', '--deepen=100000', '--quiet']]) {
    try {
      execFileSync('git', args, { cwd: root, stdio: 'ignore', timeout: 90000 });
    } catch {
      // Fall through to the next form, then to the check below.
    }
    if (!isShallow()) return;
  }

  throw new Error(
    'Cannot date the sitemap: this checkout has no usable git history, and completing it failed. Every entry ' +
      'needs the day its own content last changed, so the build tried git fetch --unshallow and could not ' +
      'finish it. Build from a full clone (git fetch --unshallow, or actions/checkout with fetch-depth: 0) ' +
      'rather than a shallow one.',
  );
}

/** The hand-stamped dates, from src/data/sitemap-dates.json. */
export function loadStamps(file = STAMPS_FILE) {
  let parsed;
  try {
    parsed = JSON.parse(readFileSync(file, 'utf8'));
  } catch (error) {
    throw new Error(`${file} cannot be read as JSON: ${error.message}`);
  }

  const stamps = new Map();
  const entries = parsed.stamps ?? [];
  if (!Array.isArray(entries)) throw new Error(`${file}: "stamps" has to be a list.`);

  for (const entry of entries) {
    if (!entry || typeof entry !== 'object') throw new Error(`${file}: every stamp has to be an object.`);
    const { route, date, reason } = entry;
    if (typeof route !== 'string' || !route.startsWith('/') || !route.endsWith('/')) {
      throw new Error(`${file}: a stamp names a route like "/about/", not ${JSON.stringify(route)}.`);
    }
    if (!isIsoDate(date)) throw new Error(`${file}: the stamp for ${route} needs a real date as YYYY-MM-DD.`);
    if (typeof reason !== 'string' || reason.trim().length < 10) {
      throw new Error(`${file}: the stamp for ${route} needs a reason saying what changed for that URL.`);
    }
    if (stamps.has(route)) throw new Error(`${file}: two stamps for ${route}.`);
    stamps.set(route, date);
  }

  return stamps;
}

/** A stamp only ever moves a date later than the page's own content date. */
export function applyStamp(derivedDate, stampDate) {
  if (!stampDate) return derivedDate;
  if (!derivedDate) return stampDate;
  return stampDate > derivedDate ? stampDate : derivedDate;
}

/**
 * The date a page's own content last changed.
 *
 * `dirty` means the working tree's content differs from the last commit that
 * touched it: the change being prepared today. Dating it with the older commit
 * would understate the page, so it gets today, which is the day the change is
 * being made and normally the day it is committed. CI builds from a clean tree,
 * so it always takes the commit's own date.
 */
export function resolveDate(lastCommitDate, dirty, today) {
  if (lastCommitDate === null) return dirty ? today : null;
  if (!dirty) return lastCommitDate;
  return today > lastCommitDate ? today : lastCommitDate;
}

const trees = new Map();
const fingerprints = new Map();

function treeFor(sha) {
  const cached = trees.get(sha);
  if (cached) return cached;

  const dir = mkdtempSync(join(tmpdir(), 'everydaytools-dates-'));
  const archive = execFileSync('git', ['archive', '--format=tar', sha], {
    cwd: root,
    maxBuffer: 256 * 1024 * 1024,
  });
  execFileSync('tar', ['-x', '-C', dir], { input: archive, maxBuffer: 256 * 1024 * 1024 });

  // The current definition of "own content" is used against every commit, so the
  // walk compares like with like. Without this an older checkout would be read
  // with an older definition and every date would drift.
  cpSync(join(root, 'src/data/page-content.js'), join(dir, 'src/data/page-content.js'));

  trees.set(sha, dir);
  return dir;
}

async function fingerprintAt(sha, routePath) {
  const key = `${sha} ${routePath}`;
  if (fingerprints.has(key)) return fingerprints.get(key);

  let fingerprint = null;
  try {
    const module = await import(pathToFileURL(join(treeFor(sha), 'src/data/page-content.js')).href);
    fingerprint = module.contentFingerprint(routePath);
  } catch {
    // An older checkout that cannot describe this page has no content for it.
    fingerprint = null;
  }

  fingerprints.set(key, fingerprint);
  return fingerprint;
}

export function cleanUpTrees() {
  for (const dir of trees.values()) rmSync(dir, { recursive: true, force: true });
  trees.clear();
  fingerprints.clear();
}

process.on('exit', cleanUpTrees);

/**
 * Derive every route's sitemap date.
 *
 * @param {string[]} routePaths routes as they appear in the sitemap, e.g. '/about/'
 * @returns {Promise<{dates: Map<string, string|null>, changes: Map<string, Array<{sha: string, date: string}>>}>}
 *   `dates` is the published date (or null, which leaves lastmod off the entry);
 *   `changes` is the full list of commits that changed that page's own content.
 */
export async function deriveSitemapDates(routePaths, { stamps = loadStamps(), today = localToday() } = {}) {
  ensureFullHistory();

  const dates = new Map();
  const changes = new Map();

  for (const routePath of routePaths) {
    const sources = contentSources(routePath);
    const live = contentFingerprint(routePath);

    if (!sources || live === null) {
      dates.set(routePath, null);
      changes.set(routePath, []);
      continue;
    }

    const log = git(['log', '--reverse', '--format=%H %cs', '--', ...sources]);
    const commits = log === ''
      ? []
      : log.split('\n').map((line) => {
          const [sha, date] = line.split(' ');
          return { sha, date };
        });

    const points = [];
    let previous = null;
    for (const commit of commits) {
      const fingerprint = await fingerprintAt(commit.sha, routePath);
      if (fingerprint !== null && fingerprint !== previous) points.push({ ...commit });
      previous = fingerprint;
    }

    const last = points.length > 0 ? points[points.length - 1] : null;
    const dirty = last === null || (await fingerprintAt(last.sha, routePath)) !== live;
    dates.set(routePath, applyStamp(resolveDate(last ? last.date : null, dirty, today), stamps.get(routePath)));
    changes.set(routePath, points);
  }

  return { dates, changes };
}
