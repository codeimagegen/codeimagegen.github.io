async function render(stage) {
  const W = 512, H = 512, NS = 'http://www.w3.org/2000/svg';
  stage.textContent = '';
  stage.style.display = 'block';
  stage.style.width = W + 'px';
  stage.style.height = H + 'px';

  const svg = document.createElementNS(NS, 'svg');
  svg.setAttribute('width', W);
  svg.setAttribute('height', H);
  svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
  svg.setAttribute('font-family', 'Arial, Helvetica, sans-serif');
  stage.appendChild(svg);

  const el = (name, attrs, parent) => {
    const e = document.createElementNS(NS, name);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    (parent || svg).appendChild(e);
    return e;
  };
  const text = (x, y, str, o) => {
    o = o || {};
    const t = el('text', {
      x: x,
      y: y,
      'font-size': o.size || 11,
      'text-anchor': o.anchor || 'start',
      fill: o.fill || '#111827',
      'font-weight': o.weight || 400
    });
    t.textContent = str;
    return t;
  };
  const r2 = v => Math.floor(v * 100 + 0.5) / 100;
  const fmt = v => r2(v).toFixed(2);

  el('rect', { x: 0, y: 0, width: W, height: H, fill: '#ffffff' });

  const studies = [
    { label: 'Aldana 2019', est: 3.47, se: 0.62, w: 25 },
    { label: 'Bellucci 2020', est: 1.92, se: 0.41, w: 30 },
    { label: 'Csorba 2021', est: 4.08, se: 0.87, w: 15 },
    { label: 'Duarte 2023', est: 2.61, se: 0.55, w: 30 }
  ].map(s => {
    const half = 1.96 * s.se;
    return { label: s.label, est: s.est, w: s.w, lo: s.est - half, hi: s.est + half };
  });

  const pooled = r2(studies.reduce((a, s) => a + s.est * s.w, 0) / studies.reduce((a, s) => a + s.w, 0));

  const x0 = 200, x1 = 380, top = 58, axisY = 420;
  const sx = v => x0 + (v / 6) * (x1 - x0);
  const headerY = 36;
  const rowYs = [86, 146, 206, 266];
  const poolY = 336;

  text(18, headerY, 'Study', { size: 11, weight: 600 });
  text(176, headerY, 'Weight', { size: 11, anchor: 'end', weight: 600 });
  text(392, headerY, 'Estimate [bounds]', { size: 10, weight: 600 });
  el('line', { x1: 18, y1: 48, x2: 506, y2: 48, stroke: '#e5e7eb', 'stroke-width': 1 });

  for (let i = 0; i <= 6; i++) {
    const x = sx(i);
    el('line', {
      x1: x, y1: top, x2: x, y2: axisY,
      stroke: i === 0 ? '#9ca3af' : '#eef0f3',
      'stroke-width': 1
    });
  }

  studies.forEach((s, i) => {
    const y = rowYs[i];
    const x = sx(s.est), xl = sx(s.lo), xr = sx(s.hi);

    text(18, y + 4, s.label, { size: 11 });
    text(176, y + 4, s.w + '%', { size: 11, anchor: 'end', fill: '#374151' });

    el('line', { x1: xl, y1: y, x2: xr, y2: y, stroke: '#4b5563', 'stroke-width': 2, 'stroke-linecap': 'round' });
    el('line', { x1: xl, y1: y - 5, x2: xl, y2: y + 5, stroke: '#4b5563', 'stroke-width': 2, 'stroke-linecap': 'round' });
    el('line', { x1: xr, y1: y - 5, x2: xr, y2: y + 5, stroke: '#4b5563', 'stroke-width': 2, 'stroke-linecap': 'round' });
    el('rect', { x: x - 5, y: y - 5, width: 10, height: 10, fill: '#111827', stroke: '#111827', 'stroke-width': 1 });

    text(392, y + 4, fmt(s.est) + ' [' + fmt(s.lo) + ', ' + fmt(s.hi) + ']', { size: 10 });
  });

  const px = sx(pooled), dw = 18, dh = 26;
  el('polygon', {
    points: px + ',' + (poolY - dh / 2) + ' ' + (px + dw / 2) + ',' + poolY + ' ' + px + ',' + (poolY + dh / 2) + ' ' + (px - dw / 2) + ',' + poolY,
    fill: '#111827',
    stroke: '#111827',
    'stroke-width': 1
  });
  text(18, poolY + 4, 'Pooled (fixed effect)', { size: 11, weight: 600 });
  text(392, poolY + 4, fmt(pooled), { size: 10, weight: 600 });

  el('line', { x1: x0, y1: axisY, x2: x1, y2: axisY, stroke: '#374151', 'stroke-width': 1.5 });
  for (let i = 0; i <= 6; i++) {
    const x = sx(i);
    el('line', { x1: x, y1: axisY, x2: x, y2: axisY + 6, stroke: '#374151', 'stroke-width': 1.5 });
    text(x, axisY + 22, String(i), { size: 10, anchor: 'middle', fill: '#374151' });
  }
  text((x0 + x1) / 2, axisY + 40, 'Pain-score reduction (points)', { size: 10, anchor: 'middle', fill: '#4b5563' });
}