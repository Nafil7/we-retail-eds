/**
 * Marks the picture and the text so the text can sit on top of the picture.
 * Rows are kept in place, so the Universal Editor can still edit them.
 * @param {Element} block The hero block element
 */
export default function decorate(block) {
  [...block.children].forEach((row) => {
    const isImage = row.querySelector('picture, img') && !row.textContent.trim();
    row.className = isImage ? 'hero-image' : 'hero-content';
  });
}
