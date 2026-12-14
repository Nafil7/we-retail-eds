import { buildNavList } from '../../scripts/site-nav.js';

/**
 * We.Retail footer: logo, main menu, copyright and a back-to-top button.
 * @param {Element} block The footer block element
 */
export default function decorate(block) {
  block.innerHTML = `
    <div class="footer-top">
      <a class="footer-logo" href="/" aria-label="We.Retail home">WE.<strong>RETAIL</strong></a>
    </div>
    <div class="footer-legal">
      <p>&copy; ${new Date().getFullYear()} All rights reserved</p>
      <p>Terms of use &amp; privacy policy</p>
    </div>
    <button type="button" class="footer-to-top"><span>Ride to the top</span><span aria-hidden="true">&uarr;</span></button>`;
  block.querySelector('.footer-top').append(buildNavList('footer-menu'));
  block.querySelector('.footer-to-top').addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}
