/**
 * URL helpers used by the page generator (Node only).
 * BASE mirrors the Vite base path so links work on a GitHub Pages project
 * site, a user site or a custom domain without editing every page.
 */
export const BASE = (process.env.BASE || '/everydaytools/').replace(/\/*$/, '/');

export function href(pathname = '/') {
  const clean = pathname.replace(/^\/+/, '');
  return `${BASE}${clean}`;
}

export function canonical(siteUrl, pathname = '/') {
  const root = siteUrl.replace(/\/+$/, '');
  const clean = pathname.replace(/^\/+/, '');
  return clean === '' ? `${root}/` : `${root}/${clean}`;
}
