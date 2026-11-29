import { h, svg } from '../util.js';
import { TOPOLOGY } from '../data/site.js';

// One data set, two layouts. Wide screens read left to right, narrow screens top
// to bottom, so node text stays legible instead of shrinking with the viewBox.

const NODE_H = 40;

function node(x, y, w, label, kind) {
  return svg(
    'g',
    { class: `topo-node topo-${kind}`, transform: `translate(${x} ${y})` },
    svg('rect', { width: w, height: NODE_H, rx: 6 }),
    svg('circle', { cx: 14, cy: NODE_H / 2, r: 3 }),
    svg('text', { x: 26, y: NODE_H / 2, 'dominant-baseline': 'central' }, label)
  );
}

function edge(x1, y1, x2, y2, horizontal) {
  const d = horizontal
    ? `M${x1} ${y1} C${(x1 + x2) / 2} ${y1} ${(x1 + x2) / 2} ${y2} ${x2} ${y2}`
    : `M${x1} ${y1} C${x1} ${(y1 + y2) / 2} ${x2} ${(y1 + y2) / 2} ${x2} ${y2}`;
  return svg('path', { class: 'topo-edge', d });
}

function wide({ actors, platform, systems }) {
  const W = 600, H = 400;
  const g = svg('g');
  const px = 176, pw = 248, py = 10, ph = 380;
  const actorW = 124, sysX = 476;
  const actorYs = actors.map((_, i) => 40 + i * 92);
  const systemYs = systems.map((_, i) => 40 + i * 92);

  actorYs.forEach((y) => g.append(edge(actorW, y + NODE_H / 2, px, 200, true)));
  systemYs.forEach((y) => g.append(edge(px + pw, 200, sysX, y + NODE_H / 2, true)));

  g.append(svg('rect', { class: 'topo-box', x: px, y: py, width: pw, height: ph, rx: 10 }));
  g.append(svg('text', { class: 'topo-title', x: px + 16, y: py + 26 }, platform.label));
  platform.services.forEach((s, i) => g.append(node(px + 16, 60 + i * 52, pw - 32, s, 'service')));
  g.append(svg('rect', { class: 'topo-runtime', x: px + 16, y: 328, width: pw - 32, height: 44, rx: 6 }));
  g.append(svg('text', { class: 'topo-runtime-label', x: px + 32, y: 350, 'dominant-baseline': 'central' }, `${platform.runtime} runtime`));

  actors.forEach((a, i) => g.append(node(0, actorYs[i], actorW, a, 'actor')));
  systems.forEach((s, i) => g.append(node(sysX, systemYs[i], actorW, s, 'system')));
  return { W, H, g };
}

function tall({ actors, platform, systems }) {
  const W = 340, H = 640;
  const g = svg('g');
  const bx = 10, bw = 320, by = 150, bh = 270;
  const colX = [10, 175], nodeW = 155;
  const actorPos = actors.map((_, i) => [colX[i % 2], 10 + Math.floor(i / 2) * 52]);
  const systemPos = systems.map((_, i) => [colX[i % 2], 500 + Math.floor(i / 2) * 52]);

  actorPos.forEach(([x, y]) => g.append(edge(x + nodeW / 2, y + NODE_H, 170, by, false)));
  systemPos.forEach(([x, y]) => g.append(edge(170, by + bh, x + nodeW / 2, y, false)));

  g.append(svg('rect', { class: 'topo-box', x: bx, y: by, width: bw, height: bh, rx: 10 }));
  g.append(svg('text', { class: 'topo-title', x: bx + 14, y: by + 24 }, platform.label));
  platform.services.forEach((s, i) => {
    const x = bx + 12 + (i % 2) * (nodeW - 2);
    const y = by + 44 + Math.floor(i / 2) * 50;
    g.append(node(x, y, nodeW - 8, s, 'service'));
  });
  g.append(svg('rect', { class: 'topo-runtime', x: bx + 12, y: by + bh - 56, width: bw - 24, height: 44, rx: 6 }));
  g.append(svg('text', { class: 'topo-runtime-label', x: bx + 28, y: by + bh - 34, 'dominant-baseline': 'central' }, `${platform.runtime} runtime`));

  actors.forEach((a, i) => g.append(node(actorPos[i][0], actorPos[i][1], nodeW, a, 'actor')));
  systems.forEach((s, i) => g.append(node(systemPos[i][0], systemPos[i][1], nodeW, s, 'system')));
  return { W, H, g };
}

function build(layout, data, cls) {
  const { W, H, g } = layout(data);
  return svg('svg', { class: cls, viewBox: `0 0 ${W} ${H}`, 'aria-hidden': 'true', focusable: 'false' }, g);
}

export function mountTopology(el) {
  const data = TOPOLOGY;
  el.replaceChildren(
    build(wide, data, 'topo topo-wide'),
    build(tall, data, 'topo topo-tall'),
    // One accessible description in place of two decorative drawings.
    h('p', { class: 'sr-only' }, data.description),
    h('p', { class: 'topo-caption' }, 'Illustrative topology')
  );
  el.setAttribute('role', 'group');
  el.setAttribute('aria-label', 'Platform topology diagram');
}
