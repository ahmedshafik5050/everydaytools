import { href } from '../data/site-paths.js';
import { icon } from './icons.js';

export function renderToolCard(tool) {
  return `<article class="card" data-tool-card data-keywords="${tool.name.toLowerCase()} ${tool.keywords}">
          <span class="card__icon">${icon(tool.icon, { size: 22 })}</span>
          <h3 class="card__title"><a href="${href(`tools/${tool.slug}/`)}">${tool.name}</a></h3>
          <p class="card__text">${tool.lead}</p>
          <a class="btn btn--secondary btn--small card__action" href="${href(`tools/${tool.slug}/`)}">Use tool</a>
        </article>`;
}

export function renderToolGrid(tools) {
  return `<div class="grid" data-tool-grid>
        ${tools.map(renderToolCard).join('\n        ')}
      </div>`;
}
