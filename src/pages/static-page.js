import { renderBreadcrumb } from '../components/breadcrumb.js';

export function renderStaticPage(page) {
  const blocks = page.blocks
    .map(
      (block) => `<section>
            <h2>${block.heading}</h2>
            ${block.paragraphs.map((paragraph) => `<p>${paragraph}</p>`).join('\n            ')}
          </section>`,
    )
    .join('\n          ');

  return `<main id="main">
      <div class="container container--prose">
        <div class="page-header">
          ${renderBreadcrumb([
            { name: 'Home', path: '/' },
            { name: page.h1, path: `/${page.path}/` },
          ])}
          <h1 style="margin-top: var(--space-3); font-size: var(--fs-700); letter-spacing: -0.02em;">${page.h1}</h1>
          <p class="page-header__lead">${page.lead}</p>
        </div>
        <div class="prose stack">
          ${blocks}
        </div>
      </div>
    </main>`;
}
