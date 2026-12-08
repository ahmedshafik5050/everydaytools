import { ValidationError } from '../utils/validation.js';
import { clearPanel, renderError, renderResult } from './result-panel.js';

const COPY_LABEL = 'Copy result';
const COPIED_LABEL = 'Copied';

async function copyText(text, button) {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    // Clipboard access can be blocked; fall back to a hidden selection.
    const helper = document.createElement('textarea');
    helper.value = text;
    helper.setAttribute('readonly', '');
    helper.style.position = 'fixed';
    helper.style.opacity = '0';
    document.body.append(helper);
    helper.select();
    document.execCommand('copy');
    helper.remove();
  }
  button.textContent = COPIED_LABEL;
  window.setTimeout(() => {
    button.textContent = COPY_LABEL;
  }, 1500);
}

/**
 * Wire one calculator form to its pure calculation module.
 * @param {object} options
 * @param {string} options.id value of the form's data-tool attribute
 * @param {(values: Record<string,string>) => object} options.compute
 * @param {(result: object) => {headline: string, rows: Array, table?: object, note?: string}} options.build
 * @param {boolean} [options.live] recompute on every keystroke
 */
export function initTool({ id, compute, build, live = false }) {
  const form = document.querySelector(`form[data-tool="${id}"]`);
  if (!form) return;

  const output = form.querySelector('[data-output]');
  if (!output) return;

  const run = () => {
    const values = {};
    Array.from(form.elements).forEach((field) => {
      if (field.name) values[field.name] = field.value;
    });

    try {
      const result = compute(values);
      renderResult(output, build(result));
    } catch (error) {
      if (error instanceof ValidationError || error instanceof Error) {
        renderError(output, error.message);
        return;
      }
      renderError(output, 'Something went wrong with that calculation.');
    }
  };

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    run();
  });

  form.addEventListener('reset', () => {
    window.setTimeout(() => {
      clearPanel(output);
      if (live) run();
    }, 0);
  });

  if (live) {
    form.addEventListener('input', run);
  }

  const copyButton = output.querySelector('[data-copy]');
  if (copyButton) {
    copyButton.addEventListener('click', () => {
      const text = copyButton.dataset.copyText || '';
      if (text) copyText(text, copyButton);
    });
  }
}
