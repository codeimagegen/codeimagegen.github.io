async function render(stage) {
  stage.innerHTML = '';
  stage.style.width = '512px';
  stage.style.height = '512px';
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

  // Animation styles for ripples
  const style = el('style', {}, svg);
  style.textContent = `
    .rip { transform-box: fill-box; transform-origin: center; animation: ripple 4s ease-out infinite; }
    .rip2 { animation-delay: 1.33s; }
    .rip3 { animation-delay: 2.66s; }
    @keyframes ripple {
      0%   { transform: scale(0.15); opacity: 0.0; }
      15%  { opacity: 0.8; }
      100% { transform: scale(1.9); opacity: 0; }
    }
    .shimmer { animation: shim 6s ease-in-out infinite alternate; }
    @keyframes shim { from { opacity: 0.15; } to { opacity: 0.35; } }
  `;

  // Definitions
  const defs = el('defs', {}, svg);

  const skyG = el('linearGradient', { id: 'skyG', x1: 0, y1: 0, x2: 0, y2: 1 }, defs);
  el('stop', { offset: '0%', 'stop-color': '#4f9ee0' }, skyG);
  el('stop', { offset: '70%', 'stop-color': '#a9d8f5' }, skyG);
  el('stop', { offset: '100%', 'stop-color': '#e3f4fd' }, skyG);

  const waterG = el('linearGradient', { id: 'waterG', x1: 0, y1: 0, x2: 0, y2: 1 }, defs);
  el('stop', { offset: '0%', 'stop-color': '#bfe6f8' }, waterG);
  el('stop', { offset: '12%', 'stop-color': '#3fb0e6' }, waterG);
  el('stop', { offset: '45%', 'stop-color': '#1287cf' }, waterG);
  el('stop', { offset: '100%', 'stop-color': '#0a4f93' }, waterG);

  const petalG = el('radialGradient', { id: 'petalG', cx: '50%', cy: '30%', r: '75%' }, defs);
  el('stop', { offset: '0%', 'stop-color': '#ffffff' }, petalG);
  el('stop', { offset: '70%', 'stop-color': '#fbfdfe' }, petalG);
  el('stop', { offset: '100%', 'stop-color': '#dfe9f0' }, petalG);

  const centerG = el('radialGradient', { id: 'centerG', cx: '50%', cy: '50%', r: '50%' }, defs);
  el('stop', { offset: '0%', 'stop-color': '#fff27a' }, centerG);
  el('stop', { offset: '60%', 'stop-color': '#ffd21f' }, centerG);
  el('stop', { offset: '100%', 'stop-color': '#e0a100' }, centerG);

  const padG = el('radialGradient', { id: 'padG', cx: '45%', cy: '40%', r: '65%' }, defs);
  el('stop', { offset: '0%', 'stop-color': '#5fbf6a' }, padG);
  el('stop', { offset: '100%', 'stop-color': '#1d6b37' }, padG);

  const blur = el('filter', { id: 'blur', x: '-20%', y: '-20%', width: '140%', height: '140%' }, defs);
  el('feGaussianBlur', { stdDeviation: 1.2 }, blur);

  const blurS = el('filter', { id: 'blurS', x: '-50%', y: '-50%', width: '200%', height: '200%' }, defs);
  el('feGaussianBlur', { stdDeviation: 4 }, blurS);

  // Sky
  el('rect', { x: 0, y: 0, width: 512, height: 205, fill: 'url(#skyG)' }, svg);

  const clouds = el('g', { filter: 'url(#blurS)', opacity: 0.85 }, svg);
  el('ellipse', { cx: 110, cy: 60, rx: 70, ry: 14, fill: '#ffffff' }, clouds);
  el('ellipse', { cx: 150, cy: 52, rx: 40, ry: 12, fill: '#ffffff' }, clouds);
  el('ellipse', { cx: 390, cy: 95, rx: 80, ry: 13, fill: '#ffffff' }, clouds);
  el('ellipse', { cx: 430, cy: 85, rx: 40, ry: 11, fill: '#ffffff' }, clouds);

  // Distant treeline on horizon
  const tree = el('path', {
    d: 'M0,200 C30,182 60,186 90,190 C120,176 150,184 180,192 C220,178 260,186 300,190 C340,180 380,186 420,188 C460,178 490,184 512,190 L512,205 L0,205 Z',
    fill: '#2e6b48', opacity: 0.8, filter: 'url(#blur)'
  }, svg);

  // Water body
  el('rect', { x: 0, y: 205, width: 512, height: 307, fill: 'url(#waterG)' }, svg);

  // Sky reflection on water surface (mirrored, soft)
  const refl = el('g', { opacity: 0.4, filter: 'url(#blur)' }, svg);
  el('rect', { x: 0, y: 205, width: 512, height: 60, fill: 'url(#skyG)' }, refl);
  const reflClouds = el('g', { filter: 'url(#blurS)' }, refl);
  el('ellipse', { cx: 110, cy: 222, rx: 70, ry: 6, fill: '#ffffff' }, reflClouds);
  el('ellipse', { cx: 390, cy: 232, rx: 80, ry: 5, fill: '#ffffff' }, reflClouds);

  // Subtle surface shimmer bands
  const shim = el('g', { class: 'shimmer' }, svg);
  for (let i = 0; i < 14; i++) {
    const y = 230 + i * 19 + (i % 3) * 3;
    el('path', {
      d: `M${(i * 37) % 80},${y} Q${60 + (i * 53) % 200},${y - 2} ${140 + (i * 41) % 180},${y} T512,${y + 1}`,
      stroke: '#ffffff', 'stroke-width': 0.7, fill: 'none', opacity: 0.25
    }, shim);
  }

  // Lily builder
  function makeLily(x, y, s, rot, rippleDelay) {
    const g = el('g', { transform: `translate(${x},${y})` }, svg);

    // Ripples (drawn beneath)
    const ripples = el('g', { transform: 'scale(1,0.38)' }, g);
    ['rip', 'rip rip2', 'rip rip3'].forEach((cls, i) => {
      el('circle', {
        cx: 0, cy: 0, r: 60 * s,
        class: cls, fill: 'none', stroke: '#ffffff',
        'stroke-width': 1.6 - i * 0.2
      }, ripples);
    });

    // Water shadow
    el('ellipse', { cx: 4, cy: 8, rx: 62 * s, ry: 20 * s, fill: '#063a6e', opacity: 0.3, filter: 'url(#blur)' }, g);

    // Lily pad (with notch)
    const pad = el('g', { transform: `rotate(${rot + 20})` }, g);
    el('path', {
      d: `M0,0 L${40 * s},${-10 * s} A${42 * s},${42 * s} 0 1,1 ${40 * s},${10 * s} Z`,
      fill: 'url(#padG)', opacity: 0.95
    }, pad);

    // Flower
    const flower = el('g', { transform: `rotate(${rot}) scale(${s})` }, g);

    const petalPath = 'M0,0 C-24,-12 -28,-52 0,-76 C28,-52 24,-12 0,0 Z';

    // Outer petals
    for (let i = 0; i < 7; i++) {
      el('path', {
        d: petalPath, fill: 'url(#petalG)',
        stroke: '#c9d6e0', 'stroke-width': 0.6,
        transform: `rotate(${i * (360 / 7)})`
      }, flower);
    }
    // Middle petals
    for (let i = 0; i < 6; i++) {
      el('path', {
        d: petalPath, fill: '#ffffff',
        stroke: '#d4dee7', 'stroke-width': 0.5,
        transform: `rotate(${i * 60 + 30}) scale(0.82)`
      }, flower);
    }
    // Inner petals
    for (let i = 0; i < 5; i++) {
      el('path', {
        d: petalPath, fill: '#fdfefe',
        stroke: '#e3eaf0', 'stroke-width': 0.4,
        transform: `rotate(${i * 72 + 10}) scale(0.5)`
      }, flower);
    }

    // Stamens
    for (let i = 0; i < 30; i++) {
      const a = (i / 30) * Math.PI * 2;
      const r1 = 7, r2 = 13;
      el('line', {
        x1: Math.cos(a) * r1, y1: Math.sin(a) * r1,
        x2: Math.cos(a) * r2, y2: Math.sin(a) * r2,
        stroke: '#e89b00', 'stroke-width': 0.8
      }, flower);
      el('circle', {
        cx: Math.cos(a) * r2, cy: Math.sin(a) * r2, r: 1.4,
        fill: '#ffb800'
      }, flower);
    }

    // Center
    el('circle', { cx: 0, cy: 0, r: 8, fill: 'url(#centerG)' }, flower);
    el('circle', { cx: -2, cy: -2, r: 2.5, fill: '#fffbd6', opacity: 0.8 }, flower);

    return g;
  }

  // Draw pads and flowers
  makeLily(150, 325, 1.0, 10, 0);
  makeLily(335, 282, 0.78, -25, 0.6);
  makeLily(262, 412, 1.12, 40, 1.2);

  // Subtle fine highlight on water surface near blossoms
  const glints = el('g', { opacity: 0.5 }, svg);
  [[90, 260], [420, 360], [60, 430], [460, 470]].forEach(([x, y]) => {
    el('ellipse', { cx: x, cy: y, rx: 10, ry: 2, fill: '#ffffff', opacity: 0.5 }, glints);
  });

  return svg;
}