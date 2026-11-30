async function render(stage) {
  const NS = 'http://www.w3.org/2000/svg';

  function el(tag, attrs, parent) {
    const n = document.createElementNS(NS, tag);
    if (attrs) {
      for (const k in attrs) {
        const v = attrs[k];
        if (v !== undefined && v !== null) n.setAttribute(k, v);
      }
    }
    if (parent) parent.appendChild(n);
    return n;
  }

  stage.innerHTML = '';

  const svg = el('svg', {
    viewBox: '0 0 512 512',
    xmlns: NS,
    width: '512',
    height: '512',
    preserveAspectRatio: 'xMidYMid meet'
  });
  svg.style.display = 'block';
  svg.style.width = '100%';
  svg.style.height = '100%';
  stage.appendChild(svg);

  const defs = el('defs', {}, svg);

  /* ---------------- gradients ---------------- */
  const skyG = el('linearGradient', { id: 'skyG', x1: '0', y1: '0', x2: '0', y2: '1' }, defs);
  el('stop', { offset: '0', 'stop-color': '#FEF7EA' }, skyG);
  el('stop', { offset: '0.45', 'stop-color': '#F9E2C0' }, skyG);
  el('stop', { offset: '1', 'stop-color': '#F1C795' }, skyG);

  const glowG = el('radialGradient', { id: 'glowG' }, defs);
  el('stop', { offset: '0', 'stop-color': '#FFE9BC', 'stop-opacity': '0.9' }, glowG);
  el('stop', { offset: '0.55', 'stop-color': '#FBD79B', 'stop-opacity': '0.45' }, glowG);
  el('stop', { offset: '1', 'stop-color': '#FBD79B', 'stop-opacity': '0' }, glowG);

  const bodyL = el('linearGradient', { id: 'bodyL', x1: '0', y1: '0', x2: '1', y2: '0' }, defs);
  el('stop', { offset: '0', 'stop-color': '#1B3050' }, bodyL);
  el('stop', { offset: '0.42', 'stop-color': '#3E6693' }, bodyL);
  el('stop', { offset: '1', 'stop-color': '#16263F' }, bodyL);

  const bodyT = el('linearGradient', { id: 'bodyT', x1: '0', y1: '0', x2: '1', y2: '0' }, defs);
  el('stop', { offset: '0', 'stop-color': '#8F2517' }, bodyT);
  el('stop', { offset: '0.42', 'stop-color': '#CD5844' }, bodyT);
  el('stop', { offset: '1', 'stop-color': '#73190F' }, bodyT);

  /* ---------------- sky ---------------- */
  el('rect', { x: 0, y: 0, width: 512, height: 512, fill: 'url(#skyG)' }, svg);
  el('circle', { cx: 256, cy: 252, r: 175, fill: 'url(#glowG)' }, svg);

  // sun between the towers
  el('circle', { cx: 256, cy: 118, r: 48, fill: '#F8D195', opacity: 0.55 }, svg);
  el('circle', { cx: 256, cy: 118, r: 32, fill: '#F1B25E' }, svg);

  // cloud
  (function cloud(cx, cy, s, op) {
    const c = el('g', { opacity: op }, svg);
    el('circle', { cx: cx, cy: cy, r: 15 * s, fill: '#FFFFFF' }, c);
    el('circle', { cx: cx + 20 * s, cy: cy - 8 * s, r: 20 * s, fill: '#FFFFFF' }, c);
    el('circle', { cx: cx + 44 * s, cy: cy - 1 * s, r: 14 * s, fill: '#FFFFFF' }, c);
    el('rect', { x: cx - 15 * s, y: cy - 2 * s, width: 74 * s, height: 17 * s, rx: 9 * s, fill: '#FFFFFF' }, c);
  })(26, 74, 0.95, 0.7);

  // birds
  el('path', {
    d: 'M96 44 q7 -8 14 0 q7 -8 14 0',
    fill: 'none', stroke: '#B5895C', 'stroke-width': 2, 'stroke-linecap': 'round', opacity: 0.5
  }, svg);
  el('path', {
    d: 'M404 34 q6 -7 12 0 q6 -7 12 0',
    fill: 'none', stroke: '#B5895C', 'stroke-width': 1.8, 'stroke-linecap': 'round', opacity: 0.45
  }, svg);

  /* ---------------- ground ---------------- */
  el('rect', { x: 0, y: 434, width: 512, height: 78, fill: '#E7D3AD' }, svg);
  el('rect', { x: 0, y: 434, width: 512, height: 4, fill: '#C9AE80' }, svg);

  /* ---------------- clock ---------------- */
  function makeClock(parent, cx, cy, R, hh, mm, theme) {
    const g = el('g', {}, parent);

    el('circle', { cx: cx, cy: cy + 4, r: R + 11, fill: '#000000', opacity: 0.14 }, g);
    el('circle', { cx: cx, cy: cy, r: R + 10, fill: theme.rim, stroke: theme.rimDark, 'stroke-width': 2.5 }, g);
    el('circle', { cx: cx, cy: cy, r: R + 4, fill: 'none', stroke: theme.rimDark, 'stroke-width': 1.5, opacity: 0.5 }, g);
    el('circle', { cx: cx, cy: cy, r: R, fill: theme.face, stroke: theme.rimDark, 'stroke-width': 2 }, g);

    // ticks
    for (let i = 0; i < 60; i++) {
      const a = (i * 6) * Math.PI / 180;
      const major = i % 5 === 0;
      const r1 = R * 0.90;
      const r2 = major ? R * 0.76 : R * 0.84;
      el('line', {
        x1: cx + r1 * Math.sin(a), y1: cy - r1 * Math.cos(a),
        x2: cx + r2 * Math.sin(a), y2: cy - r2 * Math.cos(a),
        stroke: major ? theme.tick : theme.tickSoft,
        'stroke-width': major ? 3.2 : 1.2,
        'stroke-linecap': 'round'
      }, g);
    }

    // numerals 1..12
    for (let n = 1; n <= 12; n++) {
      const a = (n * 30) * Math.PI / 180;
      const rr = R * 0.60;
      const t = el('text', {
        x: cx + rr * Math.sin(a),
        y: cy - rr * Math.cos(a),
        'text-anchor': 'middle',
        'dominant-baseline': 'central',
        'font-family': 'Georgia, "Times New Roman", serif',
        'font-size': R * 0.205,
        'font-weight': '700',
        fill: theme.numeral
      }, g);
      t.textContent = String(n);
    }

    // hands
    const hourAng = ((hh % 12) + mm / 60) * 30;
    const minAng = mm * 6;

    function hand(deg, len, width, tail, color) {
      const a = deg * Math.PI / 180;
      el('line', {
        x1: cx - tail * Math.sin(a),
        y1: cy + tail * Math.cos(a),
        x2: cx + len * Math.sin(a),
        y2: cy - len * Math.cos(a),
        stroke: color,
        'stroke-width': width,
        'stroke-linecap': 'round'
      }, g);
    }

    hand(hourAng, R * 0.50, R * 0.13, R * 0.13, theme.hour);
    hand(minAng, R * 0.76, R * 0.085, R * 0.15, theme.minute);

    el('circle', { cx: cx, cy: cy, r: R * 0.085, fill: theme.hour }, g);
    el('circle', { cx: cx, cy: cy, r: R * 0.038, fill: theme.face }, g);

    return g;
  }

  /* ---------------- tower ---------------- */
  function makeTower(cx, cfg) {
    const g = el('g', {}, svg);
    const hw = 72, top = 162, bot = 430;

    el('ellipse', { cx: cx, cy: 442, rx: 96, ry: 10, fill: '#000000', opacity: 0.13 }, g);

    // body
    el('rect', { x: cx - hw, y: top, width: hw * 2, height: bot - top, fill: 'url(#' + cfg.grad + ')' }, g);
    el('rect', { x: cx - hw, y: top, width: 14, height: bot - top, fill: '#000000', opacity: 0.12 }, g);
    el('rect', { x: cx + hw - 14, y: top, width: 14, height: bot - top, fill: '#000000', opacity: 0.18 }, g);

    el('rect', { x: cx - hw + 24, y: top + 8, width: 2, height: bot - top - 16, fill: '#E8B44A', opacity: 0.35 }, g);
    el('rect', { x: cx + hw - 26, y: top + 8, width: 2, height: bot - top - 16, fill: '#E8B44A', opacity: 0.35 }, g);

    // roof
    if (cfg.roof === 'spire') {
      el('path', {
        d: 'M' + cx + ' 46 L' + (cx + 84) + ' 148 L' + (cx - 84) + ' 148 Z',
        fill: '#C4463A', stroke: '#D8A64E', 'stroke-width': 3, 'stroke-linejoin': 'round'
      }, g);
      el('path', {
        d: 'M' + cx + ' 46 L' + (cx + 84) + ' 148 L' + cx + ' 148 Z',
        fill: '#000000', opacity: 0.10
      }, g);
      el('line', {
        x1: cx, y1: 48, x2: cx, y2: 28,
        stroke: '#D8A64E', 'stroke-width': 3.5, 'stroke-linecap': 'round'
      }, g);
      el('circle', { cx: cx, cy: 25, r: 5.5, fill: '#E8B44A' }, g);
      el('circle', { cx: cx, cy: 48, r: 4, fill: '#E8B44A' }, g);
    } else {
      el('path', {
        d: 'M' + cx + ' 50 C' + (cx - 20) + ' 94 ' + (cx - 50) + ' 124 ' + (cx - 90) + ' 140 ' +
           'Q' + cx + ' 158 ' + (cx + 90) + ' 140 ' +
           'C' + (cx + 50) + ' 124 ' + (cx + 20) + ' 94 ' + cx + ' 50 Z',
        fill: '#8E2A1E', stroke: '#D8A64E', 'stroke-width': 2.5, 'stroke-linejoin': 'round'
      }, g);
      el('path', {
        d: 'M' + (cx - 90) + ' 140 Q' + cx + ' 158 ' + (cx + 90) + ' 140',
        fill: 'none', stroke: '#E8B44A', 'stroke-width': 4, 'stroke-linecap': 'round'
      }, g);
      el('line', {
        x1: cx, y1: 50, x2: cx, y2: 32,
        stroke: '#D8A64E', 'stroke-width': 3, 'stroke-linecap': 'round'
      }, g);
      el('circle', { cx: cx, cy: 30, r: 6, fill: '#E8B44A' }, g);
    }

    // cornice
    el('rect', { x: cx - hw - 8, y: top - 16, width: (hw + 8) * 2, height: 16, rx: 2, fill: '#D8A64E' }, g);
    el('rect', { x: cx - hw - 8, y: top - 16, width: (hw + 8) * 2, height: 4, rx: 2, fill: '#F2D096' }, g);
    el('rect', { x: cx - hw - 8, y: top - 4, width: (hw + 8) * 2, height: 4, fill: '#9A6A2A' }, g);

    // clock
    makeClock(g, cx, 258, 56, cfg.hh, cfg.mm, cfg.theme);

    // window
    el('path', {
      d: 'M' + (cx - 24) + ' 410 L' + (cx - 24) + ' 364 A24 24 0 0 1 ' + (cx + 24) + ' 364 L' + (cx + 24) + ' 410 Z',
      fill: 'rgba(255,255,255,0.14)',
      stroke: '#E8B44A', 'stroke-width': 2, 'stroke-linejoin': 'round'
    }, g);
    el('line', { x1: cx, y1: 340, x2: cx, y2: 410, stroke: '#E8B44A', 'stroke-width': 1.5, opacity: 0.85 }, g);
    el('line', { x1: cx - 24, y1: 384, x2: cx + 24, y2: 384, stroke: '#E8B44A', 'stroke-width': 1.5, opacity: 0.85 }, g);

    // plinth
    el('rect', { x: cx - hw - 12, y: 424, width: (hw + 12) * 2, height: 18, rx: 3, fill: cfg.plinth }, g);
    el('rect', { x: cx - hw - 12, y: 424, width: (hw + 12) * 2, height: 4, rx: 2, fill: '#E8B44A', opacity: 0.75 }, g);

    return g;
  }

  /* ---------------- towers ---------------- */
  // London = 03:00 (UTC+0)
  makeTower(140, {
    grad: 'bodyL',
    plinth: '#16263F',
    roof: 'spire',
    hh: 3, mm: 0,
    theme: {
      face: '#FDF6E6', rim: '#D8A64E', rimDark: '#8A5A22',
      tick: '#1E3659', tickSoft: '#C9B79A', numeral: '#1E3659',
      hour: '#1E3659', minute: '#C4463A'
    }
  });

  // Tokyo = 12:00 (UTC+9, i.e. 9 hours ahead of London)
  makeTower(372, {
    grad: 'bodyT',
    plinth: '#5E150E',
    roof: 'pagoda',
    hh: 12, mm: 0,
    theme: {
      face: '#FDF6E6', rim: '#D8A64E', rimDark: '#8A5A22',
      tick: '#8E2A1E', tickSoft: '#DCBFA8', numeral: '#8E2A1E',
      hour: '#5E150E', minute: '#D2452C'
    }
  });

  /* ---------------- name band ---------------- */
  el('rect', { x: 0, y: 470, width: 256, height: 42, fill: '#22406B' }, svg);
  el('rect', { x: 256, y: 470, width: 256, height: 42, fill: '#9E2E1F' }, svg);
  el('rect', { x: 254, y: 470, width: 4, height: 42, fill: '#E8B44A' }, svg);
  el('circle', { cx: 256, cy: 491, r: 6, fill: '#E8B44A' }, svg);

  const l1 = el('text', {
    x: 140, y: 498, 'text-anchor': 'middle',
    'font-family': 'Georgia, "Times New Roman", serif',
    'font-size': 21, 'font-weight': '700', 'letter-spacing': 5,
    fill: '#FDF6E6'
  }, svg);
  l1.textContent = 'LONDON';

  const l2 = el('text', {
    x: 372, y: 498, 'text-anchor': 'middle',
    'font-family': 'Georgia, "Times New Roman", serif',
    'font-size': 21, 'font-weight': '700', 'letter-spacing': 5,
    fill: '#FDF6E6'
  }, svg);
  l2.textContent = 'TOKYO';

  // hairline poster frame
  el('rect', {
    x: 6, y: 6, width: 500, height: 500,
    fill: 'none', stroke: '#B08A5E', 'stroke-width': 2, opacity: 0.45
  }, svg);
}