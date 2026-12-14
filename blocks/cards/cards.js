import { createOptimizedPicture } from '../../scripts/aem.js';
import { moveInstrumentation } from '../../scripts/scripts.js';

/** Option "slideshow": one card at a time, with dots to choose. */
function addDots(block, ul) {
  const dots = document.createElement('div');
  dots.className = 'cards-dots';
  [...ul.children].forEach((li, i) => {
    const dot = document.createElement('button');
    dot.type = 'button';
    dot.setAttribute('aria-label', `${i + 1} / ${ul.children.length}`);
    dot.setAttribute('aria-current', String(i === 0));
    dot.addEventListener('click', () => ul.scrollTo({ left: li.offsetLeft - ul.offsetLeft, behavior: 'smooth' }));
    dots.append(dot);
  });
  ul.tabIndex = 0;
  ul.addEventListener('scroll', () => {
    const now = Math.round(ul.scrollLeft / ul.clientWidth);
    [...dots.children].forEach((dot, i) => dot.setAttribute('aria-current', String(i === now)));
  }, { passive: true });
  block.append(dots);
}

export default function decorate(block) {
  /* change to ul, li */
  const ul = document.createElement('ul');
  [...block.children].forEach((row) => {
    const li = document.createElement('li');
    moveInstrumentation(row, li);
    while (row.firstElementChild) li.append(row.firstElementChild);
    [...li.children].forEach((div) => {
      if (div.children.length === 1 && div.querySelector('picture')) div.className = 'cards-card-image';
      else div.className = 'cards-card-body';
    });
    /* the source site keeps the publish date in the page but does not show it */
    li.querySelectorAll('.cards-card-body p').forEach((p) => {
      if (/^\d{4}-\d{2}-\d{2}$/.test(p.textContent.trim())) p.className = 'cards-card-date';
    });
    ul.append(li);
  });
  ul.querySelectorAll('picture > img').forEach((img) => {
    const optimizedPic = createOptimizedPicture(img.src, img.alt, false, [{ width: '750' }]);
    moveInstrumentation(img, optimizedPic.querySelector('img'));
    img.closest('picture').replaceWith(optimizedPic);
  });
  block.replaceChildren(ul);
  if (block.classList.contains('slideshow')) addDots(block, ul);
}
