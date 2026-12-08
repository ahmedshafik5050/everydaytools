export function initNav() {
  const toggle = document.querySelector('[data-nav-toggle]');
  const list = document.querySelector('[data-nav-list]');
  if (!toggle || !list) return;

  const isSmall = () => window.matchMedia('(max-width: 639px)').matches;

  const setOpen = (open) => {
    list.dataset.collapsed = open ? 'false' : 'true';
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  };

  if (isSmall()) setOpen(false);

  toggle.addEventListener('click', () => {
    setOpen(list.dataset.collapsed === 'true');
  });

  list.addEventListener('click', (event) => {
    if (isSmall() && event.target.closest('a')) setOpen(false);
  });

  window.addEventListener('resize', () => {
    if (!isSmall()) {
      list.dataset.collapsed = 'false';
      toggle.setAttribute('aria-expanded', 'false');
    }
  });
}
