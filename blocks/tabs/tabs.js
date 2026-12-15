let count = 0;

/**
 * Tabs: every row is one tab, with its name in the first cell and its content in the second.
 * @param {Element} block The tabs block element
 */
export default function decorate(block) {
  count += 1;
  const list = document.createElement('div');
  list.className = 'tabs-list';
  list.setAttribute('role', 'tablist');
  const buttons = [];
  const panels = [];

  const select = (index, focus = false) => {
    buttons.forEach((button, i) => {
      button.setAttribute('aria-selected', i === index);
      button.tabIndex = i === index ? 0 : -1;
      panels[i].hidden = i !== index;
    });
    if (focus) buttons[index].focus();
  };

  [...block.children].forEach((row, i) => {
    const [name, content] = row.children;
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'tabs-tab';
    button.id = `tabs-${count}-tab-${i}`;
    button.setAttribute('role', 'tab');
    button.setAttribute('aria-controls', `tabs-${count}-panel-${i}`);
    button.textContent = name ? name.textContent.trim() : `${i + 1}`;
    button.addEventListener('click', () => select(i));
    buttons.push(button);
    list.append(button);

    row.className = 'tabs-panel';
    row.id = `tabs-${count}-panel-${i}`;
    row.setAttribute('role', 'tabpanel');
    row.setAttribute('aria-labelledby', button.id);
    if (name && content) name.remove();
    panels.push(row);
  });

  list.addEventListener('keydown', (e) => {
    const now = buttons.indexOf(document.activeElement);
    if (now < 0) return;
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (step) select((now + step + buttons.length) % buttons.length, true);
    if (e.key === 'Home') select(0, true);
    if (e.key === 'End') select(buttons.length - 1, true);
  });

  block.prepend(list);
  if (buttons.length) select(0);
}
