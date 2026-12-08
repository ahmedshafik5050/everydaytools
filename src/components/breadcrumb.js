import { href } from '../data/site-paths.js';

export function renderBreadcrumb(items) {
  const list = items
    .map((item, index) => {
      const isLast = index === items.length - 1;
      if (isLast) return `<li aria-current="page">${item.name}</li>`;
      return `<li><a href="${href(item.path)}">${item.name}</a></li>`;
    })
    .join('\n          ');

  return `<nav class="breadcrumb" aria-label="Breadcrumb">
        <ol>
          ${list}
        </ol>
      </nav>`;
}
