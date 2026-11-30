async function render(stage) {
  stage.style.position = 'relative';
  stage.style.width = '512px';
  stage.style.height = '512px';
  stage.style.overflow = 'hidden';
  stage.style.background = 'radial-gradient(ellipse at 50% 45%, #fdfdfc 0%, #f2f1ec 55%, #e7e5de 100%)';

  const NS = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(NS, 'svg');
  svg.setAttribute('width', '512');
  svg.setAttribute('height', '512');
  svg.setAttribute('viewBox', '0 0 512 512');
  svg.style.position = 'absolute';
  svg.style.inset = '0';
  stage.appendChild(svg);

  const defs = document.createElementNS(NS, 'defs');
  svg.appendChild(defs);

  // paper / grain texture
  const grain = document.createElementNS(NS, 'filter');
  grain.setAttribute('id', 'grain');
  grain.setAttribute('x', '0'); grain.setAttribute('y', '0');
  grain.setAttribute('width', '100%'); grain.setAttribute('height', '100%');
  const turbulence = document.createElementNS(NS, 'feTurbulence');
  turbulence.setAttribute('type', 'fractalNoise');
  turbulence.setAttribute('baseFrequency', '0.9');
  turbulence.setAttribute('numOctaves', '2');
  turbulence.setAttribute('stitchTiles', 'stitch');
  grain.appendChild(turbulence);
  const gcm = document.createElementNS(NS, 'feColorMatrix');
  gcm.setAttribute('type', 'saturate');
  gcm.setAttribute('values', '0');
  grain.appendChild(gcm);
  const gb = document.createElementNS(NS, 'feComponentTransfer');
  gb.setAttribute('result', 'n');
  const ffc = document.createElementNS(NS, 'feFuncA');
  ffc.setAttribute('type', 'linear');
  ffc.setAttribute('slope', '0.10');
  ffc.setAttribute('intercept', '0');
  gb.appendChild(ffc);
  grain.appendChild(gb);
  defs.appendChild(grain);

  // hatching patterns
  const mkPattern = (id, angle, gap) => {
    const p = document.createElementNS(NS, 'pattern');
    p.setAttribute('id', id);
    p.setAttribute('patternUnits', 'userSpaceOnUse');
    p.setAttribute('width', gap); p.setAttribute('height', gap);
    p.setAttribute('patternTransform', `rotate(${angle})`);
    const l = document.createElementNS(NS, 'line');
    l.setAttribute('x1', '0'); l.setAttribute('y1', '0');
    l.setAttribute('x2', '0'); l.setAttribute('y2', String(gap));
    l.setAttribute('stroke', '#20242a');
    l.setAttribute('stroke-width', '0.7');
    p.appendChild(l);
    defs.appendChild(p);
  };
  mkPattern('hatch1', 45, 7);
  mkPattern('hatch2', -45, 6);
  mkPattern('hatchDense', 45, 4);
  mkPattern('hatchTree', 40, 9);

  const g = document.createElementNS(NS, 'g');
  svg.appendChild(g);

  const C = {
    stroke: '#1c2026',
    thick: '#14181d',
    mid: '#3a4049',
    light: '#5b626c'
  };
  const inr = (tag, attrs) => {
    const e = document.createElementNS(NS, tag);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    g.appendChild(e);
    return e;
  };

  // ground
  const groundY = 410;
  inr('line', { x1: 0, y1: groundY, x2: 512, y2: groundY, stroke: C.thick, 'stroke-width': 2.4, 'stroke-linecap': 'round' });

  // lawn shading (light hatch band)
  inr('rect', { x: 40, y: groundY + 4, width: 432, height: 60, fill: 'url(#hatch2)', opacity: 0.18 });

  // grass blades
  let grass = '';
  for (let i = 0; i < 260; i++) {
    const x = 6 + Math.random() * 500;
    const top = groundY + Math.random() * 6 - 4;
    const h = 5 + Math.random() * 9;
    const lean = (Math.random() * 6 - 3).toFixed(1);
    grass += `M${x.toFixed(1)},${(groundY + 2).toFixed(1)} q${(Math.random()*3-1.5).toFixed(1)},${(-h*0.5).toFixed(1)} ${lean},${(-h).toFixed(1)} `;
  }
  inr('path', { d: grass, stroke: C.mid, 'stroke-width': 0.6, fill: 'none', opacity: 0.55, 'stroke-linecap': 'round' });

  // path to door
  const path = inr('path', {
    d: 'M214,470 L298,470 L284,410 L228,410 Z',
    fill: '#fbfaf7', stroke: C.thick, 'stroke-width': 1.8
  });
  let pstone = '';
  for (let i = 0; i < 5; i++) {
    const y = 412 + i * 12;
    const t = (y - 410) / 60;
    const w = 56 - t * 24;
    const x = 256 - w / 2;
    pstone += `M${x.toFixed(1)},${y.toFixed(1)} L${(x + w).toFixed(1)},${y.toFixed(1)} `;
  }
  inr('path', { d: pstone, stroke: C.light, 'stroke-width': 0.8, fill: 'none', opacity: 0.7 });

  // ---- House ----
  const wallL = 96, wallR = 416, wallTop = 150, wallBot = 410;
  const gableApexX = 256, gableApexY = 56;
  const eaveL = 82, eaveR = 430;

  // wall fill
  inr('rect', { x: wallL, y: wallTop, width: wallR - wallL, height: wallBot - wallTop, fill: '#fefefc', stroke: 'none' });

  // roof
  const roof = inr('path', {
    d: `M${eaveL - 6},${wallTop} L${gableApexX},${gableApexY} L${eaveR + 6},${wallTop} L${eaveR - 24},${wallTop} L${gableApexX},${gableApexY + 22} L${eaveL + 24},${wallTop} Z`,
    fill: '#f3f2ee', stroke: C.thick, 'stroke-width': 2.2, 'stroke-linejoin': 'round'
  });
  // roof hatch
  inr('path', {
    d: `M${eaveL - 6},${wallTop} L${gableApexX},${gableApexY} L${eaveR + 6},${wallTop}`,
    fill: 'url(#hatch1)', stroke: 'none', opacity: 0.5
  });
  // roof edge lines
  inr('line', { x1: eaveL - 6, y1: wallTop, x2: gableApexX, y2: gableApexY, stroke: C.thick, 'stroke-width': 2.4 });
  inr('line', { x1: eaveR + 6, y1: wallTop, x2: gableApexX, y2: gableApexY, stroke: C.thick, 'stroke-width': 2.4 });
  inr('line', { x1: eaveL - 6, y1: wallTop, x2: eaveR + 6, y2: wallTop, stroke: C.thick, 'stroke-width': 2.0 });
  // roof ridge
  inr('line', { x1: gableApexX, y1: gableApexY - 4, x2: gableApexX, y2: gableApexY, stroke: C.thick, 'stroke-width': 1.6 });

  // gable vent
  inr('path', {
    d: 'M240,96 L256,80 L272,96 Z',
    fill: '#fff', stroke: C.thick, 'stroke-width': 1.6, 'stroke-linejoin': 'round'
  });
  inr('line', { x1: 248, y1: 96, x2: 256, y2: 86, stroke: C.mid, 'stroke-width': 1 });
  inr('line', { x1: 264, y1: 96, x2: 256, y2: 86, stroke: C.mid, 'stroke-width': 1 });

  // chimneys
  const chim = (cx) => {
    inr('rect', { x: cx, y: 70, width: 22, height: 42, fill: '#f6f5f1', stroke: C.thick, 'stroke-width': 1.8 });
    inr('rect', { x: cx - 3, y: 66, width: 28, height: 7, fill: '#eef0f2', stroke: C.thick, 'stroke-width': 1.4 });
    inr('line', { x1: cx + 3, y1: 90, x2: cx + 19, y2: 90, stroke: C.light, 'stroke-width': 0.7 });
    inr('line', { x1: cx + 3, y1: 100, x2: cx + 19, y2: 100, stroke: C.light, 'stroke-width': 0.7 });
  };
  chim(356);
  chim(128);

  // floor division line
  inr('line', { x1: wallL, y1: 292, x2: wallR, y2: 292, stroke: C.mid, 'stroke-width': 1.2 });

  // wall outlines
  inr('rect', { x: wallL, y: wallTop, width: wallR - wallL, height: wallBot - wallTop, fill: 'none', stroke: C.thick, 'stroke-width': 2.6 });
  inr('line', { x1: wallL, y1: wallBot, x2: wallR, y2: wallBot, stroke: C.thick, 'stroke-width': 2.6 });

  // foundation / base plinth
  inr('rect', { x: wallL - 4, y: wallBot - 16, width: wallR - wallL + 8, height: 16, fill: '#eceae4', stroke: C.thick, 'stroke-width': 1.6 });
  for (let x = wallL + 4; x < wallR - 4; x += 26)
    inr('line', { x1: x, y1: wallBot - 16, x2: x, y2: wallBot, stroke: C.light, 'stroke-width': 0.7 });

  // siding (horizontal) with slight jitter
  let siding = '';
  for (let y = wallTop + 14; y < wallBot - 18; y += 13) {
    if (y > 280 && y < 304) continue;
    const j = (Math.random() * 1.2 - 0.6);
    siding += `M${wallL + 2},${(y + j).toFixed(1)} L${wallR - 2},${(y + j).toFixed(1)} `;
  }
  inr('path', { d: siding, stroke: C.light, 'stroke-width': 0.5, fill: 'none', opacity: 0.5 });

  // ---- windows ----
  function windowUnit(cx, top, w, h) {
    const l = cx - w / 2, r = cx + w / 2, b = top + h;
    // shadow / recess
    inr('rect', { x: l - 3, y: top - 3, width: w + 6, height: h + 6, fill: 'none', stroke: C.light, 'stroke-width': 1, opacity: 0.6 });
    // sill
    inr('rect', { x: l - 6, y: b, width: w + 12, height: 7, fill: '#f1efe9', stroke: C.thick, 'stroke-width': 1.6 });
    inr('line', { x1: l - 6, y1: b + 2, x2: r + 6, y2: b + 2, stroke: C.light, 'stroke-width': 0.6 });
    // header/cornice
    inr('rect', { x: l - 4, y: top - 7, width: w + 8, height: 6, fill: '#f4f2ed', stroke: C.thick, 'stroke-width': 1.4 });
    // frame
    inr('rect', { x: l, y: top, width: w, height: h, fill: '#ffffff', stroke: C.thick, 'stroke-width': 1.8 });
    // glass tint
    inr('rect', { x: l + 4, y: top + 4, width: w - 8, height: h - 8, fill: '#eef2f6', stroke: 'none' });
    // glazing bars
    inr('line', { x1: cx, y1: top + 4, x2: cx, y2: b - 4, stroke: C.thick, 'stroke-width': 1.4 });
    inr('line', { x1: l + 4, y1: top + h / 2, x2: r - 4, y2: top + h / 2, stroke: C.thick, 'stroke-width': 1.4 });
    // upper sash divider
    inr('line', { x1: l + 4, y1: top + h * 0.42, x2: r - 4, y2: top + h * 0.42, stroke: C.mid, 'stroke-width': 0.9 });
    // muntins upper
    inr('line', { x1: l + 4, y1: top + h * 0.21, x2: cx, y2: top + h * 0.21, stroke: C.light, 'stroke-width': 0.6 });
    inr('line', { x1: cx, y1: top + h * 0.21, x2: r - 4, y2: top + h * 0.21, stroke: C.light, 'stroke-width': 0.6 });
    // reflection
    inr('line', { x1: l + 8, y1: top + h * 0.6, x2: l + w * 0.4, y2: top + h * 0.3, stroke: '#ffffff', 'stroke-width': 1.2, opacity: 0.7 });
    // shadow hatch right side
    inr('path', { d: `M${r},${top} L${r + 7},${top + 4} L${r + 7},${b - 4} L${r},${b} Z`, fill: 'url(#hatchDense)', stroke: 'none', opacity: 0.45 });
  }

  // upper floor windows
  windowUnit(148, 168, 56, 96);
  windowUnit(364, 168, 56, 96);
  // gable window
  windowUnit(256, 110, 44, 56);
  // lower floor windows
  windowUnit(148, 308, 56, 86);
  windowUnit(364, 308, 56, 86);
  // door sidelights
  windowUnit(208, 318, 26, 76);
  windowUnit(304, 318, 26, 76);

  // ---- Door ----
  const doorL = 228, doorR = 284, doorTop = 318, doorBot = 402;
  // door casing
  inr('rect', { x: doorL - 8, y: doorTop - 22, width: (doorR - doorL) + 16, height: (doorBot - doorTop) + 22 + 16, fill: 'none', stroke: C.mid, 'stroke-width': 1, opacity: 0.7 });
  // transom
  inr('rect', { x: doorL, y: doorTop - 20, width: doorR - doorL, height: 16, fill: '#eef2f6', stroke: C.thick, 'stroke-width': 1.6 });
  inr('line', { x1: doorL + 12, y1: doorTop - 20, x2: doorL + 12, y2: doorTop - 4, stroke: C.mid, 'stroke-width': 0.8 });
  inr('line', { x1: 256, y1: doorTop - 20, x2: 256, y2: doorTop - 4, stroke: C.mid, 'stroke-width': 0.8 });
  inr('line', { x1: doorR - 12, y1: doorTop - 20, x2: doorR - 12, y2: doorTop - 4, stroke: C.mid, 'stroke-width': 0.8 });
  // door body
  inr('rect', { x: doorL, y: doorTop, width: doorR - doorL, height: doorBot - doorTop, fill: '#f2f0ea', stroke: C.thick, 'stroke-width': 2.2 });
  // door panels
  const panel = (x, y, w, h) => {
    inr('rect', { x, y, width: w, height: h, fill: 'none', stroke: C.mid, 'stroke-width': 1.2 });
    inr('rect', { x: x + 3, y: y + 3, width: w - 6, height: h - 6, fill: '#eceae4', stroke: C.light, 'stroke-width': 0.6 });
  };
  panel(doorL + 7, doorTop + 8, doorR - doorL - 14, 30);
  panel(doorL + 7, doorTop + 46, doorR - doorL - 14, 46);
  // door handle
  inr('circle', { cx: doorR - 12, cy: doorTop + 52, r: 3.2, fill: '#2a2e34' });
  // step
  inr('rect', { x: doorL - 14, y: doorBot, width: (doorR - doorL) + 28, height: 12, fill: '#e6e4de', stroke: C.thick, 'stroke-width': 1.6 });
  inr('rect', { x: doorL - 22, y: doorBot + 12, width: (doorR - doorL) + 44, height: 10, fill: '#dddad3', stroke: C.thick, 'stroke-width': 1.4 });

  // ---- landscaping ----
  // bushes
  function bush(cx, cy, rx, ry) {
    const p = inr('ellipse', { cx, cy, rx, ry, fill: '#eef0ec', stroke: C.thick, 'stroke-width': 1.4 });
    // hatch
    inr('ellipse', { cx, cy, rx, ry, fill: 'url(#hatch2)', opacity: 0.35 });
    // lumps
    let d = '';
    for (let i = 0; i < 14; i++) {
      const a = (i / 14) * Math.PI * 2;
      const rr = 0.7 + Math.random() * 0.3;
      const px = cx + Math.cos(a) * rx * rr;
      const py = cy + Math.sin(a) * ry * rr;
      d += `M${px.toFixed(1)},${py.toFixed(1)} q${(Math.random()*4-2).toFixed(1)},${(Math.random()*4-2).toFixed(1)} ${(Math.random()*6-3).toFixed(1)},${(Math.random()*6-3).toFixed(1)} `;
    }
    inr('path', { d, stroke: C.mid, 'stroke-width': 0.7, fill: 'none', opacity: 0.6 });
  }
  bush(120, 400, 34, 22);
  bush(392, 400, 34, 22);
  bush(176, 402, 22, 15);
  bush(336, 402, 22, 15);

  // trees
  function tree(cx, groundY, trunkH, crownR) {
    // trunk
    inr('path', {
      d: `M${cx - 5},${groundY} C${cx - 7},${groundY - trunkH * 0.5} ${cx - 4},${groundY - trunkH} ${cx - 4},${groundY - trunkH} L${cx + 4},${groundY - trunkH} C${cx + 4},${groundY - trunkH} ${cx + 7},${groundY - trunkH * 0.5} ${cx + 5},${groundY} Z`,
      fill: '#f3f1ec', stroke: C.thick, 'stroke-width': 1.4
    });
    inr('line', { x1: cx, y1: groundY - 6, x2: cx, y2: groundY - trunkH, stroke: C.light, 'stroke-width': 0.8 });
    // crown
    const ccy = groundY - trunkH - crownR * 0.7;
    inr('ellipse', { cx, cy: ccy, rx: crownR, ry: crownR * 0.92, fill: '#eef0ec', stroke: C.thick, 'stroke-width': 1.6 });
    inr('ellipse', { cx, cy: ccy, rx: crownR, ry: crownR * 0.92, fill: 'url(#hatchTree)', opacity: 0.4 });
    // leaf texture
    let d = '';
    for (let i = 0; i < 60; i++) {
      const a = Math.random() * Math.PI * 2;
      const rr = Math.sqrt(Math.random()) * crownR * 0.9;
      const px = cx + Math.cos(a) * rr;
      const py = ccy + Math.sin(a) * rr * 0.9;
      d += `M${px.toFixed(1)},${py.toFixed(1)} q${(Math.random()*6-3).toFixed(1)},${(Math.random()*6-3).toFixed(1)} ${(Math.random()*8-4).toFixed(1)},${(Math.random()*8-4).toFixed(1)} `;
    }
    inr('path', { d, stroke: C.mid, 'stroke-width': 0.6, fill: 'none', opacity: 0.55 });
  }
  tree(48, 406, 40, 34);
  tree(464, 406, 40, 34);

  // fence hints at edges
  for (let x = 8; x < 78; x += 18)
    inr('line', { x1: x, y1: groundY - 4, x2: x, y2: groundY - 26, stroke: C.mid, 'stroke-width': 1 });
  inr('line', { x1: 6, y1: groundY - 18, x2: 80, y2: groundY - 18, stroke: C.mid, 'stroke-width': 1.2 });
  for (let x = 434; x < 504; x += 18)
    inr('line', { x1: x, y1: groundY - 4, x2: x, y2: groundY - 26, stroke: C.mid, 'stroke-width': 1 });
  inr('line', { x1: 432, y1: groundY - 18, x2: 506, y2: groundY - 18, stroke: C.mid, 'stroke-width': 1.2 });

  // grain overlay
  const grainRect = inr('rect', { x: 0, y: 0, width: 512, height: 512, filter: 'url(#grain)', opacity: 0.35 });
  grainRect.setAttribute('style', 'pointer-events:none; mix-blend-mode:multiply;');

  // subtle vignette
  const vign = inr('rect', { x: 0, y: 0, width: 512, height: 512, fill: 'none' });
  const vg = document.createElementNS(NS, 'radialGradient');
  vg.setAttribute('id', 'vig');
  vg.appendChild((() => { const s = document.createElementNS(NS, 'stop'); s.setAttribute('offset', '0%'); s.setAttribute('stop-color', '#000000'); s.setAttribute('stop-opacity', '0'); return s; })());
  vg.appendChild((() => { const s = document.createElementNS(NS, 'stop'); s.setAttribute('offset', '78%'); s.setAttribute('stop-color', '#000000'); s.setAttribute('stop-opacity', '0'); return s; })());
  vg.appendChild((() => { const s = document.createElementNS(NS, 'stop'); s.setAttribute('offset', '100%'); s.setAttribute('stop-color', '#000000'); s.setAttribute('stop-opacity', '0.18'); return s; })());
  defs.appendChild(vg);
  inr('rect', { x: 0, y: 0, width: 512, height: 512, fill: 'url(#vig)', 'pointer-events': 'none' });
}