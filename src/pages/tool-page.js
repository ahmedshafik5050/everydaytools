import { TOOL_BY_SLUG } from '../data/tools.js';
import { href } from '../data/site-paths.js';
import { renderBreadcrumb } from '../components/breadcrumb.js';
import { renderTrustLine } from '../components/trust-line.js';

function renderField(field) {
  const id = `field-${field.id}`;
  const help = field.help ? `<p class="field__help" id="${id}-help">${field.help}</p>` : '';
  const describedBy = field.help ? ` aria-describedby="${id}-help"` : '';
  const required = field.optional ? '' : ' required';

  if (field.type === 'select') {
    // Options are either a plain string, used as both value and label, or an
    // object with a value for the form and a label for the visitor.
    const options = field.options
      .map((option) => {
        const value = typeof option === 'string' ? option : option.value;
        const label = typeof option === 'string' ? option : option.label;
        return `<option value="${value}"${value === field.value ? ' selected' : ''}>${label}</option>`;
      })
      .join('');
    return `<div class="field-group">
            <label class="field__label" for="${id}">${field.label}</label>
            <select class="field__control" id="${id}" name="${field.id}"${describedBy}>${options}</select>
            ${help}
          </div>`;
  }

  if (field.type === 'textarea') {
    return `<div class="field-group">
            <label class="field__label" for="${id}">${field.label}</label>
            <textarea class="field__control" id="${id}" name="${field.id}" rows="${field.rows || 10}" placeholder="${field.placeholder || ''}"${describedBy}></textarea>
            ${help}
          </div>`;
  }

  const attrs = [
    `type="${field.type}"`,
    `id="${id}"`,
    `name="${field.id}"`,
    field.placeholder ? `placeholder="${field.placeholder}"` : '',
    field.value !== undefined ? `value="${field.value}"` : '',
    field.step ? `step="${field.step}"` : '',
    field.min !== undefined ? `min="${field.min}"` : '',
    field.max !== undefined ? `max="${field.max}"` : '',
    field.inputmode ? `inputmode="${field.inputmode}"` : '',
    required,
    describedBy,
  ]
    .filter(Boolean)
    .join(' ');

  return `<div class="field-group">
            <label class="field__label" for="${id}">${field.label}</label>
            <input class="field__control" ${attrs}>
            ${help}
          </div>`;
}

function renderCalculator(tool) {
  const fields = tool.fields.map(renderField).join('\n          ');
  const single = tool.fields.length === 1 ? ' calculator__fields--single' : '';

  return `<section class="calculator" aria-labelledby="calculator-heading">
          <h2 class="calculator__title" id="calculator-heading">${tool.calculatorHeading}</h2>
          <form data-tool="${tool.id}" novalidate>
            <div class="calculator__fields${single}">
          ${fields}
            </div>
            <div class="calculator__actions">
              <button class="btn btn--primary" type="submit">${tool.submitLabel}</button>
              <button class="btn btn--secondary" type="reset">Reset</button>
            </div>
            <div class="calculator__output" data-output aria-live="polite">
              <p class="alert alert--error" data-error role="alert" hidden></p>
              <div class="result" data-result hidden>
                <p class="result__title">${tool.resultTitle}</p>
                <p class="result__headline" data-headline></p>
                <dl class="result__rows" data-rows></dl>
                <div data-table></div>
                <p class="alert alert--info" data-result-note hidden></p>
                <div class="result__foot">
                  <button class="btn btn--secondary btn--small" type="button" data-copy>Copy result</button>
                </div>
              </div>
            </div>
          </form>
        </section>`;
}

function renderSeeAlso(tool) {
  if (!tool.seeAlso || tool.seeAlso.length === 0) return '';

  const parts = tool.seeAlso.map((item) => {
    const target =
      item.slug === 'home'
        ? { url: href('/'), label: item.link }
        : { url: href(`tools/${TOOL_BY_SLUG[item.slug].slug}/`), label: item.link };
    return `${item.before}<a href="${target.url}">${target.label}</a>${item.after}`;
  });

  return `<section class="prose" aria-labelledby="see-also-heading">
              <h2 id="see-also-heading">Other tools for the same sums</h2>
              ${parts.map((part) => `<p>${part}</p>`).join('\n              ')}
            </section>`;
}

