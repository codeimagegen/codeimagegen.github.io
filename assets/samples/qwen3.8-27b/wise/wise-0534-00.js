async function render(stage) {
  const W = 512, H = 512;
  stage.innerHTML = '';
  stage.style.position = 'relative';
  stage.style.width = W + 'px';
  stage.style.height = H + 'px';
  stage.style.overflow = 'hidden';
  stage.style.background = '#000';

  const svgNS = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(svgNS, 'svg');
  svg.setAttribute('width', W);
  svg.setAttribute('height', H);
  svg.setAttribute('viewBox', `0 0 ${W} ${H}`);

  const defs = document.createElementNS(svgNS, 'defs');
  svg.appendChild(defs);

  // helper
  function el(name, attrs = {}) {
    const e = document.createElementNS(svgNS, name);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    return e;
  }
  function g(parent, attrs = {}) {
    const e = el('g', attrs);
    parent.appendChild(e);
    return e;
  }
  function add(parent, name, attrs = {}) {
    const e = el(name, attrs);
    parent.appendChild(e);
    return e;
  }

  // ---------- GRADIENTS ----------
  const skyG = add(defs, 'linearGradient', { id: 'skyG', x1: '0', y1: '0', x2: '0', y2: '1' });
  add(skyG, 'stop', { offset: '0%', 'stop-color': '#f9c74f' });
  add(skyG, 'stop', { offset: '30%', 'stop-color': '#f4a261' });
  add(skyG, 'stop', { offset: '60%', 'stop-color': '#e76f51' });
  add(skyG, 'stop', { offset: '100%', 'stop-color': '#9c2b6e' });

  const sunG = add(defs, 'radialGradient', { id: 'sunG', cx: '0.5', cy: '0.5', r: '0.5' });
  add(sunG, 'stop', { offset: '0%', 'stop-color': '#fff9e6' });
  add(sunG, 'stop', { offset: '40%', 'stop-color': '#ffe082' });
  add(sunG, 'stop', { offset: '100%', 'stop-color': 'rgba(255,200,80,0)' });

  const fieldG = add(defs, 'linearGradient', { id: 'fieldG', x1: '0', y1: '0', x2: '0', y2: '1' });
  add(fieldG, 'stop', { offset: '0%', 'stop-color': '#c97b29' });
  add(fieldG, 'stop', { offset: '40%', 'stop-color': '#a85f1a' });
  add(fieldG, 'stop', { offset: '100%', 'stop-color': '#7a4413' });

  const fenceG = add(defs, 'linearGradient', { id: 'fenceG', x1: '0', y1: '0', x2: '0', y2: '1' });
  add(fenceG, 'stop', { offset: '0%', 'stop-color': '#5a3a1a' });
  add(fenceG, 'stop', { offset: '100%', 'stop-color': '#3d2810' });

  const pumpColors = [
    ['#ff8c00', '#e07000', '#b35200'], // orange
    ['#ffb347', '#f09a2e', '#c47517'], // light orange
    ['#e07b39', '#c25a1e', '#8f3f10'], // deep orange
    ['#ff9933', '#e8801b', '#b36010'], // golden orange
  ];

  // pumpkin gradient factory
  let pumpGradCount = 0;
  function makePumpGrad(colors) {
    const id = 'pumpG' + (pumpGradCount++);
    const gr = add(defs, 'radialGradient', { id, cx: '0.4', cy: '0.35', r: '0.75' });
    add(gr, 'stop', { offset: '0%', 'stop-color': colors[0] });
    add(gr, 'stop', { offset: '55%', 'stop-color': colors[1] });
    add(gr, 'stop', { offset: '100%', 'stop-color': colors[2] });
    return id;
  }

  // ---------- SKY ----------
  add(svg, 'rect', { x: 0, y: 0, width: W, height: 320, fill: 'url(#skyG)' });

  // sun
  add(svg, 'circle', { cx: 390, cy: 80, r: 90, fill: 'url(#sunG)', opacity: 0.75 });
  add(svg, 'circle', { cx: 390, cy: 80, r: 30, fill: '#fff9e0', opacity: 0.95 });

  // clouds
  const clouds = [
    { x: 80, y: 70, s: 0.9 },
    { x: 220, y: 50, s: 1.1 },
    { x: 140, y: 110, s: 0.7 },
    { x: 340, y: 100, s: 0.6 },
  ];
  const cloudsG = g(svg, { opacity: 0.5 });
  clouds.forEach(c => {
    const cg = g(cloudsG, { transform: `translate(${c.x},${c.y}) scale(${c.s})` });
    const cw = '#fff3d6';
    add(cg, 'ellipse', { cx: 0, cy: 0, rx: 50, ry: 18, fill: cw });
    add(cg, 'ellipse', { cx: 30, cy: -8, rx: 38, ry: 16, fill: cw });
    add(cg, 'ellipse', { cx: -30, cy: -5, rx: 35, ry: 14, fill: cw });
    add(cg, 'ellipse', { cx: 10, cy: 8, rx: 42, ry: 15, fill: cw });
  });

  // distant birds
  const birdsG = g(svg, { stroke: '#5a3a2a', 'stroke-width': 1.2, fill: 'none', opacity: 0.5 });
  [[100, 140], [130, 130], [160, 145], [420, 160], [450, 150], [200, 100]].forEach(([bx, by]) => {
    add(birdsG, 'path', { d: `M${bx - 6},${by} Q${bx - 3},${by - 4} ${bx},${by} Q${bx + 3},${by - 4} ${bx + 6},${by}` });
  });

  // ---------- FENCE (background) ----------
  const fenceY = 280;
  const fenceG2 = g(svg, { transform: `translate(0,${fenceY - 28})` });
  // posts
  for (let px = 0; px <= W; px += 56) {
    const h = 55 + Math.random() * 8;
    add(fenceG2, 'rect', {
      x: px, y: 0, width: 6, height: h,
      rx: 1, fill: fenceG.id === 'fenceG' ? '#5a3a1a' : 'url(#fenceG)',
      stroke: '#2e1d0a', 'stroke-width': 0.5,
    });
    add(fenceG2, 'path', { d: `M${px - 1},0 L${px + 3},${-5} L${px + 7},0 Z`, fill: '#5a3a1a' });
  }
  // rails
  add(fenceG2, 'rect', { x: 0, y: 14, width: W, height: 5, fill: 'url(#fenceG)', stroke: '#2e1d0a', 'stroke-width': 0.5 });
  add(fenceG2, 'rect', { x: 0, y: 38, width: W, height: 5, fill: 'url(#fenceG)', stroke: '#2e1d0a', 'stroke-width': 0.5 });

  // ---------- FIELD ----------
  const fieldY = 280;
  add(svg, 'rect', { x: 0, y: fieldY, width: W, height: H - fieldY, fill: 'url(#fieldG)' });

  // field rows (curved soil ridges)
  const rowsG = g(svg, { opacity: 0.5 });
  for (let i = 0; i < 8; i++) {
    const ry = fieldY + 10 + i * 18;
    const amp = 2 + i * 0.4;
    const freq = 0.015 - i * 0.001;
    let d = `M0,${ry}`;
    for (let x = 0; x <= W; x += 8) {
      d += ` L${x},${ry + Math.sin(x * freq + i * 0.8) * amp}`;
    }
    add(rowsG, 'path', {
      d: d,
      fill: 'none',
      stroke: i % 2 === 0 ? '#6b3a10' : '#8a4f1a',
      'stroke-width': 2 + i * 0.3,
      opacity: 0.6 - i * 0.05,
    });
  }

  // ---------- TREES (autumn) ----------
  function drawTree(x, y, scale, leafColors) {
    const tg = g(svg, { transform: `translate(${x},${y}) scale(${scale})` });
    // trunk
    add(tg, 'path', {
      d: 'M-8,0 C-10,-20 -6,-40 -4,-60 L4,-60 C6,-40 10,-20 8,0 Z',
      fill: '#4a2f14', stroke: '#2e1a08', 'stroke-width': 0.5,
    });
    // branches
    add(tg, 'path', { d: 'M-3,-50 C-15,-55 -25,-50 -30,-45', fill: 'none', stroke: '#4a2f14', 'stroke-width': 3 });
    add(tg, 'path', { d: 'M3,-55 C15,-60 28,-55 35,-48', fill: 'none', stroke: '#4a2f14', 'stroke-width': 3 });

    // foliage clusters
    const clusters = [
      { cx: 0, cy: -70, r: 32 },
      { cx: -25, cy: -60, r: 24 },
      { cx: 25, cy: -58, r: 26 },
      { cx: -10, cy: -85, r: 22 },
      { cx: 15, cy: -80, r: 20 },
      { cx: 0, cy: -55, r: 25 },
    ];
    clusters.forEach(c => {
      const color = leafColors[Math.floor(Math.random() * leafColors.length)];
      add(tg, 'circle', {
        cx: c.cx, cy: c.cy, r: c.r,
        fill: color, opacity: 0.85,
      });
      // darker shadow
      add(tg, 'circle', {
        cx: c.cx + 3, cy: c.cy + 3, r: c.r * 0.6,
        fill: '#5a2a0a', opacity: 0.3,
      });
    });
    return tg;
  }

  const autumnColors = ['#d44a1a', '#e07b39', '#c25a1e', '#b83a10', '#f09a2e', '#a0420f', '#e85d20'];

  // Left tree
  drawTree(40, 280, 0.85, autumnColors);
  // Right tree
  drawTree(470, 275, 1.0, autumnColors);

  // ---------- PUMPKINS ----------
  function drawPumpkin(cx, cy, size, colorSet, rotation = 0) {
    const gradId = makePumpGrad(colorSet);
    const pg = g(svg, { transform: `translate(${cx},${cy}) rotate(${rotation})` });

    const s = size;
    const w = s * 1.2;   // width
    const h = s;         // height

    // shadow
    add(pg, 'ellipse', { cx: 0, cy: h * 0.15, rx: w * 0.55, ry: s * 0.15, fill: 'rgba(0,0,0,0.25)' });

    // main pumpkin body - multiple overlapping ellipses for the ribbed look
    const numRibs = 5;
    for (let i = 0; i < numRibs; i++) {
      const rx = (w * (1 - Math.abs(i - 2) * 0.15)) / 2;
      const ox = (i - 2) * (w / (numRibs + 1)) * 0.7;
      add(pg, 'ellipse', {
        cx: ox, cy: 0,
        rx: rx, ry: h * 0.52,
        fill: `url(#${gradId})`,
        opacity: 0.85,
        stroke: colorSet[2],
        'stroke-width': 0.8,
      });
    }

    // central highlight
    add(pg, 'ellipse', {
      cx: -w * 0.12, cy: -h * 0.12,
      rx: w * 0.22, ry: h * 0.25,
      fill: 'rgba(255,255,220,0.25)',
    });

    // stem
    const stemH = s * 0.35;
    add(pg, 'path', {
      d: `M-3,${-h * 0.48} C-4,${-h * 0.48 - stemH * 0.5} -2,${-h * 0.48 - stemH} 2,${-h * 0.48 - stemH * 0.9} C4,${-h * 0.48 - stemH * 0.4} 3,${-h * 0.48 - stemH * 0.2} 4,${-h * 0.48}`,
      fill: '#5a7a30', stroke: '#3a5a1a', 'stroke-width': 0.8,
    });

    // leaf on stem
    add(pg, 'path', {
      d: `M${-h * 0.48 - stemH * 0.7},${-3} C${-h * 0.48 - stemH * 0.85},${-h * 0.48 - stemH * 0.9} ${-h * 0.48 - stemH * 0.7},${-h * 0.48 - stemH * 1.1} ${-h * 0.48 - stemH * 0.5},${-h * 0.48 - stemH * 1.05}`,
      fill: '#6a9a35', stroke: '#4a6a1a', 'stroke-width': 0.5,
    });

    return pg;
  }

  // Place pumpkins in the field
  const pumpkinPositions = [
    // back row (smaller, further)
    { x: 80, y: 310, s: 14, c: 0, rot: -5 },
    { x: 140, y: 315, s: 12, c: 1, rot: 8 },
    { x: 210, y: 308, s: 15, c: 2, rot: -3 },
    { x: 280, y: 312, s: 13, c: 0, rot: 5 },
    { x: 350, y: 309, s: 16, c: 3, rot: -7 },
    { x: 420, y: 314, s: 12, c: 1, rot: 3 },
    // middle row
    { x: 50, y: 360, s: 22, c: 2, rot: 4 },
    { x: 120, y: 355, s: 25, c: 0, rot: -6 },
    { x: 200, y: 358, s: 20, c: 3, rot: 7 },
    { x: 270, y: 362, s: 24, c: 1, rot: -4 },
    { x: 340, y: 356, s: 21, c: 2, rot: 6 },
    { x: 410, y: 360, s: 26, c: 0, rot: -8 },
    { x: 470, y: 358, s: 19, c: 3, rot: 3 },
    // front row (larger, closer)
    { x: 70, y: 420, s: 34, c: 1, rot: -3 },
    { x: 160, y: 425, s: 30, c: 0, rot: 6 },
    { x: 250, y: 418, s: 36, c: 2, rot: -5 },
    { x: 340, y: 422, s: 32, c: 3, rot: 4 },
    { x: 430, y: 420, s: 35, c: 1, rot: -7 },
    // extra front
    { x: 30, y: 470, s: 40, c: 0, rot: 3 },
    { x: 130, y: 475, s: 38, c: 3, rot: -4 },
    { x: 230, y: 468, s: 42, c: 1, rot: 5 },
    { x: 330, y: 472, s: 39, c: 2, rot: -6 },
    { x: 430, y: 470, s: 41, c: 0, rot: 4 },
    { x: 500, y: 475, s: 37, c: 3, rot: -3 },
  ];

  pumpkinPositions.forEach(p => {
    drawPumpkin(p.x, p.y, p.s, pumpColors[p.c], p.rot);
  });

  // ---------- FALLING LEAVES ----------
  const leafG = g(svg, { opacity: 0.7 });
  const leafShapes = [
    'M0,-8 C4,-4 6,0 4,6 C2,4 -2,4 -4,6 C-6,0 -4,-4 0,-8 Z',
    'M0,-6 C5,-3 5,2 3,7 C1,5 -1,5 -3,7 C-5,2 -5,-3 0,-6 Z',
    'M0,-7 C3,-5 7,-2 6,3 C4,1 -4,1 -6,3 C-7,-2 -3,-5 0,-7 Z',
  ];
  const leafColorsArr = ['#d44a1a', '#e07b39', '#c25a1e', '#f09a2e', '#a0420f', '#e85d20', '#b83a10', '#cc7030'];

  for (let i = 0; i < 25; i++) {
    const lx = Math.random() * W;
    const ly = Math.random() * (H - 80) + 20;
    const ls = 0.4 + Math.random() * 0.6;
    const lr = Math.random() * 360;
    const lc = leafColorsArr[Math.floor(Math.random() * leafColorsArr.length)];
    const shape = leafShapes[Math.floor(Math.random() * leafShapes.length)];
    add(leafG, 'path', {
      d: shape,
      transform: `translate(${lx},${ly}) rotate(${lr}) scale(${ls})`,
      fill: lc,
      opacity: 0.5 + Math.random() * 0.4,
    });
  }

  // ---------- FOREGROUND GROUND (bottom strip) ----------
  add(svg, 'rect', { x: 0, y: H - 30, width: W, height: 30, fill: '#5a3510', opacity: 0.6 });
  // grass tufts
  const grassG = g(svg, { opacity: 0.7 });
  for (let i = 0; i < 40; i++) {
    const gx = Math.random() * W;
    const gy = H - 30 + Math.random() * 10;
    const gh = 6 + Math.random() * 10;
    const gc = ['#6a5a1a', '#7a6a20', '#8a7a2a'][Math.floor(Math.random() * 3)];
    add(grassG, 'path', {
      d: `M${gx},${gy} C${gx - 2},${gy - gh * 0.5} ${gx - 1},${gy - gh} ${gx},${gy - gh} C${gx + 1},${gy - gh} ${gx + 2},${gy - gh * 0.5} ${gx},${gy}`,
      fill: gc,
      stroke: 'none',
    });
  }

  // scattered leaves on ground
  const groundLeaves = g(svg, { opacity: 0.6 });
  for (let i = 0; i < 30; i++) {
    const gx = Math.random() * W;
    const gy = H - 25 + Math.random() * 20;
    const gs = 0.3 + Math.random() * 0.4;
    const gr = Math.random() * 360;
    const gc = leafColorsArr[Math.floor(Math.random() * leafColorsArr.length)];
    const shape = leafShapes[Math.floor(Math.random() * leafShapes.length)];
    add(groundLeaves, 'path', {
      d: shape,
      transform: `translate(${gx},${gy}) rotate(${gr}) scale(${gs})`,
      fill: gc,
    });
  }

  // ---------- SUBTLE VIGNETTE ----------
  const vgG = add(defs, 'radialGradient', { id: 'vgG', cx: '0.5', cy: '0.5', r: '0.7' });
  add(vgG, 'stop', { offset: '0%', 'stop-color': 'rgba(0,0,0,0)' });
  add(vgG, 'stop', { offset: '70%', 'stop-color': 'rgba(0,0,0,0)' });
  add(vgG, 'stop', { offset: '100%', 'stop-color': 'rgba(0,0,0,0.35)' });
  add(svg, 'rect', { x: 0, y: 0, width: W, height: H, fill: 'url(#vgG)' });

  stage.appendChild(svg);
}