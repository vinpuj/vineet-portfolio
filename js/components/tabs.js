import { h } from '../util.js';

// Accessible tabs following the WAI-ARIA tabs pattern: one tab stop for the list,
// arrow keys move between tabs, Home and End jump to the ends.

let uid = 0;

export function createTabs({ label, items, renderTab, renderPanel, orientation = 'vertical' }) {
  const base = `tabs-${++uid}`;
  const tabs = [];
  const panels = [];

  const list = h('div', { role: 'tablist', 'aria-label': label, 'aria-orientation': orientation, class: 'tablist' });
  const wrap = h('div', { class: 'tabs' }, list);

  items.forEach((item, i) => {
    const tab = h(
      'button',
      {
        type: 'button',
        role: 'tab',
        id: `${base}-tab-${i}`,
        'aria-controls': `${base}-panel-${i}`,
        'aria-selected': 'false',
        tabindex: '-1',
        class: 'tab',
        dataset: { id: item.id },
      },
      renderTab(item, i)
    );
    const panel = h(
      'div',
      { role: 'tabpanel', id: `${base}-panel-${i}`, 'aria-labelledby': tab.id, tabindex: '0', hidden: true, class: 'tabpanel' },
      renderPanel(item, i)
    );
    tab.addEventListener('click', () => select(i));
    tabs.push(tab);
    panels.push(panel);
    list.append(tab);
  });

  const panelWrap = h('div', { class: 'tabpanels' }, ...panels);
  wrap.append(panelWrap);

  function select(index, { focus = false } = {}) {
    tabs.forEach((tab, i) => {
      const on = i === index;
      tab.setAttribute('aria-selected', String(on));
      tab.tabIndex = on ? 0 : -1;
      panels[i].hidden = !on;
    });
    if (focus) tabs[index].focus();
  }

  list.addEventListener('keydown', (e) => {
    const current = tabs.indexOf(document.activeElement);
    if (current < 0) return;
    const next = { ArrowDown: current + 1, ArrowRight: current + 1, ArrowUp: current - 1, ArrowLeft: current - 1, Home: 0, End: tabs.length - 1 }[e.key];
    if (next == null) return;
    e.preventDefault();
    select((next + tabs.length) % tabs.length, { focus: true });
  });

  select(0);
  return { el: wrap, selectById: (id) => select(Math.max(0, items.findIndex((x) => x.id === id))) };
}
