import { h } from '../util.js';
import { LAB } from '../data/lab.js';

function lanes(d) {
  return h(
    'div',
    { class: 'dg-lanes', role: 'group', 'aria-label': d.label },
    d.lanes.map((lane) =>
      h('div', { class: 'dg-lane' }, h('span', { class: 'dg-lane-name' }, lane.name), h('ul', { class: 'dg-row' }, lane.items.map((i) => h('li', { class: 'dg-box' }, i))))
    )
  );
}

function pipeline(d) {
  return h(
    'ol',
    { class: 'dg-pipe', 'aria-label': d.label },
    d.steps.map((s) => h('li', { class: 'dg-step' }, h('span', { class: 'dg-box' }, h('strong', {}, s.label), h('small', {}, s.sub))))
  );
}

function formula(d) {
  return h(
    'div',
    { class: 'dg-formula', role: 'group', 'aria-label': d.label },
    h('span', { class: 'dg-lhs' }, d.lhs, ' ='),
    h(
      'div',
      { class: 'dg-frac' },
      h('div', { class: 'dg-num' }, d.terms.map((t, i) => [i > 0 && h('span', { class: 'dg-op', 'aria-hidden': 'true' }, '+'), h('span', { class: 'dg-box' }, t)])),
      h('div', { class: 'dg-div' }, h('span', { class: 'dg-box' }, d.divisor))
    )
  );
}

const diagram = (d) => ({ lanes, pipeline, formula })[d.type](d);

export function mountLab(el) {
  el.replaceChildren(
    ...LAB.map((x, i) =>
      h(
        'article',
        { class: 'lab-item', 'aria-labelledby': `lab-${x.id}` },
        h(
          'div',
          { class: 'lab-text' },
          h('p', { class: 'lab-index' }, String(i + 1).padStart(2, '0'), h('span', { class: 'badge badge-concept' }, 'Conceptual')),
          h('h3', { id: `lab-${x.id}`, class: 'lab-title' }, x.title),
          h('p', { class: 'lab-thesis' }, x.thesis),
          h('ul', { class: 'plain-list' }, x.considerations.map((c) => h('li', {}, c))),
          h('p', { class: 'lab-question' }, h('span', { class: 'lab-q-label' }, 'Open question'), x.question)
        ),
        h('div', { class: 'lab-diagram' }, diagram(x.diagram))
      )
    )
  );
}
