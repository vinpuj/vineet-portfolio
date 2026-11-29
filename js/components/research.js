import { h } from '../util.js';
import { DOMAINS, OUTLINES } from '../data/research.js';

export function mountResearch(el) {
  el.replaceChildren(
    h(
      'ul',
      { class: 'domains' },
      DOMAINS.map((d) =>
        h(
          'li',
          { class: 'domain' },
          h('h3', { class: 'domain-name' }, d.name),
          h('p', { class: 'domain-scope' }, d.scope),
          h('ul', { class: 'chips', 'aria-label': `${d.name} topics` }, d.questions.map((q) => h('li', { class: 'chip chip-plain' }, q))),
          h('p', { class: 'domain-status' }, 'Outline')
        )
      )
    ),
    h(
      'div',
      { class: 'outlines' },
      h('h3', { class: 'outlines-title' }, 'Write-ups in outline'),
      h(
        'ul',
        { class: 'outline-list' },
        OUTLINES.map((o) => h('li', { class: 'outline' }, h('span', { class: 'outline-title' }, o.title), h('span', { class: 'outline-meta' }, `${o.domain} · Not published`)))
      )
    )
  );
}
