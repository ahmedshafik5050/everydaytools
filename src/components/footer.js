import { href } from '../data/site-paths.js';
import { TOOLS, SITE } from '../data/tools.js';

export function renderFooter() {
  const toolLinks = TOOLS.map(
    (tool) => `<li><a href="${href(`tools/${tool.slug}/`)}">${tool.name}</a></li>`,
  ).join('\n            ');

  return `<footer class="site-footer">
      <div class="container">
        <div class="site-footer__grid">
          <div>
            <p class="brand"><span class="brand__mark" aria-hidden="true">ET</span><span>${SITE.name}</span></p>
            <p style="margin-top: var(--space-3); max-width: 24rem;">
              Free calculators for everyday sums. Everything runs in your browser, with no account and no charge.
            </p>
          </div>
          <div>
            <h2>Tools</h2>
            <ul>
            ${toolLinks}
            </ul>
          </div>
          <div>
            <h2>Site</h2>
            <ul>
              <li><a href="${href('about/')}">About</a></li>
              <li><a href="${href('contact/')}">Contact</a></li>
              <li><a href="${href('privacy-policy/')}">Privacy policy</a></li>
              <li><a href="${href('terms-of-use/')}">Terms of use</a></li>
              <li><a href="${href('disclaimer/')}">Disclaimer</a></li>
            </ul>
          </div>
        </div>
        <div class="site-footer__bottom">
          <p>&copy; ${SITE.launchYear} ${SITE.name}. Free to use, no account needed.</p>
          <p>Results are estimates. Check anything that affects money or a deadline.</p>
        </div>
      </div>
    </footer>`;
}
