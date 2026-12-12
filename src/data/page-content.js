/**
 * What counts as a page's own content, for the sitemap's lastmod.
 *
 * The rule this file implements: a page's date moves when that page's own copy
 * or behaviour changes, and it does not move for a change to the shared chrome.
 * The header, the footer, the breadcrumb and the positioning line are
 * deliberately absent here, so adding the positioning line to every page moved
 * no page's date, and a change to one tool's copy moves only that tool's page.
 *
 * A shared change that really does matter to a URL, such as adding important
 * navigation links, is a deliberate decision: the affected pages are stamped
 * with the new date by hand (scripts/stamp-sitemap-dates.mjs). Nothing here
 * infers that, and nothing here reads the generated HTML.
 *
 * Node only: the generator and the tests use it, the browser never does.
 */
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';

// Namespace imports on purpose: the analytics variants of the about page and
// the privacy policy are read defensively, so this module still loads against an
// older checkout of the site (the date walk in the tests runs it over history).
import * as siteData from './tools.js';
import * as pageData from './pages.js';

const TOOLS = siteData.TOOLS;

const root = new URL('../../', import.meta.url);

function moduleSource(relativePath) {
  return readFileSync(new URL(relativePath, root), 'utf8');
}

// A static page's own content is the copy it renders. The two variants of the
// about page and the privacy policy are both included, because either one can
// be the page that ships.
const STATIC_PAGE_CONTENT = {
  '/about/': () => [pageData.ABOUT, pageData.ABOUT_WITH_ANALYTICS],
  '/contact/': () => [pageData.CONTACT],
  '/privacy-policy/': () => [pageData.PRIVACY, pageData.PRIVACY_WITHOUT_ANALYTICS],
  '/terms-of-use/': () => [pageData.TERMS],
  '/disclaimer/': () => [pageData.DISCLAIMER],
};

function toolFor(routePath) {
  return TOOLS.find((entry) => `/tools/${entry.slug}/` === routePath) || null;
}

function moduleName(tool) {
  return tool.id.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`);
}

/**
 * The files whose change could change this page's own content.
 *
 * This is what the date walk uses to find the commits worth comparing, so it has
 * to name every file that feeds the page's content and nothing shared. A file
 * missing from this list makes the page look older than it is; a shared file
 * added to it would move every page at once.
 *
 * @param {string} routePath the route as it appears in the sitemap
 * @returns {string[]|null} null when the route has no content of its own
 */
export function contentSources(routePath) {
  if (routePath === '/') return ['src/data/pages.js'];

  const tool = toolFor(routePath);
  if (tool) {
    const name = moduleName(tool);
    return [
      'src/data/tools.js',
      `src/data/tools/${name}.js`,
      `src/tools/${name}.js`,
      `src/ui/${name}.js`,
    ];
  }

  return STATIC_PAGE_CONTENT[routePath] ? ['src/data/pages.js'] : null;
}

/**
 * The text whose change should move a page's date.
 *
 * A tool page owns its copy, its calculation and the code that renders its
 * result, so all three are here. The home page owns its own copy; the tool
 * cards it shows are the tools' copy, which belongs to the tool pages.
 *
 * @param {string} routePath the route as it appears in the sitemap, e.g. '/about/'
 * @returns {string|null} null when the route has no content of its own to date
 */
export function pageContent(routePath) {
  if (routePath === '/') return JSON.stringify(pageData.HOME);

  const tool = toolFor(routePath);
  if (tool) {
    const name = moduleName(tool);
    return [
      JSON.stringify(tool),
      moduleSource(`src/tools/${name}.js`),
      moduleSource(`src/ui/${name}.js`),
    ].join('\n\n');
  }

  const staticContent = STATIC_PAGE_CONTENT[routePath];
  return staticContent ? JSON.stringify(staticContent()) : null;
}

/** A stable fingerprint of one page's own content, or null when it has none. */
export function contentFingerprint(routePath) {
  const content = pageContent(routePath);
  if (content === null) return null;
  return `sha256-${createHash('sha256').update(content).digest('hex')}`;
}
