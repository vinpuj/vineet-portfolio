import { h } from '../util.js';
import { ABOUT, CONTACT } from '../data/site.js';
import { phoneGate } from './phone-gate.js';

const COUNT_KEY = 'pm-visit-count';

function visitCount() {
  try {
    const n = parseInt(localStorage.getItem(COUNT_KEY) || '0', 10) + 1;
    localStorage.setItem(COUNT_KEY, String(n));
    return n;
  } catch {
    return 1;
  }
}

// Easter egg kept from the previous site: select the photo to see a visit count
// for 3 seconds. It is a real button with a live region, so keyboard and screen
// reader users can find it too. The count is per browser.
function photo() {
  const visits = visitCount();
  const status = h('span', { class: 'visit-count', role: 'status' });
  let timer;
  const button = h(
    'button',
    {
      type: 'button',
      class: 'photo-button',
      'aria-label': 'Vineet Pujari. Select to show how many times you have visited.',
      onClick: () => {
        status.textContent = visits === 1 ? '1 visit' : `${visits} visits`;
        status.classList.add('visible');
        clearTimeout(timer);
        timer = setTimeout(() => {
          status.classList.remove('visible');
          status.textContent = '';
        }, 3000);
      },
    },
    h('img', { src: 'vineet.jpg', alt: '', width: 640, height: 640, loading: 'lazy', decoding: 'async' })
  );
  return h('div', { class: 'photo' }, button, status);
}

export function mountAbout(el) {
  el.replaceChildren(
    h(
      'div',
      { class: 'about-main' },
      photo(),
      h('div', { class: 'about-text' }, ABOUT.narrative.map((p) => h('p', {}, p)), h('a', { class: 'text-link', href: ABOUT.venture.href, target: '_blank', rel: 'noopener' }, 'Visit Twenty Hampers', h('span', { class: 'sr-only' }, ' (opens in a new tab)')))
    ),
    h(
      'div',
      { class: 'about-lists' },
      h('div', {}, h('h3', { class: 'field-label' }, 'Focus'), h('ul', { class: 'plain-list' }, ABOUT.focus.map((f) => h('li', {}, f)))),
      h('div', {}, h('h3', { class: 'field-label' }, 'Fluent in'), h('ul', { class: 'chips' }, ABOUT.fluent.map((f) => h('li', { class: 'chip chip-plain' }, f))))
    )
  );
}

export function mountContact(el) {
  el.replaceChildren(
    h(
      'dl',
      { class: 'contact-list' },
      CONTACT.map((c) =>
        h(
          'div',
          { class: 'contact-row' },
          h('dt', {}, c.label),
          h('dd', {}, c.gate ? phoneGate() : h('a', { href: c.href, target: c.external ? '_blank' : null, rel: c.external ? 'noopener' : null }, c.value, c.external && h('span', { class: 'sr-only' }, ' (opens in a new tab)')))
        )
      )
    )
  );
}
