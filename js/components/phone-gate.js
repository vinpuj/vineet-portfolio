import { h } from '../util.js';
import { PHONE_GATE as GATE } from '../data/site.js';

const fromB64 = (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));

// "iPhone 6s", "iphone6S", "Apple 6 s" and "six s" all become "6s".
export function normalize(text) {
  return text
    .toLowerCase()
    .replace(/\bsix\b/g, '6')
    .replace(/[^a-z0-9]/g, '')
    .replace(/^(apple)?(iphone)?/, '');
}

async function unlock(answer) {
  const base = await crypto.subtle.importKey('raw', new TextEncoder().encode(answer), 'PBKDF2', false, ['deriveKey']);
  const key = await crypto.subtle.deriveKey(
    { name: 'PBKDF2', salt: fromB64(GATE.salt), iterations: GATE.iterations, hash: 'SHA-256' },
    base,
    { name: 'AES-GCM', length: 256 },
    false,
    ['decrypt']
  );
  const plain = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: fromB64(GATE.iv) }, key, fromB64(GATE.data));
  const [display, tel] = new TextDecoder().decode(plain).split('|');
  return { display, tel };
}

export function phoneGate() {
  // SubtleCrypto needs a secure context (https or localhost). Without it, point to email.
  if (!window.crypto?.subtle) return h('span', { class: 'gate-note' }, 'Phone is available on request. Please email me.');

  const input = h('input', { id: 'gate-answer', class: 'gate-input', type: 'text', autocomplete: 'off', autocapitalize: 'off', spellcheck: 'false', 'aria-describedby': 'gate-hint gate-status', required: true });
  const status = h('p', { id: 'gate-status', class: 'gate-status', role: 'status' });
  const button = h('button', { type: 'submit', class: 'btn btn-secondary' }, 'Reveal number');
  let misses = 0;

  const form = h(
    'form',
    { class: 'gate', novalidate: true },
    h('label', { class: 'gate-question', for: 'gate-answer' }, GATE.question),
    h('p', { id: 'gate-hint', class: 'gate-hint' }, GATE.hint),
    h('div', { class: 'gate-row' }, input, button),
    status
  );

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const answer = normalize(input.value);
    if (!answer) {
      status.textContent = 'Type your guess first.';
      return;
    }
    button.disabled = true;
    try {
      const { display, tel } = await unlock(answer);
      const link = h('a', { href: `tel:${tel}`, class: 'gate-number' }, display);
      form.replaceWith(link);
      link.focus();
    } catch {
      misses += 1;
      status.textContent = misses < 3 ? 'Not quite. Have another go.' : 'Still no. A hint is above, and it is an older model than you might think.';
      input.select();
    } finally {
      button.disabled = false;
    }
  });

  return form;
}
