import { getMetadata } from './aem.js';
import { loadFragment } from '../blocks/fragment/fragment.js';

/**
 * Loads the page that holds the menu ("nav") or the "footer".
 * The page's own setting counts first; otherwise the nearest one in the folders above the page,
 * so every language of a site can have its own menu.
 * @param {string} name nav or footer
 * @returns {Promise<Element[]>} the sections of that page, empty when there is none
 */
export async function loadMenuSections(name) {
  const own = getMetadata(name);
  const folders = window.location.pathname.split('/').slice(1, -1);
  const places = own
    ? [new URL(own, window.location).pathname]
    : folders.map((_, i) => `/${folders.slice(0, folders.length - i).join('/')}/${name}`).concat(`/${name}`);
  let fragment = null;
  for (let i = 0; !fragment && i < places.length; i += 1) {
    // eslint-disable-next-line no-await-in-loop
    fragment = await loadFragment(places[i]);
  }
  const sections = fragment ? [...fragment.children] : [];
  sections.forEach((section) => {
    // Icons take the colour of the text next to them; flags keep their own colours.
    section.querySelectorAll('.icon:not([class*="icon-flag-"]) img').forEach((img) => {
      const icon = img.parentElement;
      icon.style.setProperty('--icon', `url("${img.src}")`);
      img.remove();
    });
    // "brand" can be a picture followed by its link: put the picture inside the link.
    const picture = section.querySelector('picture');
    const link = section.querySelector('li a');
    if (section.classList.contains('brand') && picture && link) {
      picture.querySelector('img').alt = link.textContent;
      const holder = picture.closest('p');
      link.replaceChildren(picture);
      holder?.remove();
    }
  });
  return sections;
}

/** Marks the page (or the part of the site) the visitor is on. */
export function markCurrent(root) {
  const { origin, pathname } = window.location;
  root.querySelectorAll('li a[href]').forEach((a) => {
    const url = new URL(a.href);
    if (url.origin !== origin || url.hash || url.pathname === '/') return;
    if (url.pathname === pathname) a.setAttribute('aria-current', 'page');
    else if (pathname.startsWith(`${url.pathname}/`)) a.setAttribute('aria-current', 'true');
  });
}
