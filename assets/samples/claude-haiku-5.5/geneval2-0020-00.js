async function render(stage) {
  stage.innerHTML = '';
  stage.style.position = 'relative';
  stage.style.overflow = 'hidden';

  const NS = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(NS, 'svg');
  svg.setAttribute('viewBox', '0 0 512 512');
  svg.setAttribute('width', '512');
  svg.setAttribute('height', '512');
  svg.style.display = 'block';
  stage.appendChild(svg);

  const el = (tag, attrs = {}, parent) => {
    const n = document.createElementNS(NS, tag);
    for (const k in attrs) n.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(n);
    return n;
  };

  const defs = el('defs', {}, svg);

  // Sky
  const sky = el('linearGradient', { id: 'sky', x1: 0, y1: 0, x2: 0, y2: 1 }, defs);
  el('stop', { offset: '0%', 'stop-color': '#b9d6ea' }, sky);
  el('stop', { offset: '100%', 'stop-color': '#e9f2f7' }, sky);

  // Ground
  const ground = el('linearGradient', { id: 'ground', x1: 0, y1: 0, x2: 0, y2: 1 }, defs);
  el('stop', { offset: '0%', 'stop-color': '#8fa58a' }, ground);
  el('stop', { offset: '100%', 'stop-color': '#5d7356' }, ground);

  // Soft shadow filter
  const blur = el('filter', { id: 'soft', x: '-50%', y: '-50%', width: '200%', height: '200%' }, defs);
  el('feGaussianBlur', { stdDeviation: 3 }, blur);

  // Background
  el('rect', { x: 0, y: 0, width: 512, height: 200, fill: 'url(#sky)' }, svg);
  el('rect', { x: 0, y: 190, width: 512, height: 322, fill: 'url(#ground)' }, svg);

  // Subtle distant ground haze
  el('rect', { x: 0, y: 188, width: 512, height: 14, fill: '#d7e3e6', opacity: 0.35, filter: 'url(#soft)' }, svg);

  // Blue palettes: [light, mid, dark]
  const palettes = [
    ['#7fb8f0', '#2f78c8', '#144a8f'],
    ['#8fc6f5', '#3a8ddb', '#1b5aa6'],
    ['#6aa6e0', '#2566b8', '#0f3f7d'],
    ['#9dd0ff', '#4a9be6', '#1f67b5'],
    ['#78b2e8', '#2b6fc2', '#123f83'],
    ['#88bff2', '#3480d0', '#18509a'],
    ['#6ea9e4', '#2d6cbc', '#0d3a78']
  ];

  // Umbrellas: [cx, baseY, width, paletteIndex]
  const umbrellas = [
    [110, 215, 78, 0],
    [255, 200, 70, 1],
    [395, 222, 80, 2],
    [180, 262, 92, 3],
    [335, 270, 96, 4],
    [65, 335, 112, 5],
    [430, 345, 118, 6]
  ];

  const canopyPath = (cx, top, w, h, n) => {
    const L = cx - w / 2, R = cx + w / 2;
    const shoulder = top + h * 0.38;
    const rim = top + h * 0.62;
    const depth = h * 0.14;
    const step = w / n;
    let d = `M${cx},${top} C${cx + w * 0.28},${top} ${R},${shoulder - h * 0.1} ${R},${shoulder}`;
    d += ` L${R},${rim}`;
    let x = R;
    for (let i = 0; i < n; i++) {
      const x2 = x - step;
      d += ` Q${x - step / 2},${rim + depth * 2} ${x2},${rim}`;
      x = x2;
    }
    d += ` L${L},${shoulder}`;
    d += ` C${L},${shoulder - h * 0.1} ${cx - w * 0.28},${top} ${cx},${top} Z`;
    return d;
  };

  const drawUmbrella = (cx, baseY, w, pi, idx) => {
    const [light, mid, dark] = palettes[pi];
    const pole = w * 1.55;
    const h = w * 0.5;
    const s = w / 100;
    const top = baseY - pole;
    const n = 8;
    const rim = top + h * 0.62;

    // Gradient per umbrella
    const gid = `ug${idx}`;
    const g = el('linearGradient', { id: gid, x1: 0, y1: 0, x2: 1, y2: 0 }, defs);
    el('stop', { offset: '0%', 'stop-color': dark }, g);
    el('stop', { offset: '35%', 'stop-color': mid }, g);
    el('stop', { offset: '70%', 'stop-color': light }, g);
    el('stop', { offset: '100%', 'stop-color': mid }, g);

    // Ground shadow
    el('ellipse', {
      cx: cx + w * 0.12, cy: baseY + 3 * s, rx: w * 0.62, ry: w * 0.12,
      fill: '#1c2a1c', opacity: 0.35, filter: 'url(#soft)'
    }, svg);

    // Shaft
    el('line', {
      x1: cx, y1: top, x2: cx, y2: baseY,
      stroke: '#3b3b3b', 'stroke-width': Math.max(1.5, 2.2 * s)
    }, svg);

    // Canopy
    el('path', { d: canopyPath(cx, top, w, h, n), fill: `url(#${gid})` }, svg);

    // Canopy edge shading
    el('path', {
      d: canopyPath(cx, top, w, h, n),
      fill: 'none', stroke: dark, 'stroke-width': 0.8 * s, opacity: 0.6
    }, svg);

    // Ribs
    const step = w / n;
    for (let i = 0; i <= n; i++) {
      const x = cx + w / 2 - i * step;
      el('line', {
        x1: cx, y1: top + 2 * s, x2: x, y2: rim,
        stroke: '#0b2a55', 'stroke-width': 0.7 * s, opacity: 0.35
      }, svg);
    }

    // Highlight sheen
    el('path', {
      d: `M${cx - w * 0.1},${top + h * 0.08} Q${cx - w * 0.28},${top + h * 0.3} ${cx - w * 0.3},${top + h * 0.45}`,
      fill: 'none', stroke: '#ffffff', 'stroke-width': 3 * s,
      'stroke-linecap': 'round', opacity: 0.35
    }, svg);

    // Finial
    el('circle', { cx, cy: top - 2 * s, r: 2.2 * s, fill: '#2b2b2b' }, svg);

    // Handle hook at base
    el('path', {
      d: `M${cx},${baseY - 14 * s} Q${cx + 7 * s},${baseY - 14 * s} ${cx + 7 * s},${baseY - 7 * s} Q${cx + 7 * s},${baseY - 2 * s} ${cx + 1 * s},${baseY - 2 * s}`,
      fill: 'none', stroke: '#2a2a2a', 'stroke-width': 2.2 * s, 'stroke-linecap': 'round'
    }, svg);
  };

  // Draw back to front
  umbrellas
    .slice()
    .sort((a, b) => a[1] - b[1])
    .forEach((u, i) => drawUmbrella(u[0], u[1], u[2], u[3], i));

  // Small wet-ground reflections of bases
  umbrellas.forEach(([cx, baseY, w]) => {
    el('ellipse', {
      cx, cy: baseY + 6 * (w / 100), rx: w * 0.05, ry: 1.5 * (w / 100),
      fill: '#ffffff', opacity: 0.25
    }, svg);
  });

  await new Promise(r => requestAnimationFrame(() => r()));
}