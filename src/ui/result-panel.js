/**
 * Shared rendering for calculator results. All values go in through
 * textContent, never innerHTML, so nothing typed by a visitor can become markup.
 */
export function resultToText({ headline, rows = [] }) {
  const lines = [headline, ...rows.map((row) => `${row.label}: ${row.value}`)];
  return lines.filter(Boolean).join('\n');
}

export function renderResult(root, { headline, rows = [], table = null, note = '' }) {
  const box = root.querySelector('[data-result]');
  const errorEl = root.querySelector('[data-error]');
  const headlineEl = root.querySelector('[data-headline]');
  const rowsEl = root.querySelector('[data-rows]');
  const tableEl = root.querySelector('[data-table]');
  const noteEl = root.querySelector('[data-result-note]');
  const copyButton = root.querySelector('[data-copy]');

  if (!box || !headlineEl || !rowsEl) return;

  headlineEl.textContent = headline;
  rowsEl.textContent = '';

  rows.forEach((row) => {
    const wrapper = document.createElement('div');
    wrapper.className = 'result__row';
    const dt = document.createElement('dt');
    dt.textContent = row.label;
    const dd = document.createElement('dd');
    dd.textContent = row.value;
    wrapper.append(dt, dd);
    rowsEl.append(wrapper);
  });

  if (tableEl) {
    tableEl.textContent = '';
    if (table) {
      const caption = document.createElement('caption');
      caption.textContent = table.caption;
      const thead = document.createElement('thead');
      const headRow = document.createElement('tr');
      table.head.forEach((label) => {
        const th = document.createElement('th');
        th.scope = 'col';
        th.textContent = label;
        headRow.append(th);
      });
      thead.append(headRow);

      const tbody = document.createElement('tbody');
      table.rows.forEach((cells) => {
        const tr = document.createElement('tr');
        cells.forEach((cell) => {
          const td = document.createElement('td');
          td.textContent = cell;
          tr.append(td);
        });
        tbody.append(tr);
      });

      const tableNode = document.createElement('table');
      tableNode.append(caption, thead, tbody);
      const wrap = document.createElement('div');
      wrap.className = 'table-wrap';
      wrap.append(tableNode);
      tableEl.append(wrap);
    }
  }

  if (noteEl) {
    noteEl.textContent = note;
    noteEl.hidden = note === '';
  }

  if (errorEl) {
    errorEl.textContent = '';
    errorEl.hidden = true;
  }

  box.hidden = false;
  if (copyButton) {
    copyButton.disabled = false;
    copyButton.dataset.copyText = resultToText({ headline, rows });
  }
}

export function renderError(root, message) {
  const box = root.querySelector('[data-result]');
  const error = root.querySelector('[data-error]');
  if (box) box.hidden = true;
  if (error) {
    error.textContent = message;
    error.hidden = false;
  }
}

export function clearPanel(root) {
  const box = root.querySelector('[data-result]');
  const error = root.querySelector('[data-error]');
  const tableEl = root.querySelector('[data-table]');
  if (box) box.hidden = true;
  if (error) {
    error.textContent = '';
    error.hidden = true;
  }
  if (tableEl) tableEl.textContent = '';
}
