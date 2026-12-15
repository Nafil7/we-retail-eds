import { loadMenuSections, markCurrent } from '../../scripts/menus.js';

/**
 * Shows the content of the "nav" page. Its sections are known by their style:
 * brand (logo), menu, tools (beside the menu), strip (a line above the menu)
 * and side (a second menu down the side of the page, below the bar).
 * Without styles the usual order counts: brand, menu, tools.
 * @param {Element} block The header block element
 */
export default async function decorate(block) {
  const sections = await loadMenuSections('nav');
  block.textContent = '';
  if (!sections.length) return;

  const names = ['brand', 'menu', 'tools', 'strip', 'side'];
  const styled = sections.some((s) => names.some((c) => s.classList.contains(c)));
  const parts = (name, index) => sections
    .filter((s, i) => (styled ? s.classList.contains(name) : i === index));

  const strip = parts('strip', -1);
  if (strip.length) {
    const line = document.createElement('div');
    line.className = 'header-strip';
    line.append(...strip);
    block.append(line);
  }

  const main = document.createElement('div');
  main.className = 'header-main';
  const nav = document.createElement('nav');
  nav.className = 'header-nav';
  nav.id = 'nav';
  nav.setAttribute('aria-label', 'Main menu');
  nav.append(...parts('brand', 0));
  main.append(nav);
  block.append(main);

  const menu = parts('menu', 1);
  if (menu.length) {
    const holder = document.createElement('div');
    holder.className = 'header-menu';
    holder.id = 'nav-menu';
    holder.append(...menu);
    const toggle = document.createElement('button');
    toggle.type = 'button';
    toggle.className = 'header-toggle';
    toggle.setAttribute('aria-controls', holder.id);
    toggle.append(document.createElement('span'));
    const setOpen = (open) => {
      toggle.setAttribute('aria-expanded', open);
      toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    };
    setOpen(false);
    toggle.addEventListener('click', () => setOpen(toggle.getAttribute('aria-expanded') !== 'true'));
    nav.addEventListener('keydown', (e) => {
      if (e.key !== 'Escape') return;
      if (toggle.getAttribute('aria-expanded') === 'true') {
        setOpen(false);
        toggle.focus();
      } else document.activeElement.blur(); // closes the list below a menu entry
    });
    nav.append(toggle, holder);
  }

  const tools = parts('tools', 2);
  if (tools.length) {
    const holder = document.createElement('div');
    holder.className = 'header-tools';
    holder.append(...tools);
    main.append(holder);
  }
  const side = parts('side', -1);
  if (side.length) {
    const aside = document.createElement('nav');
    aside.className = 'header-side';
    aside.setAttribute('aria-label', 'Side menu');
    aside.append(...side);
    block.append(aside);
    // On small screens the side menu is part of the menu that opens with the button.
    const holder = nav.querySelector('.header-menu');
    if (holder) {
      const copy = aside.cloneNode(true);
      copy.className = 'header-side-copy';
      copy.removeAttribute('aria-label');
      holder.append(copy);
    }
    markCurrent(aside);
  }
  // A site whose menu stands down the side of the page says so in its theme file.
  if (getComputedStyle(document.documentElement).getPropertyValue('--header-layout').trim() === 'side') block.classList.add('side');
  markCurrent(nav);
}
