async function render(stage) {
  stage.style.position = 'relative';
  stage.style.width = '512px';
  stage.style.height = '512px';
  stage.style.overflow = 'hidden';

  const NS = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(NS, 'svg');
  svg.setAttribute('viewBox', '0 0 512 512');
  svg.setAttribute('width', '512');
  svg.setAttribute('height', '512');
  svg.style.display = 'block';
  stage.appendChild(svg);

  const h = (name, attrs, parent) => {
    const e = document.createElementNS(NS, name);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    (parent || svg).appendChild(e);
    return e;
  };

  const defs = h('defs', {});
  const lg = (id, stops) => {
    const g = h('linearGradient', { id, x1: 0, y1: 0, x2: 0, y2: 1 }, defs);
    stops.forEach(s => h('stop', { offset: s[0], 'stop-color': s[1] }, g));
  };
  const rg = (id, stops) => {
    const g = h('radialGradient', { id, cx: 0.35, cy: 0.3, r: 0.95 }, defs);
    stops.forEach(s => h('stop', { offset: s[0], 'stop-color': s[1] }, g));
  };

  lg('sky', [[0, '#6fc3f5'], [0.55, '#b9e3fb'], [1, '#eaf8ff']]);
  lg('hill', [[0, '#a9e284'], [1, '#7cc45a']]);
  lg('grass', [[0, '#8ed06a'], [1, '#4c9a3a']]);
  rg('sun', [[0, '#fffbe0'], [0.65, '#ffe873'], [1, '#ffcf3d']]);
  rg('furA', [[0, '#c99a63'], [1, '#8a5a2e']]);
  rg('furB', [[0, '#b98a58'], [1, '#77471f']]);
  rg('furC', [[0, '#d6ab72'], [1, '#96622e']]);
  lg('pinkA', [[0, '#ffb9d6'], [1, '#f75da0']]);
  lg('pinkB', [[0, '#ffc4dc'], [1, '#ff7ab5']]);
  lg('pinkC', [[0, '#ffabc9'], [1, '#ee4c90']]);
  lg('pinkD', [[0, '#ffcfe0'], [1, '#ff92c2']]);
  lg('glass', [[0, '#f0fbff'], [1, '#a6d7f0']]);

  // sky and sun
  h('rect', { x: 0, y: 0, width: 512, height: 512, fill: 'url(#sky)' });
  h('circle', { cx: 442, cy: 60, r: 54, fill: 'rgba(255,238,150,0.35)' });
  h('circle', { cx: 442, cy: 60, r: 34, fill: 'url(#sun)' });

  // clouds
  const cloud = (x, y, s) => {
    const g = h('g', { transform: `translate(${x} ${y}) scale(${s})`, fill: '#ffffff', opacity: 0.93 });
    h('ellipse', { cx: 0, cy: 0, rx: 30, ry: 14 }, g);
    h('ellipse', { cx: -24, cy: 6, rx: 20, ry: 10 }, g);
    h('ellipse', { cx: 25, cy: 6, rx: 22, ry: 11 }, g);
    h('ellipse', { cx: 3, cy: -11, rx: 20, ry: 12 }, g);
  };
  cloud(105, 72, 1);
  cloud(285, 46, 0.78);
  cloud(205, 122, 0.6);

  // birds
  h('path', { d: 'M148 96 q6 -7 12 0 q6 -7 12 0', stroke: '#5d7f92', 'stroke-width': 2, fill: 'none', 'stroke-linecap': 'round' });
  h('path', { d: 'M322 92 q5 -6 10 0 q5 -6 10 0', stroke: '#5d7f92', 'stroke-width': 1.8, fill: 'none', 'stroke-linecap': 'round' });

  // ground
  h('ellipse', { cx: 100, cy: 352, rx: 290, ry: 100, fill: 'url(#hill)' });
  h('ellipse', { cx: 440, cy: 362, rx: 270, ry: 92, fill: 'url(#hill)' });
  h('path', { d: 'M0 312 Q128 284 256 302 Q384 320 512 296 L512 512 L0 512 Z', fill: 'url(#grass)' });

  // flowers
  const petals = ['#ff8fb3', '#ffd94d', '#ffffff', '#c79bff'];
  [[42, 424], [96, 472], [168, 442], [232, 486], [62, 376], [256, 398], [472, 446], [500, 484], [382, 474], [300, 458], [140, 500], [30, 480]].forEach((p, i) => {
    const g = h('g', { transform: `translate(${p[0]} ${p[1]})` });
    h('line', { x1: 0, y1: 0, x2: 0, y2: 11, stroke: '#3e7d2c', 'stroke-width': 2 }, g);
    for (let a = 0; a < 5; a++) {
      const r = (a / 5) * Math.PI * 2;
      h('circle', { cx: Math.cos(r) * 4.5, cy: -3 + Math.sin(r) * 4.5, r: 3, fill: petals[i % 4] }, g);
    }
    h('circle', { cx: 0, cy: -3, r: 2.4, fill: '#ff9d00' }, g);
  });

  // ---- bear ----
  const bear = (cx, cy, s, fur, belly, rot) => {
    const g = h('g', { transform: `translate(${cx} ${cy}) rotate(${rot}) scale(${s})` });
    const F = `url(#${fur})`;
    h('ellipse', { cx: 3, cy: 47, rx: 35, ry: 8, fill: 'rgba(25,60,20,0.25)' }, g);
    h('ellipse', { cx: -17, cy: 37, rx: 10, ry: 12, fill: F }, g);
    h('ellipse', { cx: 17, cy: 37, rx: 10, ry: 12, fill: F }, g);
    h('ellipse', { cx: -30, cy: 10, rx: 8, ry: 15, fill: F, transform: 'rotate(18 -30 10)' }, g);
    h('ellipse', { cx: 30, cy: 10, rx: 8, ry: 15, fill: F, transform: 'rotate(-18 30 10)' }, g);
    h('ellipse', { cx: 0, cy: 18, rx: 26, ry: 25, fill: F, stroke: 'rgba(70,40,15,0.35)', 'stroke-width': 1.5 }, g);
    h('ellipse', { cx: 0, cy: 23, rx: 15, ry: 14, fill: belly }, g);
    h('circle', { cx: 0, cy: -14, r: 20, fill: F, stroke: 'rgba(70,40,15,0.35)', 'stroke-width': 1.5 }, g);
    h('circle', { cx: -14, cy: -30, r: 9, fill: F, stroke: 'rgba(70,40,15,0.35)', 'stroke-width': 1.5 }, g);
    h('circle', { cx: 14, cy: -30, r: 9, fill: F, stroke: 'rgba(70,40,15,0.35)', 'stroke-width': 1.5 }, g);
    h('circle', { cx: -14, cy: -30, r: 4.2, fill: belly }, g);
    h('circle', { cx: 14, cy: -30, r: 4.2, fill: belly }, g);
    h('ellipse', { cx: 0, cy: -8, rx: 9, ry: 7, fill: belly }, g);
    h('ellipse', { cx: 0, cy: -11, rx: 3.4, ry: 2.6, fill: '#33200f' }, g);
    h('path', { d: 'M0 -8 L0 -4 M0 -4 Q-3 -1 -5.5 -3 M0 -4 Q3 -1 5.5 -3', stroke: '#33200f', 'stroke-width': 1.3, fill: 'none', 'stroke-linecap': 'round' }, g);
    h('circle', { cx: -7.5, cy: -17, r: 2.5, fill: '#2b1a10' }, g);
    h('circle', { cx: 7.5, cy: -17, r: 2.5, fill: '#2b1a10' }, g);
    h('circle', { cx: -6.7, cy: -17.8, r: 0.85, fill: '#ffffff' }, g);
    h('circle', { cx: 8.3, cy: -17.8, r: 0.85, fill: '#ffffff' }, g);
  };

  // seven bears on the left
  bear(52, 272, 1.00, 'furB', '#e9c496', -4);
  bear(116, 260, 1.08, 'furA', '#f0d0a8', 3);
  bear(180, 272, 0.95, 'furC', '#ecc79b', -2);
  bear(240, 262, 1.05, 'furB', '#e6bd8e', 4);
  bear(84, 414, 1.12, 'furC', '#f2d6ac', 3);
  bear(150, 422, 1.00, 'furA', '#e9c496', -3);
  bear(214, 412, 1.08, 'furB', '#ecc79b', 2);

  // ---- pink car ----
  const car = (cx, cy, s, paint, rot) => {
    const g = h('g', { transform: `translate(${cx} ${cy}) rotate(${rot}) scale(${s})` });
    const P = `url(#${paint})`;
    h('ellipse', { cx: 0, cy: 32, rx: 52, ry: 8, fill: 'rgba(25,60,20,0.28)' }, g);
    h('path', { d: 'M-33 -6 L-20 -28 Q-18 -32 -13 -32 L15 -32 Q20 -32 23 -27 L33 -6 Z', fill: P, stroke: 'rgba(150,25,75,0.4)', 'stroke-width': 1.5 }, g);
    h('path', { d: 'M-27 -9 L-18 -28 L-3 -28 L-3 -9 Z', fill: 'url(#glass)' }, g);
    h('path', { d: 'M1 -9 L1 -28 L14 -28 L22 -9 Z', fill: 'url(#glass)' }, g);
    h('path', { d: 'M-25 -27 L-19 -11', stroke: 'rgba(255,255,255,0.75)', 'stroke-width': 2.2, 'stroke-linecap': 'round' }, g);
    h('rect', { x: -50, y: -8, width: 100, height: 27, rx: 12, fill: P, stroke: 'rgba(150,25,75,0.45)', 'stroke-width': 1.5 }, g);
    h('path', { d: 'M-1 -7 L-1 18', stroke: 'rgba(150,25,75,0.4)', 'stroke-width': 1.5 }, g);
    h('rect', { x: 6, y: -1, width: 9, height: 3.6, rx: 1.8, fill: 'rgba(120,20,60,0.55)' }, g);
    h('circle', { cx: 45, cy: 3, r: 4.6, fill: '#fff6c0', stroke: '#e3c34a', 'stroke-width': 1 }, g);
    h('circle', { cx: -46, cy: 3, r: 3.6, fill: '#ff5d5d' }, g);
    h('rect', { x: -49, y: 14, width: 98, height: 5, rx: 2.5, fill: 'rgba(120,20,60,0.30)' }, g);
    h('circle', { cx: -28, cy: 20, r: 12, fill: '#26262b' }, g);
    h('circle', { cx: -28, cy: 20, r: 5.5, fill: '#c9ced6' }, g);
    h('circle', { cx: 28, cy: 20, r: 12, fill: '#26262b' }, g);
    h('circle', { cx: 28, cy: 20, r: 5.5, fill: '#c9ced6' }, g);
  };

  // four pink cars to the right of the bears
  car(336, 285, 1.0, 'pinkA', -1);
  car(448, 290, 1.0, 'pinkB', 1);
  car(334, 425, 1.0, 'pinkC', 1);
  car(446, 420, 1.0, 'pinkD', -1);
}