async function render(stage) {
  stage.style.position = 'relative';
  stage.style.width = '512px';
  stage.style.height = '512px';
  stage.style.overflow = 'hidden';
  stage.style.background = '#8fb8d8';

  const NS = 'http://www.w3.org/2000/svg';
  function el(tag, attrs, parent) {
    const e = document.createElementNS(NS, tag);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  }

  const svg = el('svg', { width: 512, height: 512, viewBox: '0 0 512 512',
    style: 'position:absolute; top:0; left:0; filter: drop-shadow(0 4px 10px rgba(0,0,0,.25));' });
  stage.appendChild(svg);

  const defs = el('defs', {}, svg);
  function grad(id, stops) {
    const g = el('linearGradient', { id, x1: 0, y1: 0, x2: 0, y2: 1 }, defs);
    stops.forEach(s => el('stop', { offset: s[0], 'stop-color': s[1] }, g));
    return g;
  }
  grad('sky', [[0, '#8fc0e0'], [1, '#d8eefb']]);
  grad('wall', [[0, '#f6f4ee'], [1, '#e8e4d9']]);
  grad('cob', [[0, '#b7ad9c'], [1, '#8f8676']]);
  const rg = el('radialGradient', { id: 'sun', cx: .8, cy: .1, r: .7 }, defs);
  el('stop', { offset: 0, 'stop-color': 'rgba(255,255,230,.6)' }, rg);
  el('stop', { offset: 1, 'stop-color': 'rgba(255,255,230,0)' }, rg);

  // ground
  el('rect', { x: 0, y: 360, width: 512, height: 152, fill: 'url(#cob)' }, svg);
  // cobblestones
  let seed = 1234;
  function rnd() { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; }
  for (let row = 0; row < 8; row++) {
    const y = 372 + row * row * 1.4 + row * 12;
    const w = 30 + row * 3;
    const off = (row % 2) * w / 2;
    for (let x = -w; x < 512 + w; x += w) {
      el('ellipse', { cx: x + off + rnd() * 6, cy: y + rnd() * 4,
        rx: w / 2 - 2, ry: 5 + row, fill: 'none',
        stroke: 'rgba(70,62,50,.25)', 'stroke-width': 1.2 }, svg);
    }
  }

  // background buildings
  function bldg(x, w, h, col, winCol) {
    el('rect', { x, y: 360 - h, width: w, height: h, fill: col }, svg);
    for (let r = 0; r < Math.floor(h / 46); r++)
      for (let c = 0; c < Math.floor(w / 34); c++)
        el('rect', { x: x + 8 + c * 34, y: 360 - h + 14 + r * 46, width: 16, height: 26,
          fill: winCol, stroke: 'rgba(0,0,0,.25)', 'stroke-width': 1 }, svg);
    el('rect', { x, y: 360 - h, width: w, height: 6, fill: 'rgba(0,0,0,.15)' }, svg);
  }
  bldg(-10, 150, 200, '#c9b8a0', '#7d6a52');
  bldg(360, 170, 215, '#bfa98d', '#7d6a52');
  // distant rooflines
  el('polygon', { points: '360,145 445,110 530,145 530,160 360,160', fill: '#8a6b52' }, svg);

  // ===== MAIN BUILDING =====
  const bx = 176, bw = 158, top = 46, bottom = 372;
  // facade
  el('rect', { x: bx, y: top, width: bw, height: bottom - top, fill: 'url(#wall)',
    stroke: '#c9c3b4', 'stroke-width': 2 }, svg);
  // side shadow
  el('rect', { x: bx + bw - 8, y: top, width: 8, height: bottom - top,
    fill: 'rgba(0,0,0,.10)' }, svg);
  // roof cornice
  el('rect', { x: bx - 6, y: top - 10, width: bw + 12, height: 14, fill: '#d8d2c4',
    stroke: '#b7b0a0', 'stroke-width': 1 }, svg);
  // floor dividers (string courses)
  [170, 250, 300].forEach(y => {
    el('rect', { x: bx, y: y, width: bw, height: 4, fill: '#d0cabb' }, svg);
    el('rect', { x: bx, y: y + 4, width: bw, height: 2, fill: 'rgba(0,0,0,.08)' }, svg);
  });

  function window(x, y, w, h, frame) {
    el('rect', { x, y, width: w, height: h, fill: frame, rx: 2 }, svg);
    el('rect', { x: x + 3, y: y + 3, width: w - 6, height: h - 6, fill: '#b9d6e4' }, svg);
    el('line', { x1: x + w / 2, y1: y + 3, x2: x + w / 2, y2: y + h - 3, stroke: frame, 'stroke-width': 2 }, svg);
    el('line', { x1: x + 3, y1: y + h / 2, x2: x + w - 3, y2: y + h / 2, stroke: frame, 'stroke-width': 2 }, svg);
    // sheen
    el('polygon', { points: `${x + 4},${y + 3} ${x + w * 0.4},${y + 3} ${x + 4},${y + h - 3}`,
      fill: 'rgba(255,255,255,.35)' }, svg);
  }

  const cx = bx + bw / 2;

  // ---- top floor windows + flower boxes + flag ----
  window(bx + 26, 70, 40, 78, '#ffffff');
  window(cx + 14, 70, 40, 78, '#ffffff');
  // flower boxes
  function flowerBox(x, y, w) {
    el('rect', { x: x - 4, y, width: w + 8, height: 14, fill: '#7a4a2b',
      stroke: '#5a3320', 'stroke-width': 1.5 }, svg);
    el('rect', { x: x - 4, y, width: w + 8, height: 4, fill: 'rgba(0,0,0,.2)' }, svg);
    for (let i = 0; i < 7; i++) {
      const fx = x + 2 + i * (w / 7) + rnd() * 3;
      el('circle', { cx: fx, cy: y - 3 - rnd() * 4, r: 3 + rnd() * 1.5,
        fill: i % 2 ? '#e23b3b' : '#c92a2a' }, svg);
      el('circle', { cx: fx - 2, cy: y - 6, r: 2, fill: '#3f8f4f' }, svg);
    }
  }
  flowerBox(bx + 26, 148, 40);
  flowerBox(cx + 14, 148, 40);
  // french flag on left box
  const fxx = bx + 20;
  el('line', { x1: fxx, y1: 118, x2: fxx, y2: 152, stroke: '#666', 'stroke-width': 2 }, svg);
  el('rect', { x: fxx, y: 120, width: 7, height: 16, fill: '#1f4fa0' }, svg);
  el('rect', { x: fxx + 7, y: 120, width: 7, height: 16, fill: '#ffffff' }, svg);
  el('rect', { x: fxx + 14, y: 120, width: 7, height: 16, fill: '#e23b3b' }, svg);
  el('rect', { x: fxx, y: 120, width: 21, height: 16, fill: 'none', stroke: 'rgba(0,0,0,.2)', 'stroke-width': .5 }, svg);

  // ---- LE CONSULAT sign ----
  el('rect', { x: bx + 6, y: 176, width: bw - 12, height: 30, fill: '#fbfbf8',
    stroke: '#c9c3b4', 'stroke-width': 1.5, rx: 3 }, svg);
  const sign = el('text', { x: cx, y: 198, 'text-anchor': 'middle',
    'font-family': 'Georgia, "Times New Roman", serif', 'font-weight': 'bold',
    'font-size': 22, fill: '#c01818',
    stroke: '#7a0000', 'stroke-width': .6, 'letter-spacing': 1 }, svg);
  sign.textContent = 'LE CONSULAT';

  // ---- first floor windows + red awnings + logo ----
  window(bx + 24, 214, 46, 78, '#ffffff');
  window(cx + 12, 214, 46, 78, '#ffffff');
  function smallAwning(x, y, w) {
    el('polygon', { points: `${x - 4},${y} ${x + w + 4},${y} ${x + w},${y - 16} ${x},${y - 16}`,
      fill: '#c01818' }, svg);
    el('polygon', { points: `${x},${y - 16} ${x + w},${y - 16} ${x + w},${y - 14} ${x},${y - 14}`,
      fill: '#e23b3b' }, svg);
    el('rect', { x: x - 4, y, width: w + 8, height: 3, fill: 'rgba(0,0,0,.25)' }, svg);
  }
  smallAwning(bx + 24, 214, 46);
  smallAwning(cx + 12, 214, 46);
  // square red/white logo between windows
  const lx = cx - 12, ly = 250;
  el('rect', { x: lx, y: ly, width: 24, height: 24, fill: '#ffffff',
    stroke: '#c01818', 'stroke-width': 3, rx: 2 }, svg);
  el('circle', { cx: lx + 12, cy: ly + 12, r: 7, fill: '#c01818' }, svg);
  el('circle', { cx: lx + 12, cy: ly + 12, r: 3, fill: '#ffffff' }, svg);

  // ---- ground floor: big striped awning ----
  const awY = 300;
  const ax0 = bx - 12, ax1 = bx + bw + 12;
  const awFront = 360; // where valance sits
  // awning top (sloped, going back/up)
  el('polygon', { points: `${ax0},${awY} ${ax1},${awY} ${ax1 - 6},${awY - 34} ${ax0 + 6},${awY - 34}`,
    fill: '#2a9d8f' }, svg);
  // stripes on the sloped surface
  const sNum = 12;
  for (let i = 0; i < sNum; i++) {
    const t0 = i / sNum, t1 = (i + 1) / sNum;
    const fx0 = ax0 + (ax1 - ax0) * t0, fx1 = ax0 + (ax1 - ax0) * t1;
    const bx0 = ax0 + 6 + (ax1 - 6 - ax0 - 6) * t0, bx1 = ax0 + 6 + (ax1 - 6 - ax0 - 6) * t1;
    el('polygon', { points: `${fx0},${awY} ${fx1},${awY} ${bx1},${awY - 34} ${bx0},${awY - 34}`,
      fill: i % 2 ? '#d0202a' : '#2a9d8f' }, svg);
  }
  // front valance (vertical, striped with scallop)
  el('rect', { x: ax0, y: awY, width: ax1 - ax0, height: 22, fill: '#2a9d8f' }, svg);
  for (let i = 0; i < sNum; i++) {
    const t0 = i / sNum, t1 = (i + 1) / sNum;
    const fx0 = ax0 + (ax1 - ax0) * t0, fx1 = ax0 + (ax1 - ax0) * t1;
    el('rect', { x: fx0, y: awY, width: fx1 - fx0, height: 22, fill: i % 2 ? '#d0202a' : '#2a9d8f' }, svg);
  }
  // scallop bottom
  const sc = 12;
  for (let i = 0; i < sc; i++) {
    const sx0 = ax0 + (ax1 - ax0) * i / sc, sx1 = ax0 + (ax1 - ax0) * (i + 1) / sc;
    el('path', { d: `M ${sx0} ${awY + 22} Q ${(sx0 + sx1) / 2} ${awY + 34} ${sx1} ${awY + 22}`,
      fill: i % 2 ? '#d0202a' : '#2a9d8f', stroke: 'rgba(0,0,0,.15)', 'stroke-width': .5 }, svg);
  }
  // valance lettering
  el('text', { x: cx, y: awY + 16, 'text-anchor': 'middle', 'font-family': 'Georgia, serif',
    'font-size': 13, fill: '#ffffff', 'letter-spacing': 3,
    'paint-order': 'stroke', stroke: 'rgba(0,0,0,.3)', 'stroke-width': .5 }, svg).textContent = 'RESTAURANT  ·  LE CONSULAT';

  // ---- ground floor windows behind (visible a bit) ----
  window(bx + 20, 300, 44, 62, '#3a3630');
  window(cx + 10, 300, 44, 62, '#3a3630');
  // door
  el('rect', { x: cx - 18, y: 300, width: 36, height: 72, fill: '#2c5f5a' }, svg);
  el('rect', { x: cx - 15, y: 304, width: 12, height: 64, fill: 'rgba(255,255,255,.12)' }, svg);

  // ===== PARASOL (right) =====
  const px = 430, py = 300;
  el('line', { x1: px, y1: py, x2: px, y2: 360, stroke: '#7a5230', 'stroke-width': 3 }, svg);
  const cols = ['#d0202a', '#f2efe8'];
  for (let i = 0; i < 8; i++) {
    const a0 = (i / 8) * Math.PI, a1 = ((i + 1) / 8) * Math.PI;
    el('path', { d: `M ${px} ${py - 6} L ${px + Math.cos(a0) * 62} ${py + Math.sin(a0) * 30} A 62 30 0 0 1 ${px + Math.cos(a1) * 62} ${py + Math.sin(a1) * 30} Z`,
      fill: cols[i % 2], stroke: 'rgba(0,0,0,.15)', 'stroke-width': .5 }, svg);
  }
  el('ellipse', { cx: px, cy: py - 4, rx: 62, ry: 20, fill: 'none', stroke: 'rgba(0,0,0,.1)', 'stroke-width': 1 }, svg);

  // ===== BISTRO SETTING =====
  function chair(x, y, facing) {
    const s = facing;
    el('ellipse', { cx: x, cy: y, rx: 9, ry: 22, fill: '#8a6a3a',
      stroke: '#5a4220', 'stroke-width': 1.5 }, svg);
    for (let i = -2; i <= 2; i++)
      el('line', { x1: x + i * 3, y1: y - 18, x2: x + i * 3, y2: y + 18,
        stroke: '#5a4220', 'stroke-width': .8, opacity: .6 }, svg);
    el('ellipse', { cx: x, cy: y - 2, rx: 7, ry: 8, fill: '#9c7a45' }, svg);
    el('line', { x1: x - 6, y1: y + 20, x2: x - 8, y2: y + 34, stroke: '#333', 'stroke-width': 1.5 }, svg);
    el('line', { x1: x + 6, y1: y + 20, x2: x + 8, y2: y + 34, stroke: '#333', 'stroke-width': 1.5 }, svg);
  }
  function table(x, y) {
    el('ellipse', { cx: x, cy: y + 30, rx: 16, ry: 4, fill: 'rgba(0,0,0,.15)' }, svg);
    el('line', { x1: x, y1: y, x2: x, y2: y + 30, stroke: '#2a2a2a', 'stroke-width': 3 }, svg);
    el('ellipse', { cx: x, cy: y + 30, rx: 8, ry: 3, fill: '#2a2a2a' }, svg);
    el('ellipse', { cx: x, cy: y, rx: 20, ry: 6, fill: '#e9e3d5', stroke: '#b7ad9c', 'stroke-width': 1 }, svg);
  }
  function person(x, y, shirt, skin) {
    el('ellipse', { cx: x, cy: y + 4, rx: 14, ry: 26, fill: shirt }, svg); // torso
    el('circle', { cx: x, cy: y - 24, r: 10, fill: skin }, svg); // head
    el('path', { d: `M ${x - 10} ${y - 24} Q ${x} ${y - 36} ${x + 10} ${y - 24} Q ${x + 9} ${y - 30} ${x} ${y - 32} Q ${x - 9} ${y - 30} ${x - 10} ${y - 24}`,
      fill: '#5a3a22' }, svg); // hair
    el('rect', { x: x - 8, y: y + 20, width: 6, height: 16, fill: '#3a3a3a' }, svg);
    el('rect', { x: x + 2, y: y + 20, width: 6, height: 16, fill: '#3a3a3a' }, svg);
  }

  // cluster under awning
  table(bx + 40, 356); chair(bx + 22, 350); chair(bx + 58, 350);
  person(bx + 22, 344, '#e8e3d6', '#e7c39a');
  person(bx + 58, 344, '#d0202a', '#caa27a');
  table(cx + 44, 358); chair(cx + 26, 352); chair(cx + 64, 352);
  person(cx + 26, 346, '#2a9d8f', '#e7c39a');
  person(cx + 64, 346, '#f2c14e', '#caa27a');

  // cluster under parasol
  table(px, 352); chair(px - 30, 346); chair(px + 30, 346);
  person(px - 30, 340, '#4a6f9c', '#e7c39a');
  person(px + 30, 340, '#a03040', '#caa27a');

  // passersby
  person(80, 344, '#c9b088', '#e7c39a');
  person(120, 348, '#3a4a5a', '#caa27a');
  person(470, 350, '#7a5a8a', '#e7c39a');

  // bollards foreground
  [60, 150, 300, 400, 470].forEach((x, i) => {
    const y = 470 + (i % 2) * 6;
    el('ellipse', { cx: x, cy: y + 26, rx: 12, ry: 4, fill: 'rgba(0,0,0,.2)' }, svg);
    el('rect', { x: x - 8, y: y, width: 16, height: 26, rx: 4, fill: '#d8d2c2',
      stroke: '#a89f8c', 'stroke-width': 1 }, svg);
    el('ellipse', { cx: x, cy: y, rx: 8, ry: 3, fill: '#ece6d6' }, svg);
    el('rect', { x: x - 8, y: y + 10, width: 16, height: 3, fill: '#c01818', opacity: .8 }, svg);
  });

  // soft light overlay
  el('rect', { x: 0, y: 0, width: 512, height: 512, fill: 'url(#sun)' }, svg);
}