/**
 * Main menu pages, shared by the header and the footer.
 * Paths are the public ones that paths.json maps to /content/we-retail/us/en.
 */
export const NAV_ITEMS = [
  ['Experience', '/experience'],
  ['Men', '/men'],
  ['Women', '/women'],
  ['Equipment', '/equipment'],
  ['About Us', '/about-us'],
  ['Products', '/products'],
  ['Community', '/community'],
];

/**
 * Builds the menu list and marks the section the visitor is in.
 * @param {string} className class for the list
 * @returns {HTMLUListElement}
 */
export function buildNavList(className) {
  const ul = document.createElement('ul');
  ul.className = className;
  const { pathname } = window.location;
  NAV_ITEMS.forEach(([label, path]) => {
    const li = document.createElement('li');
    const a = document.createElement('a');
    a.href = path;
    a.textContent = label;
    if (pathname === path) a.setAttribute('aria-current', 'page');
    else if (pathname.startsWith(`${path}/`)) a.setAttribute('aria-current', 'true');
    li.append(a);
    ul.append(li);
  });
  return ul;
}
