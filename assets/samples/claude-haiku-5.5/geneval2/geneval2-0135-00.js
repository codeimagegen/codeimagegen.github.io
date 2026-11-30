async function render(stage) {
  stage.innerHTML = '';
  stage.style.position = 'relative';
  stage.style.overflow = 'hidden';

  const NS = 'http://www.w3.org/2000/svg';
  const el = (tag, attrs = {}, parent) => {
    const e = document.createElementNS(NS, tag);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  };

  const svg = el('svg', { width: 512, height: 512, viewBox: '0 0 512 512' });
  stage.appendChild(svg);

  // ---------- Definitions ----------
  const defs = el('defs', {}, svg);

  const wallGrad = el('linearGradient', { id: 'wall', x1: 0, y1: 0, x2: 0, y2: 1 }, defs);
  el('stop', { offset: '0%', 'stop-color': '#d8c7a8' }, wallGrad);
  el('stop', { offset: '100%', 'stop-color': '#b09a78' }, wallGrad);

  const floorGrad = el('linearGradient', { id: 'floor', x1: 0, y1: 0, x2: 0, y2: 1 }, defs);
  el('stop', { offset: '0%', 'stop-color': '#7a4f2e' }, floorGrad);
  el('stop', { offset: '100%', 'stop-color': '#4a2d18' }, floorGrad);

  const vignette = el('radialGradient', { id: 'vig', cx: '50%', cy: '45%', r: '70%' }, defs);
  el('stop', { offset: '60%', 'stop-color': '#000', 'stop-opacity': 0 }, vignette);
  el('stop', { offset: '100%', 'stop-color': '#000', 'stop-opacity': 0.45 }, vignette);

  // Striped fabric pattern for chairs
  const stripe = el('pattern', { id: 'stripe', width: 22, height: 10, patternUnits: 'userSpaceOnUse' }, defs);
  el('rect', { width: 22, height: 10, fill: '#f3ead8' }, stripe);
  el('rect', { width: 11, height: 10, fill: '#9b2c2c' }, stripe);

  const stripeFrame = el('pattern', { id: 'stripeAlt', width: 14, height: 10, patternUnits: 'userSpaceOnUse', patternTransform: 'rotate(90)' }, defs);
  el('rect', { width: 14, height: 10, fill: '#2f5d6e' }, stripeFrame);
  el('rect', { width: 7, height: 10, fill: '#e9dfc9' }, stripeFrame);

  const woodGrad = el('linearGradient', { id: 'wood', x1: 0, y1: 0, x2: 1, y2: 0 }, defs);
  el('stop', { offset: '0%', 'stop-color': '#5a3418' }, woodGrad);
  el('stop', { offset: '50%', 'stop-color': '#8c5a2b' }, woodGrad);
  el('stop', { offset: '100%', 'stop-color': '#4a2a12' }, woodGrad);

  // Fur texture filter
  const furFilter = el('filter', { id: 'fur', x: '-20%', y: '-20%', width: '140%', height: '140%' }, defs);
  el('feTurbulence', { type: 'fractalNoise', baseFrequency: 0.09, numOctaves: 3, seed: 7, result: 'noise' }, furFilter);
  el('feDisplacementMap', { in: 'SourceGraphic', in2: 'noise', scale: 14, xChannelSelector: 'R', yChannelSelector: 'G' }, furFilter);

  const softBlur = el('filter', { id: 'soft', x: '-50%', y: '-50%', width: '200%', height: '200%' }, defs);
  el('feGaussianBlur', { stdDeviation: 6 }, softBlur);

  const maneGrad = el('radialGradient', { id: 'mane', cx: '50%', cy: '45%', r: '60%' }, defs);
  el('stop', { offset: '0%', 'stop-color': '#c77d2a' }, maneGrad);
  el('stop', { offset: '60%', 'stop-color': '#8a4b14' }, maneGrad);
  el('stop', { offset: '100%', 'stop-color': '#4a2508' }, maneGrad);

  const lionGrad = el('radialGradient', { id: 'lion', cx: '45%', cy: '40%', r: '65%' }, defs);
  el('stop', { offset: '0%', 'stop-color': '#e8b463' }, lionGrad);
  el('stop', { offset: '70%', 'stop-color': '#c58a3e' }, lionGrad);
  el('stop', { offset: '100%', 'stop-color': '#8c5a22' }, lionGrad);

  const bodyGrad = el('linearGradient', { id: 'body', x1: 0, y1: 0, x2: 1, y2: 1 }, defs);
  el('stop', { offset: '0%', 'stop-color': '#d69a4c' }, bodyGrad);
  el('stop', { offset: '100%', 'stop-color': '#7f4c1d' }, bodyGrad);

  // ---------- Room ----------
  el('rect', { x: 0, y: 0, width: 512, height: 330, fill: 'url(#wall)' }, svg);
  // Subtle wall light
  el('ellipse', { cx: 300, cy: 90, rx: 220, ry: 140, fill: '#fff6dc', opacity: 0.18, filter: 'url(#soft)' }, svg);
  el('polygon', { points: '0,330 512,330 512,512 0,512', fill: 'url(#floor)' }, svg);
  // Floorboard lines (perspective)
  for (let i = -4; i <= 10; i++) {
    el('line', {
      x1: 256 + i * 30, y1: 330, x2: 256 + i * 90, y2: 512,
      stroke: '#2e1a0c', 'stroke-width': 1.2, opacity: 0.5
    }, svg);
  }
  // Baseboard
  el('rect', { x: 0, y: 322, width: 512, height: 10, fill: '#efe4cc' }, svg);
  el('line', { x1: 0, y1: 322, x2: 512, y2: 322, stroke: '#9a8660', 'stroke-width': 1 }, svg);

  // ---------- Chair builder ----------
  function chair(x, baseY, s, flip = false) {
    const g = el('g', { transform: `translate(${x},${baseY}) scale(${flip ? -s : s}, ${s})` }, svg);

    // Contact shadow
    el('ellipse', { cx: 0, cy: 4, rx: 70, ry: 10, fill: '#000', opacity: 0.4, filter: 'url(#soft)' }, g);

    // Back legs
    el('rect', { x: -50, y: -150, width: 9, height: 150, fill: 'url(#wood)', rx: 3 }, g);
    el('rect', { x: 41, y: -150, width: 9, height: 150, fill: 'url(#wood)', rx: 3 }, g);

    // Backrest with stripes
    el('rect', { x: -48, y: -235, width: 96, height: 95, rx: 10, fill: 'url(#stripe)', stroke: '#3a1f0c', 'stroke-width': 3 }, g);
    // Backrest inner highlight
    el('rect', { x: -40, y: -228, width: 80, height: 80, rx: 8, fill: 'none', stroke: '#ffffff', 'stroke-opacity': 0.18, 'stroke-width': 2 }, g);
    // Top rail
    el('rect', { x: -52, y: -242, width: 104, height: 14, rx: 6, fill: 'url(#wood)' }, g);

    // Seat
    el('rect', { x: -60, y: -160, width: 120, height: 24, rx: 8, fill: 'url(#stripeAlt)', stroke: '#3a1f0c', 'stroke-width': 3 }, g);
    el('rect', { x: -58, y: -160, width: 116, height: 6, rx: 3, fill: '#ffffff', 'fill-opacity': 0.15 }, g);

    // Front legs (tapered)
    el('path', { d: 'M -52 -136 L -58 0 L -44 0 L -40 -136 Z', fill: 'url(#wood)' }, g);
    el('path', { d: 'M 52 -136 L 58 0 L 44 0 L 40 -136 Z', fill: 'url(#wood)' }, g);

    // Stretcher
    el('rect', { x: -48, y: -64, width: 96, height: 6, fill: 'url(#wood)' }, g);

    return g;
  }

  // Back chair (smaller, further away)
  chair(256, 345, 0.72);
  // Left and right chairs (closer)
  chair(92, 442, 1.05);
  chair(430, 442, 1.05, true);

  // ---------- Lion ----------
  const lion = el('g', { transform: 'translate(256,470) scale(1.0)' }, svg);

  // Lion shadow
  el('ellipse', { cx: 0, cy: 6, rx: 120, ry: 16, fill: '#000', opacity: 0.45, filter: 'url(#soft)' }, lion);

  // Tail (behind body, curling)
  el('path', {
    d: 'M 70 -40 C 120 -30, 130 -90, 100 -110 C 90 -118, 80 -105, 92 -98',
    fill: 'none', stroke: '#8c5a22', 'stroke-width': 9, 'stroke-linecap': 'round'
  }, lion);
  el('ellipse', { cx: 92, cy: -96, rx: 10, ry: 13, fill: '#4a2508' }, lion);

  // Body (seated/crouched)
  el('path', {
    d: 'M -80 0 C -95 -60, -70 -130, 0 -135 C 70 -135, 95 -60, 80 0 Z',
    fill: 'url(#body)'
  }, lion);

  // Hind leg
  el('ellipse', { cx: -60, cy: -28, rx: 32, ry: 36, fill: 'url(#body)' }, lion);
  el('ellipse', { cx: -62, cy: -4, rx: 26, ry: 10, fill: '#6b3d16' }, lion);

  // Front legs
  el('rect', { x: -28, y: -60, width: 30, height: 60, rx: 14, fill: 'url(#body)' }, lion);
  el('rect', { x: 2, y: -60, width: 30, height: 60, rx: 14, fill: 'url(#body)' }, lion);
  el('ellipse', { cx: -13, cy: -4, rx: 20, ry: 9, fill: '#6b3d16' }, lion);
  el('ellipse', { cx: 17, cy: -4, rx: 20, ry: 9, fill: '#6b3d16' }, lion);
  // Claws
  for (const cx of [-22, -13, -4, 10, 17, 26]) {
    el('path', { d: `M ${cx} -2 l 2 5 l 2 -5 Z`, fill: '#f2ead6' }, lion);
  }

  // Mane (furry, textured)
  const maneGroup = el('g', { filter: 'url(#fur)' }, lion);
  const maneCx = 0, maneCy = -190;
  for (let i = 0; i < 28; i++) {
    const a = (i / 28) * Math.PI * 2;
    const r = 78 + (i % 3) * 6;
    const x = maneCx + Math.cos(a) * r * 0.9;
    const y = maneCy + Math.sin(a) * r;
    el('ellipse', {
      cx: x, cy: y, rx: 26, ry: 22,
      fill: 'url(#mane)',
      transform: `rotate(${(a * 180) / Math.PI} ${x} ${y})`
    }, maneGroup);
  }
  el('ellipse', { cx: maneCx, cy: maneCy, rx: 80, ry: 88, fill: 'url(#mane)' }, maneGroup);

  // Face
  el('ellipse', { cx: 0, cy: maneCy + 6, rx: 52, ry: 56, fill: 'url(#lion)' }, lion);

  // Ears
  el('circle', { cx: -36, cy: maneCy - 46, r: 13, fill: '#b87533' }, lion);
  el('circle', { cx: -36, cy: maneCy - 46, r: 7, fill: '#7a4416' }, lion);
  el('circle', { cx: 36, cy: maneCy - 46, r: 13, fill: '#b87533' }, lion);
  el('circle', { cx: 36, cy: maneCy - 46, r: 7, fill: '#7a4416' }, lion);

  // Muzzle
  el('ellipse', { cx: 0, cy: maneCy + 34, rx: 24, ry: 18, fill: '#f0cf96' }, lion);

  // Eyes
  for (const ex of [-20, 20]) {
    el('ellipse', { cx: ex, cy: maneCy - 2, rx: 9, ry: 6, fill: '#f8f1d8' }, lion);
    el('ellipse', { cx: ex, cy: maneCy - 2, rx: 4.5, ry: 5, fill: '#b8860b' }, lion);
    el('ellipse', { cx: ex, cy: maneCy - 2, rx: 1.6, ry: 4, fill: '#111' }, lion);
    // Brow
    el('path', { d: `M ${ex - 11} ${maneCy - 10} Q ${ex} ${maneCy - 15} ${ex + 11} ${maneCy - 10}`, stroke: '#5a3212', 'stroke-width': 2.5, fill: 'none' }, lion);
  }

  // Nose
  el('path', { d: `M -8 ${maneCy + 20} Q 0 ${maneCy + 14} 8 ${maneCy + 20} Q 0 ${maneCy + 30} -8 ${maneCy + 20} Z`, fill: '#2a1608' }, lion);
  el('path', { d: `M 0 ${maneCy + 28} L 0 ${maneCy + 38}`, stroke: '#2a1608', 'stroke-width': 2 }, lion);

  // Mouth
  el('path', { d: `M -14 ${maneCy + 40} Q 0 ${maneCy + 48} 14 ${maneCy + 40}`, stroke: '#2a1608', 'stroke-width': 2, fill: 'none' }, lion);
  el('path', { d: `M -4 ${maneCy + 42} L -2 ${maneCy + 52} L 0 ${maneCy + 43}`, fill: '#fbf6e8' }, lion);
  el('path', { d: `M 4 ${maneCy + 42} L 2 ${maneCy + 52} L 0 ${maneCy + 43}`, fill: '#fbf6e8' }, lion);

  // Whiskers
  for (const side of [-1, 1]) {
    for (let k = 0; k < 3; k++) {
      el('line', {
        x1: side * 14, y1: maneCy + 30 + k * 3,
        x2: side * 58, y2: maneCy + 24 + k * 6,
        stroke: '#3a2010', 'stroke-width': 0.8, opacity: 0.7
      }, lion);
    }
  }

  // Highlights on fur for realism
  el('ellipse', { cx: -22, cy: maneCy - 24, rx: 16, ry: 9, fill: '#fff2c8', opacity: 0.25, filter: 'url(#soft)' }, lion);
  el('ellipse', { cx: -40, cy: -95, rx: 18, ry: 30, fill: '#ffe2a0', opacity: 0.2, filter: 'url(#soft)' }, lion);

  // ---------- Final lighting ----------
  el('rect', { x: 0, y: 0, width: 512, height: 512, fill: 'url(#vig)', 'pointer-events': 'none' }, svg);
}