import { NOT_FOUND } from '../data/pages.js';
import { TOOLS } from '../data/tools.js';
import { renderToolGrid } from '../components/tool-card.js';

export function renderNotFoundPage() {
  return `<main id="main">
      <div class="container container--prose">
        <div class="page-header">
          <h1 style="font-size: var(--fs-700); letter-spacing: -0.02em;">${NOT_FOUND.h1}</h1>
          <p class="page-header__lead">${NOT_FOUND.lead}</p>
        </div>
      </div>
      <div class="container">
        <h2 class="section__title" id="tools-heading">Try one of the tools instead</h2>
        <div style="margin-top: var(--space-5);">
          ${renderToolGrid(TOOLS)}
        </div>
      </div>
    </main>`;
}
