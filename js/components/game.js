import { h } from '../util.js';
import { TWITTER_HANDLE } from '../data/site.js';

// Chocolate Dash, ported unchanged in rules: 30 seconds, a 3 x 3 board, a new
// chocolate every 760 ms, best score kept in this browser.

const SECONDS = 30;
const SPAWN_MS = 760;
const BEST_KEY = 'pm-choco-highscore';

export function mountGame(el) {
  let score = 0, timeLeft = SECONDS, active = -1, running = false, over = false;
  let best = 0;
  try { best = parseInt(localStorage.getItem(BEST_KEY) || '0', 10) || 0; } catch { /* storage unavailable */ }
  let tick = null, spawn = null;

  const out = {
    score: h('output', { class: 'stat-value' }, '0'),
    time: h('output', { class: 'stat-value' }, `${SECONDS}s`),
    best: h('output', { class: 'stat-value' }, String(best)),
  };
  const start = h('button', { type: 'button', class: 'btn btn-primary', onClick: begin }, 'Start game');
  const again = h('button', { type: 'button', class: 'btn btn-secondary', onClick: begin }, 'Play again');
  const tweet = h('a', { class: 'btn btn-secondary', target: '_blank', rel: 'noopener' }, 'Share on X to enter', h('span', { class: 'sr-only' }, ' (opens in a new tab)'));
  const result = h('p', { class: 'game-result', role: 'status' });
  const hint = h('p', { class: 'game-hint' }, `Screenshot your score first, then tweet it to @${TWITTER_HANDLE} to qualify.`);
  const live = h('p', { class: 'game-live' }, 'Go. Select the chocolates.');
  const overBox = h('div', { class: 'game-over' }, result, h('div', { class: 'game-actions' }, tweet, again), hint);

  const cells = Array.from({ length: 9 }, (_, i) => h('button', { type: 'button', class: 'cell', 'aria-label': `Cell ${i + 1}`, onClick: () => hit(i) }));

  const stat = (label, o) => h('div', { class: 'stat' }, h('span', { class: 'stat-label' }, label), o);

  el.replaceChildren(
    h(
      'div',
      { class: 'game' },
      h(
        'div',
        { class: 'game-copy' },
        h('h3', { class: 'game-title' }, 'Chocolate Dash'),
        h('p', {}, `You made it to the end of the page. Thank you for your time. Let me repay it with a game: tap as many chocolates as you can in ${SECONDS} seconds, then screenshot your score and tweet it to @${TWITTER_HANDLE} to enter the draw for a box of my handmade chocolates.`),
        h('div', { class: 'stats' }, stat('Score', out.score), stat('Time', out.time), stat('Best', out.best)),
        start,
        live,
        overBox
      ),
      h('div', { class: 'board', role: 'group', 'aria-label': 'Chocolate Dash board' }, cells)
    )
  );

  function paint() {
    out.score.textContent = score;
    out.time.textContent = `${timeLeft}s`;
    out.best.textContent = best;
    start.hidden = running || over;
    live.hidden = !running;
    overBox.hidden = !over;
    cells.forEach((c, i) => {
      const on = running && active === i;
      c.classList.toggle('has-chocolate', on);
      c.setAttribute('aria-label', on ? `Cell ${i + 1}, chocolate. Select it.` : `Cell ${i + 1}`);
    });
    if (over) {
      result.textContent = `Time. You scored ${score}.`;
      const text = `I scored ${score} in Chocolate Dash on Vineet Pujari’s portfolio! @${TWITTER_HANDLE} >>> I want that box of chocolates. #ChocolateDash`;
      tweet.href = `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}`;
    }
  }

  const next = () => { let n; do { n = Math.floor(Math.random() * 9); } while (n === active); active = n; };

  function stop() { clearInterval(tick); clearInterval(spawn); tick = spawn = null; }

  function begin() {
    stop();
    running = true; over = false; score = 0; timeLeft = SECONDS;
    active = Math.floor(Math.random() * 9);
    paint();
    tick = setInterval(() => {
      timeLeft -= 1;
      if (timeLeft <= 0) {
        stop(); running = false; over = true; active = -1;
        best = Math.max(best, score);
        try { localStorage.setItem(BEST_KEY, String(best)); } catch { /* storage unavailable */ }
      }
      paint();
    }, 1000);
    spawn = setInterval(() => { next(); paint(); }, SPAWN_MS);
  }

  function hit(i) {
    if (!running || i !== active) return;
    score += 1; next(); paint();
  }

  // Closing the drawer mid-game ends the round, so no timers run unseen.
  return function reset() {
    stop(); running = false; over = false; score = 0; timeLeft = SECONDS; active = -1; paint();
  };
  // initial paint happens via reset() call from the caller
}
