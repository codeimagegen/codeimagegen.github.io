async function render(stage) {
  const NS = 'http://www.w3.org/2000/svg';

  const svg = document.createElementNS(NS, 'svg');
  svg.setAttribute('viewBox', '0 0 512 512');
  svg.setAttribute('font-family', '"Helvetica Neue", Helvetica, Arial, sans-serif');
  svg.style.cssText = 'display:block;width:100%;height:100%;background:#ffffff;';
  stage.appendChild(svg);

  const INK = '#1f2937';
  const TEXT = '#111827';
  const MUTED = '#6b7280';
  const RULE = '#d9dee4';

  const el = (tag, attrs, content) => {
    const n = document.createElementNS(NS, tag);
    for (const k in attrs) {
      const v = attrs[k];
      if (v !== null && v !== undefined) n.setAttribute(k, v);
    }
    if (content !== undefined) n.textContent = content;
    svg.appendChild(n);
    return n;
  };

  const text = (x, y, str, o) => {
    o = o || {};
    return el('text', {
      x: x,
      y: y,
      'font-size': o.size || 10,
      'font-weight': o.weight || 400,
      'letter-spacing': o.tracking !== undefined ? o.tracking : null,
      fill: o.fill || TEXT,
      'text-anchor': o.anchor || 'start'
    }, str);
  };

  // round-half-up to two decimals
  const round2 = v => Math.round((v + (v >= 0 ? 1e-9 : -1e-9)) * 100) / 100;
  const fmt = v => round2(v).toFixed(2);

  /* ------------------------------------------------------------------ data */
  const studies = [
    { label: 'Aldana 2019',   est: 3.47, se: 0.62, w: 0.25 },
    { label: 'Bellucci 2020', est: 1.92, se: 0.41, w: 0.30 },
    { label: 'Csorba 2021',   est: 4.08, se: 0.87, w: 0.15 },
    { label: 'Duarte 2023',   est: 2.61, se: 0.55, w: 0.30 }
  ];
  const wSum = studies.reduce((a, s) => a + s.w, 0);
  const pooled = studies.reduce((a, s) => a + s.w * s.est, 0) / wSum;

  /* -------------------------------------------------------------- geometry */
  const X0 = 180, X1 = 380;                       // plot span for the 0-6 axis
  const scale = v => X0 + (v / 6) * (X1 - X0);

  const COL_LABEL = 20;
  const COL_WEIGHT = 172;
  const COL_TEXT = 388;

  /* ------------------------------------------------------------ background */
  el('rect', { x: 0, y: 0, width: 512, height: 512, fill: '#ffffff' });

  // faint vertical guide through the pooled estimate
  el('line', {
    x1: scale(pooled), y1: 116, x2: scale(pooled), y2: 436,
    stroke: '#e7ebf0', 'stroke-width': 1
  });

  /* ---------------------------------------------------------------- titles */
  text(256, 44, 'Randomised trials of a post-operative painkiller',
       { size: 16, weight: 600, anchor: 'middle', fill: '#0f172a' });
  text(256, 64, 'Pain-score reduction in points · fixed-effect meta-analysis',
       { size: 11, anchor: 'middle', fill: MUTED });

  /* --------------------------------------------------------------- headers */
  const HY = 100;
  text(COL_LABEL, HY, 'STUDY',
       { size: 9, weight: 600, fill: '#4b5563', tracking: 0.5 });
  text(COL_WEIGHT, HY, 'WEIGHT',
       { size: 9, weight: 600, fill: '#4b5563', tracking: 0.5, anchor: 'end' });
  text((X0 + X1) / 2, HY, 'PAIN REDUCTION (POINTS)',
       { size: 9, weight: 600, fill: '#4b5563', tracking: 0.5, anchor: 'middle' });
  text(COL_TEXT, HY, 'ESTIMATE [95% CI]',
       { size: 9, weight: 600, fill: '#4b5563', tracking: 0.5 });

  /* ------------------------------------------------------------------ axis */
  const drawAxis = (y) => {
    el('line', { x1: X0, y1: y, x2: X1, y2: y, stroke: '#aeb7c2', 'stroke-width': 1 });
    for (let i = 0; i <= 6; i++) {
      const x = scale(i);
      el('line', { x1: x, y1: y, x2: x, y2: y + 5, stroke: '#aeb7c2', 'stroke-width': 1 });
      text(x, y + 17, String(i), { size: 10, fill: '#4b5563', anchor: 'middle' });
    }
  };
  drawAxis(116);

  /* ------------------------------------------------------------ study rows */
  const ROW0 = 176, ROW_GAP = 50;
  studies.forEach((s, i) => {
    const cy = ROW0 + i * ROW_GAP;
    const lo = s.est - 1.96 * s.se;
    const hi = s.est + 1.96 * s.se;
    const xE = scale(s.est);

    // 95% confidence-interval line
    el('line', {
      x1: scale(lo), y1: cy, x2: scale(hi), y2: cy,
      stroke: INK, 'stroke-width': 1.4, 'stroke-linecap': 'round'
    });

    // square marker, area proportional to fixed-effect weight
    const side = 22 * Math.sqrt(s.w);
    el('rect', {
      x: xE - side / 2, y: cy - side / 2,
      width: side, height: side, fill: INK
    });

    // left-hand label + weight
    text(COL_LABEL, cy + 4, s.label, { size: 11, fill: '#1f2937' });
    text(COL_WEIGHT, cy + 3.5, Math.round(s.w * 100) + '%',
         { size: 10, fill: MUTED, anchor: 'end' });

    // right-hand estimate [lower, upper]
    text(COL_TEXT, cy + 3.5, fmt(s.est) + ' [' + fmt(lo) + ', ' + fmt(hi) + ']',
         { size: 10, fill: TEXT });
  });

  /* -------------------------------------------------------------- divider */
  el('line', { x1: 20, y1: 354, x2: 492, y2: 354, stroke: RULE, 'stroke-width': 1 });

  /* ----------------------------------------------------------- pooled row */
  const pcy = 392;
  const px = scale(pooled);
  const hw = 22, hh = 7.5;
  el('polygon', {
    points: [
      px + ',' + (pcy - hh),
      (px + hw) + ',' + pcy,
      px + ',' + (pcy + hh),
      (px - hw) + ',' + pcy
    ].join(' '),
    fill: INK
  });

  text(COL_LABEL, pcy + 4, 'Pooled (fixed effect)',
       { size: 11, weight: 600, fill: '#0f172a' });
  text(COL_TEXT, pcy + 3.5, fmt(pooled),
       { size: 10, weight: 600, fill: TEXT });

  /* ----------------------------------------------------------- bottom axis */
  drawAxis(436);

  text(256, 484, 'Squares are scaled by fixed-effect weight.',
       { size: 9.5, fill: '#9ca3af', anchor: 'middle' });
}