import { HOME } from '../data/pages.js';
import { TOOLS } from '../data/tools.js';
import { renderToolGrid } from '../components/tool-card.js';
import { renderTrustLine } from '../components/trust-line.js';
import { icon } from '../components/icons.js';

export function renderHomePage() {
  const why = HOME.why.items
    .map(
      (item) => `<div class="card">
            <h3 class="card__title">${item.title}</h3>
            <p class="card__text">${item.text}</p>
          </div>`,
    )
    .join('\n          ');

  const faq = HOME.faq.items
    .map(
      (item) => `<div class="faq__item">
            <h3 class="faq__q">${item.q}</h3>
            <p class="faq__a">${item.a}</p>
          </div>`,
    )
    .join('\n          ');

  return `<main id="main">
      <section class="hero">
        <div class="container hero__inner">
          <h1>${HOME.h1}</h1>
          <p class="hero__lead">${HOME.lead}</p>
          <div class="hero__search">
            <label class="search" for="tool-search">
              <span class="visually-hidden">${HOME.searchLabel}</span>
              ${icon('search', { size: 18, className: 'search__icon' })}
              <input class="search__input" id="tool-search" type="search" placeholder="${HOME.searchPlaceholder}" autocomplete="off" data-search-input>
            </label>
            <p class="search__status" role="status" data-search-status>${HOME.searchStatusAll}</p>
          </div>
          ${renderTrustLine({ variant: 'hero' })}
        </div>
      </section>

      <section class="section" id="tools" aria-labelledby="tools-heading">
        <div class="container">
          <h2 id="tools-heading" class="section__title">All tools</h2>
          <p class="page-header__lead" style="margin-bottom: var(--space-5);">Seven calculators, one job each, all free.</p>
          ${renderToolGrid(TOOLS)}
        </div>
      </section>

      <section class="section section--alt" aria-labelledby="why-heading">
        <div class="container">
          <h2 id="why-heading" class="section__title">${HOME.why.title}</h2>
          <div class="grid" style="margin-top: var(--space-5);">
          ${why}
          </div>
        </div>
      </section>

      <section class="section" aria-labelledby="faq-heading">
        <div class="container container--prose">
          <h2 id="faq-heading" class="section__title">${HOME.faq.title}</h2>
          <div class="faq" style="margin-top: var(--space-5);">
          ${faq}
          </div>
        </div>
      </section>
    </main>`;
}
