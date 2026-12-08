/**
 * Client-side filter for the tool grid. Runs in the browser only.
 * Cards are static HTML, so filtering never hides a page from a crawler.
 */
export function initSearch({ inputSelector = '[data-search-input]', gridSelector = '[data-tool-grid]', statusSelector = '[data-search-status]' } = {}) {
  const input = document.querySelector(inputSelector);
  const grid = document.querySelector(gridSelector);
  const status = document.querySelector(statusSelector);
  if (!input || !grid) return;

  const cards = Array.from(grid.querySelectorAll('[data-tool-card]'));
  const total = cards.length;

  const apply = () => {
    const query = input.value.trim().toLowerCase();
    let shown = 0;

    cards.forEach((card) => {
      const haystack = `${card.textContent} ${card.dataset.keywords || ''}`.toLowerCase();
      const match = query === '' || haystack.includes(query);
      card.hidden = !match;
      if (match) shown += 1;
    });

    if (!status) return;
    if (query === '') {
      status.textContent = `Showing all ${total} tools.`;
    } else if (shown === 0) {
      status.textContent = `No tool matches "${input.value.trim()}". Try a shorter word.`;
    } else {
      status.textContent = `Showing ${shown} of ${total} tools.`;
    }
  };

  input.addEventListener('input', apply);
  input.addEventListener('search', apply);
  apply();
}