export function renderToolPage(tool) {
  const explanation = tool.explanation.map((paragraph) => `<p>${paragraph}</p>`).join('\n            ');

  const steps = tool.howTo
    .map((step) => `<li><strong>${step.title}.</strong> ${step.text}</li>`)
    .join('\n            ');

  const formulas = tool.formulas
    .map(
      (formula) =>
        `<p><strong>${formula.label}</strong></p>\n            <code class="formula">${formula.text}</code>`,
    )
    .join('\n            ');

  const variables = tool.variables
    .map(
      (variable) =>
        `<div class="var-list__row">
                <dt class="var-list__term">${variable.symbol}</dt>
                <dd class="var-list__desc">${variable.meaning}</dd>
              </div>`,
    )
    .join('\n              ');

  const examples = tool.examples
    .map(
      (example) => `<div class="example">
                <h3 class="example__title">${example.title}</h3>
                ${example.lines.map((line) => `<p>${line}</p>`).join('\n                ')}
              </div>`,
    )
    .join('\n            ');

  const faqs = tool.faqs
    .map(
      (item) => `<div class="faq__item">
              <h3 class="faq__q">${item.q}</h3>
              <p class="faq__a">${item.a}</p>
            </div>`,
    )
    .join('\n            ');

  const notes = tool.notes.length
    ? `<p class="alert alert--info" style="margin-top: var(--space-4);">${tool.notes.join(' ')}</p>`
    : '';

  const related = tool.related
    .map((slug) => {
      const other = TOOL_BY_SLUG[slug];
      return `<li><a href="${href(`tools/${other.slug}/`)}">${other.name}<span>${other.lead}</span></a></li>`;
    })
    .join('\n            ');

  return `<main id="main">
      <div class="container">
        <div class="page-header">
          ${renderBreadcrumb([
            { name: 'Home', path: '/' },
            { name: 'Tools', path: '/#tools' },
            { name: tool.name, path: `/tools/${tool.slug}/` },
          ])}
          <h1 style="margin-top: var(--space-3); font-size: var(--fs-700); letter-spacing: -0.02em;">${tool.h1}</h1>
          <p class="page-header__lead">${tool.lead}</p>
          ${renderTrustLine()}
        </div>

        <div class="tool-layout">
          <div class="stack stack--loose">
            ${renderCalculator(tool)}

            <section class="prose" aria-labelledby="about-tool-heading">
              <h2 id="about-tool-heading">How the ${tool.name.toLowerCase()} works</h2>
              ${explanation}
            </section>

            <section class="prose" aria-labelledby="how-to-heading">
              <h2 id="how-to-heading">How to use it</h2>
              <ol class="steps">
                ${steps}
              </ol>
            </section>

            <section class="prose" aria-labelledby="formula-heading">
              <h2 id="formula-heading">The formula</h2>
              ${formulas}
              <h3 id="formula-variables-heading">What each part means</h3>
              <dl class="var-list" aria-labelledby="formula-variables-heading">
              ${variables}
              </dl>
            </section>

            <section class="prose" aria-labelledby="examples-heading">
              <h2 id="examples-heading">Worked examples</h2>
              ${examples}
            </section>

            <section class="prose" aria-labelledby="faq-heading">
              <h2 id="faq-heading">Frequently asked questions</h2>
              <div class="faq" style="margin-top: var(--space-3);">
                ${faqs}
              </div>
            </section>

            ${renderSeeAlso(tool)}
          </div>

          <aside class="stack">
            <section class="card" aria-labelledby="related-heading">
              <h2 class="card__title" id="related-heading" style="font-size: var(--fs-400);">Related tools</h2>
              <ul class="related" style="margin-top: var(--space-2);">
                ${related}
              </ul>
            </section>
            <section class="card">
              <h2 class="card__title" style="font-size: var(--fs-400);">Private by design</h2>
              <p class="card__text" style="margin-top: var(--space-2);">
                The calculation runs in your browser. Nothing you type is sent to a server, stored or shared.
              </p>
            </section>
          </aside>
        </div>
        ${notes}
      </div>
    </main>`;
}
