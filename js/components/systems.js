import { h } from '../util.js';
import { SYSTEMS } from '../data/systems.js';
import { createTabs } from './tabs.js';

const field = (label, ...body) => h('div', { class: 'field' }, h('h4', { class: 'field-label' }, label), ...body);
const list = (items) => h('ul', { class: 'plain-list' }, items.map((t) => h('li', {}, t)));

function stack(layers) {
  return h(
    'ol',
    { class: 'stack', 'aria-label': 'Architecture, top to bottom' },
    layers.map((l) =>
      h('li', { class: 'stack-layer' }, h('span', { class: 'stack-name' }, l.layer), h('span', { class: 'stack-items' }, l.items.map((i) => h('span', { class: 'chip' }, i))))
    )
  );
}

function outcomes(items) {
  return h(
    'ul',
    { class: 'outcomes' },
    items.map((o) => h('li', { class: o.metric ? 'outcome has-metric' : 'outcome' }, o.metric && h('strong', { class: 'metric' }, o.metric), h('span', {}, o.text)))
  );
}

function evidence(e) {
  return h(
    'figure',
    { class: 'evidence' },
    h('img', { src: e.src, alt: e.alt, width: 1280, height: 800, loading: 'lazy', decoding: 'async' }),
    h('figcaption', {}, e.caption)
  );
}

function panel(s) {
  return h(
    'article',
    { class: 'case' },
    h(
      'header',
      { class: 'case-head' },
      h('div', {}, h('h3', { class: 'case-title' }, s.name), h('p', { class: 'case-meta' }, `${s.org} · ${s.role} · ${s.period}`)),
      h('span', { class: 'badge badge-shipped' }, 'Shipped')
    ),
    h(
      'div',
      { class: 'case-grid' },
      h(
        'div',
        { class: 'case-col' },
        s.users && field('Users', list(s.users)),
        field('Problem', h('p', {}, s.problem)),
        field('Ownership', list(s.ownership))
      ),
      h('div', { class: 'case-col' }, field('Architecture', stack(s.architecture)), field('Capabilities', h('div', { class: 'chips' }, s.capabilities.map((c) => h('span', { class: 'chip chip-plain' }, c)))))
    ),
    h('div', { class: 'case-foot' }, field('Outcomes', outcomes(s.outcomes)), s.evidence && evidence(s.evidence))
  );
}

export function mountSystems(el) {
  const tabs = createTabs({
    label: 'Systems',
    items: SYSTEMS,
    renderTab: (s) => [h('span', { class: 'tab-name' }, s.name), h('span', { class: 'tab-sub' }, `${s.org} · ${s.period}`)],
    renderPanel: panel,
  });
  el.replaceChildren(tabs.el);
  document.addEventListener('select-system', (e) => tabs.selectById(e.detail));
}
