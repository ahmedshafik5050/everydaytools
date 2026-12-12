/**
 * The one-line promise about how the site behaves, shown on the home page and
 * on every tool page.
 *
 * Every part of it is a fact about what ships, not a comparison: there is no
 * advertising script in the build (public/ads.txt carries no publisher line
 * and no page loads an ad network), there is no sign-up of any kind, and every
 * calculator is a module that runs on the visitor's own device, so no request
 * carries what they typed. The build test checks that the line appears on the
 * home page and on each tool page, and that no advertising script is present
 * on any generated page.
 *
 * The line says "Lightweight" rather than "fast" on purpose. The byte counts
 * are a property of what ships and hold wherever the page is served: on
 * 12 Dec 2026 the tip page transferred 15 KB in 5 requests, against 291 KB /
 * 26 requests, 324 KB / 18 and 370 KB / 107 for the tip pages of
 * calculator.io, calculator.net and omnicalculator.com. The timings measured
 * the same day (62 ms against 333 ms, 470 ms and 1302 ms) move between runs, a
 * repeat single run put our page at 225 ms, and one host cannot speak for
 * every visitor, so no claim about speed is made. No superlative and no
 * comparison is claimed either: one vantage point cannot support "fastest".
 */
export const TRUST_LINE =
  'Lightweight, free, no ads and no signup: a few small files, and the arithmetic runs in your browser so the numbers you type never leave the page.';

export function renderTrustLine({ variant = '' } = {}) {
  const modifier = variant ? ` trust-line--${variant}` : '';
  return `<p class="trust-line${modifier}">${TRUST_LINE}</p>`;
}
