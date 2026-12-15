import { loadMenuSections, markCurrent } from '../../scripts/menus.js';

/**
 * Shows the content of the "footer" page. Every section is a row;
 * a section with the style "beside" stands next to the one before it.
 * @param {Element} block The footer block element
 */
export default async function decorate(block) {
  const sections = await loadMenuSections('footer');
  block.textContent = '';
  // A site without a footer page shows no footer at all, not an empty strip.
  if (!sections.length) {
    block.closest('footer')?.setAttribute('hidden', '');
    return;
  }
  let row;
  sections.forEach((section) => {
    if (!row || !section.classList.contains('beside')) {
      row = document.createElement('div');
      row.className = 'footer-row';
      block.append(row);
    }
    row.append(section);
  });
  markCurrent(block);
}
