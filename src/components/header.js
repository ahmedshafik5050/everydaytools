import { href } from '../data/site-paths.js';
import { icon } from './icons.js';

const NAV = [
  { label: 'Home', path: '/', match: '/' },
  { label: 'All tools', path: '/#tools', match: null },
  { label: 'About', path: '/about/', match: '/about/' },
  { label: 'Contact', path: '/contact/', match: '/contact/' },
];

export function renderHeader({ currentPath = '/' } = {}) {
  const items = NAV.map((item) => {
    const current = item.match && item.match === currentPath ? ' aria-current="page"' : '';
    return `<li><a class="site-nav__link" href="${href(item.path)}"${current}>${item.label}</a></li>`;
  }).join('\n            ');

  return `<a class="skip-link" href="#main">Skip to content</a>
    <header class="site-header">
      <div class="site-header__inner">
        <a class="brand" href="${href('/')}">
          <span class="brand__mark" aria-hidden="true">ET</span>
          <span>EverydayTools</span>
        </a>
        <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="site-nav" aria-label="Open menu" data-nav-toggle>
          ${icon('menu', { size: 20 })}
        </button>
        <nav class="site-nav" id="site-nav" aria-label="Main">
          <ul class="site-nav__list" data-nav-list data-collapsed="false">
            ${items}
          </ul>
        </nav>
        <button class="theme-toggle" type="button" data-theme-toggle aria-label="Switch colour theme" title="Switch colour theme">
          <span class="theme-toggle__icon theme-toggle__icon--light" aria-hidden="true">${icon('moon', { size: 18 })}</span>
          <span class="theme-toggle__icon theme-toggle__icon--dark" aria-hidden="true">${icon('sun', { size: 18 })}</span>
        </button>
      </div>
    </header>`;
}
