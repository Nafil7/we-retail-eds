import { buildNavList } from '../../scripts/site-nav.js';

/**
 * We.Retail header: a thin strip with the account links,
 * and the main menu that floats over the page banner.
 * @param {Element} block The header block element
 */
export default function decorate(block) {
  block.innerHTML = `
    <div class="header-strip">
      <span class="header-language"><img src="${window.hlx.codeBasePath}/icons/flag-us.svg" alt="United States" width="16" height="9"> EN</span>
      <ul class="header-account">
        <li><a href="/user/account">Account</a></li>
        <li><a href="/user/profile">Profile</a></li>
        <li><a href="/user/wishlist"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentcolor" stroke-width="2.5" d="M12 20.5 3.6 12a5.2 5.2 0 0 1 7.4-7.3l1 1 1-1a5.2 5.2 0 0 1 7.4 7.3z"/></svg>Wishlist</a></li>
        <li><a href="/user/cart"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentcolor" d="M1 3h4l1 3h17l-3 10H8L4 5H1zm8 15a2 2 0 1 1 0 4 2 2 0 0 1 0-4m9 0a2 2 0 1 1 0 4 2 2 0 0 1 0-4"/></svg>My Cart</a></li>
      </ul>
    </div>
    <div class="header-main">
      <nav class="header-nav" id="nav" aria-label="Main menu">
        <a class="header-logo" href="/" aria-label="We.Retail home">WE.<strong>RETAIL</strong></a>
        <button type="button" class="header-toggle" aria-controls="nav-menu" aria-expanded="false" aria-label="Open menu"><span></span></button>
      </nav>
      <a class="header-search" href="/search" aria-label="Search"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentcolor" stroke-width="3" d="M10 3a7 7 0 1 1 0 14 7 7 0 0 1 0-14m5 12 7 7"/></svg></a>
    </div>`;

  const nav = block.querySelector('.header-nav');
  const menu = buildNavList('header-menu');
  menu.id = 'nav-menu';
  nav.append(menu);

  const toggle = block.querySelector('.header-toggle');
  const setOpen = (open) => {
    toggle.setAttribute('aria-expanded', open);
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  };
  toggle.addEventListener('click', () => setOpen(toggle.getAttribute('aria-expanded') !== 'true'));
  nav.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
      setOpen(false);
      toggle.focus();
    }
  });
}
