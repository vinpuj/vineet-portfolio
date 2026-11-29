import { h } from '../util.js';
import { CAREER } from '../data/career.js';
import { SYSTEMS } from '../data/systems.js';

const systemName = (id) => SYSTEMS.find((x) => x.id === id)?.name ?? id;

function openSystem(id) {
  document.dispatchEvent(new CustomEvent('select-system', { detail: id }));
  document.getElementById('systems').scrollIntoView({ behavior: 'auto' });
}

export function mountCareer(el) {
  el.replaceChildren(
    h(
      'ol',
      { class: 'stages' },
      CAREER.map((s, i) =>
        h(
          'li',
          { class: s.current ? 'stage is-current' : 'stage' },
          h('p', { class: 'stage-index' }, `Stage ${i + 1}`, s.current && h('span', { class: 'stage-now' }, 'Current')),
          h('h3', { class: 'stage-name' }, s.stage),
          h('p', { class: 'stage-meta' }, `${s.org} · ${s.period}`),
          h('ul', { class: 'plain-list' }, s.points.map((p) => h('li', {}, p))),
          h('button', { type: 'button', class: 'link-button', 'aria-label': `View the system: ${systemName(s.system)}`, onClick: () => openSystem(s.system) }, 'View the system')
        )
      )
    )
  );
}
