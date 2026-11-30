async function render(stage) {
  const NS = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(NS, 'svg');
  svg.setAttribute('width', 512);
  svg.setAttribute('height', 512);
  svg.setAttribute('viewBox', '0 0 512 512');
  stage.appendChild(svg);

  const el = (tag, attrs, parent = svg) => {
    const e = document.createElementNS(NS, tag);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    parent.appendChild(e);
    return e;
  };
  const txt = (x, y, s, attrs = {}, parent = svg) => {
    const t = el('text', Object.assign({ x, y, 'font-family': 'Arial, Helvetica, sans-serif', 'font-size': 11, fill: '#222' }, attrs), parent);
    t.textContent = s;
    return t;
  };
  const line = (x1, y1, x2, y2, attrs = {}, parent = svg) =>
    el('line', Object.assign({ x1, y1, x2, y2, stroke: '#222', 'stroke-width': 1, fill: 'none' }, attrs), parent);
  const path = (d, attrs = {}, parent = svg) =>
    el('path', Object.assign({ d, stroke: '#222', 'stroke-width': 1.2, fill: 'none', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, attrs), parent);
  const rect = (x, y, w, h, attrs = {}, parent = svg) =>
    el('rect', Object.assign({ x, y, width: w, height: h, stroke: '#222', 'stroke-width': 1.2, fill: 'none' }, attrs), parent);

  // aged paper background
  el('rect', { x: 0, y: 0, width: 512, height: 512, fill: '#f3eeda' });
  const gridPattern = el('pattern', { id: 'grid', width: 16, height: 16, patternUnits: 'userSpaceOnUse' });
  el('rect', { width: 16, height: 16, fill: 'none' }, gridPattern);
  el('path', { d: 'M16 0H0V16', stroke: '#c9c2a6', 'stroke-width': 0.5, fill: 'none' }, gridPattern);
  const defs = el('defs', {});
  defs.appendChild(gridPattern);
  // aging blotches
  const age = svg.insertBefore(el('g', {}), svg.children[1]);
  [[30, 480, 60, 14], [490, 40, 50, 10], [60, 60, 70, 8], [440, 470, 80, 12]].forEach(([cx, cy, r, o]) => {
    el('circle', { cx, cy, r, fill: '#d8cc9a', opacity: o / 100 }, age);
  });
  el('rect', { x: 0, y: 0, width: 512, height: 512, fill: 'url(#grid)' });

  // Title
  txt(256, 28, 'Ford Flathead V8 - 1949 Model - Assembly Guide', {
    'text-anchor': 'middle', 'font-size': 15, 'font-weight': 'bold', fill: '#1a1a1a', 'letter-spacing': '0.5'
  });
  line(48, 36, 464, 36, { 'stroke-width': 2 });
  line(48, 39, 464, 39, { 'stroke-width': 0.7 });

  const diagram = el('g', { 'stroke-width': 1.3 });

  // 1. Cylinder head (top slab, exploded upward)
  rect(120, 62, 200, 26, {}, diagram);
  for (let i = 0; i < 8; i++) {
    const x = 128 + i * 24.5;
    el('circle', { cx: x + 8, cy: 75, r: 3.5, fill: 'none', stroke: '#222', 'stroke-width': 1 }, diagram);
    line(x + 8, 60, x + 8, 64, {}, diagram);
    line(x + 8, 88, x + 8, 92, {}, diagram);
  }
  // head gasket
  path('M120 108 h200 v10 h-200 z', { 'stroke-dasharray': '5 3' }, diagram);

  // 2. Piston assemblies (3 shown, exploded)
  [140, 200, 260].forEach(x => {
    rect(x, 132, 30, 18, {}, diagram);           // piston crown
    line(x + 3, 150, x + 27, 150, {}, diagram);
    rect(x + 11, 152, 8, 26, {}, diagram);       // rod
    el('circle', { cx: x + 15, cy: 186, r: 6, fill: 'none', stroke: '#222', 'stroke-width': 1.2 }, diagram);
  });

  // 3. Crankshaft
  el('g', {}, diagram);
  let crankY = 210;
  path(`M130 ${crankY + 6} h210`, { 'stroke-width': 2.5 }, diagram);
  [150, 195, 240, 285, 320].forEach(x => {
    el('circle', { cx: x, cy: crankY + 6, r: 9, fill: 'none', stroke: '#222', 'stroke-width': 1.6 }, diagram);
  });
  line(118, crankY - 8, 118, crankY + 20, { 'stroke-width': 2 }, diagram);
  line(352, crankY - 8, 352, crankY + 20, { 'stroke-width': 2 }, diagram);

  // 4. Engine block (main housing) with V8 cylinder banks hint
  rect(96, 240, 230, 90, {}, diagram);
  // water jacket / valve details
  for (let i = 0; i < 4; i++) {
    rect(106 + i * 55, 250, 40, 70, {}, diagram);
    line(106 + i * 55, 285, 146 + i * 55, 285, { 'stroke-dasharray': '4 2' }, diagram);
  }
  // side ports (exhaust)
  for (let i = 0; i < 4; i++) {
    el('ellipse', { cx: 340, cy: 258 + i * 18, rx: 6, ry: 5, fill: 'none', stroke: '#222', 'stroke-width': 1 }, diagram);
  }
  // front pulley / timing
  el('circle', { cx: 352, cy: 285, r: 12, fill: 'none', stroke: '#222', 'stroke-width': 1.3 }, diagram);
  el('circle', { cx: 352, cy: 285, r: 5, fill: 'none', stroke: '#222', 'stroke-width': 1 }, diagram);

  // 5. Oil pan (exploded below)
  path('M120 350 h200 v28 h-200 z', {}, diagram);
  line(120, 362, 320, 362, { 'stroke-dasharray': '4 3' }, diagram);
  el('circle', { cx: 220, cy: 380, r: 3, fill: 'none', stroke: '#222', 'stroke-width': 1 }, diagram);

  // 6. Intake manifold (exploded above head, offset left)
  rect(130, 40, 130, 12, {}, diagram);

  // Leader lines + numbers
  const leaders = [
    [340, 46, 360, 52, '6'],
    [320, 75, 348, 82, '1'],
    [290, 141, 348, 118, '2'],
    [340, 216, 360, 222, '3'],
    [330, 262, 366, 258, '4'],
    [322, 364, 356, 352, '5'],
  ];
  leaders.forEach(([x1, y1, x2, y2, n]) => {
    line(x1, y1, x2, y2, { 'stroke-width': 0.9 }, diagram);
    el('circle', { cx: x2 + 7, cy: y2, r: 8.5, fill: '#f3eeda', stroke: '#222', 'stroke-width': 1 }, diagram);
    txt(x2 + 7, y2 + 3.5, n, { 'text-anchor': 'middle', 'font-size': 10, 'font-weight': 'bold' }, diagram);
  });

  // Legend box (Component List)
  rect(382, 52, 122, 214);
  txt(443, 68, 'Component List', { 'text-anchor': 'middle', 'font-size': 11, 'font-weight': 'bold', 'text-decoration': 'underline' });
  const parts = [
    ['1.', 'Cylinder Head'], ['2.', 'Piston Assembly'], ['3.', 'Crankshaft'],
    ['4.', 'Engine Block'], ['5.', 'Oil Pan'], ['6.', 'Intake Manifold'],
    ['7.', 'Valve Spring'], ['8.', 'Connecting Rod'], ['9.', 'Water Pump'],
    ['10.', 'Camshaft'], ['11.', 'Timing Gear'], ['12.', 'Head Gasket'],
    ['13.', 'Exhaust Manifold'], ['14.', 'Main Bearing']
  ];
  parts.forEach((p, i) => {
    const y = 86 + i * 13;
    txt(390, y, p[0], { 'font-size': 9.5 });
    txt(404, y, p[1], { 'font-size': 9.5 });
  });

  // Torque specs box
  rect(20, 400, 300, 76);
  txt(170, 414, 'TORQUE SPECIFICATIONS', { 'text-anchor': 'middle', 'font-size': 11, 'font-weight': 'bold', 'letter-spacing': '1' });
  line(20, 420, 320, 420, { 'stroke-width': 1 });
  line(170, 420, 170, 476, { 'stroke-width': 0.8 });
  const specs = [
    ['Head Bolts', '65-70 ft-lbs'],
    ['Main Bearings', '90-95 ft-lbs'],
    ['Connecting Rods', '45-50 ft-lbs'],
    ['Oil Pan Drain', '15-20 ft-lbs']
  ];
  specs.forEach((s, i) => {
    const y = 433 + i * 11;
    txt(30, y, s[0], { 'font-size': 9.5 });
    txt(180, y, s[1], { 'font-size': 9.5 });
  });
  line(20, 428, 320, 428, { 'stroke-width': 0.5, 'stroke-dasharray': '2 2' });

  // bottom-right small print
  txt(508, 498, 'Manual P/N 49-F-ENG-01, Copyright 1948, Dearborn Motor Company',
    { 'text-anchor': 'end', 'font-size': 6.5, fill: '#555' });

  // subtle fold-line illusion
  line(256, 36, 256, 512, { stroke: '#d8cc9a', 'stroke-width': 1, opacity: 0.35 });
}