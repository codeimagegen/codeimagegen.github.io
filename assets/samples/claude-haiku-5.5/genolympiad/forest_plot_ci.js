async function render(stage) {
  const NS = 'http://www.w3.org/2000/svg';
  stage.innerHTML = '';
  stage.style.background = '#ffffff';
  stage.style.width = '512px';
  stage.style.height = '512px';
  stage.style.overflow = 'hidden';

  const el = (tag, attrs = {}) => {
    const e = document.createElementNS(NS, tag);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    return e;
  };
  const txt = (content, attrs = {}) => {
    const t = el('text', { 'font-family': 'Arial, Helvetica, sans-serif', ...attrs });
    t.textContent = content;
    return t;
  };

  // Round half up to two decimals
  const r2 = x => (Math.round((x + Number.EPSILON) * 100) / 100).toFixed(2);

  const studies = [
    { label: 'Aldana 2019', est: 3.47, se: 0.62, w: 25 },
    { label: 'Bellucci 2020', est: 1.92, se: 0.41, w: 30 },
    { label: 'Csorba 2021', est: 4.08, se: 0.87, w: 15 },
    { label: 'Duarte 2023', est: 2.61, se: 0.55, w: 30 }
  ];

  const rows = studies.map(s => ({
    ...s,
    lo: s.est - 1.96 * s.se,
    hi: s.est + 1.96 * s.se
  }));

  const pooled = studies.reduce((acc, s) => acc + (s.w / 100) * s.est, 0);

  const svg = el('svg', { width: 512, height: 512, viewBox: '0 0 512 512' });
  svg.style.background = '#ffffff';
  svg.appendChild(el('rect', { x: 0, y: 0, width: 512, height: 512, fill: '#ffffff' }));

  // Plot geometry
  const x0 = 140, x1 = 340; // pixel x for axis 0 and 6
  const xScale = v => x0 + (v / 6) * (x1 - x0);

  // Title
  svg.appendChild(txt('Forest plot: post-operative painkiller', {
    x: 256, y: 36, 'text-anchor': 'middle', 'font-size': 15, 'font-weight': 'bold', fill: '#222'
  }));

  // Column headers
  const headY = 72;
  svg.appendChild(txt('Study (weight)', { x: 12, y: headY, 'font-size': 11, 'font-weight': 'bold', fill: '#333' }));
  svg.appendChild(txt('Pain-score reduction', { x: (x0 + x1) / 2, y: headY, 'text-anchor': 'middle', 'font-size': 11, 'font-weight': 'bold', fill: '#333' }));
  svg.appendChild(txt('Estimate [95% CI]', { x: 360, y: headY, 'font-size': 11, 'font-weight': 'bold', fill: '#333' }));

  svg.appendChild(el('line', { x1: 8, y1: headY + 8, x2: 504, y2: headY + 8, stroke: '#bbb', 'stroke-width': 1 }));

  // Study rows
  const rowY = [110, 165, 220, 275];
  const pooledY = 330;

  rows.forEach((s, i) => {
    const y = rowY[i];
    svg.appendChild(txt(`${s.label} (${s.w}%)`, { x: 12, y: y + 4, 'font-size': 11, fill: '#222' }));

    // CI line
    svg.appendChild(el('line', {
      x1: xScale(s.lo), y1: y, x2: xScale(s.hi), y2: y,
      stroke: '#222', 'stroke-width': 1.5
    }));
    // End caps
    [s.lo, s.hi].forEach(v => {
      svg.appendChild(el('line', {
        x1: xScale(v), y1: y - 4, x2: xScale(v), y2: y + 4,
        stroke: '#222', 'stroke-width': 1.5
      }));
    });

    // Square marker sized by weight
    const side = 6 + s.w * 0.2;
    svg.appendChild(el('rect', {
      x: xScale(s.est) - side / 2, y: y - side / 2,
      width: side, height: side, fill: '#1f4e9a'
    }));

    svg.appendChild(txt(`${r2(s.est)} [${r2(s.lo)}, ${r2(s.hi)}]`, {
      x: 360, y: y + 4, 'font-size': 11, fill: '#222'
    }));
  });

  // Separator above pooled row
  svg.appendChild(el('line', { x1: 8, y1: 298, x2: 504, y2: 298, stroke: '#bbb', 'stroke-width': 1 }));

  // Pooled row label
  svg.appendChild(txt('Pooled (fixed effect)', { x: 12, y: pooledY + 4, 'font-size': 11, 'font-weight': 'bold', fill: '#222' }));

  // Pooled diamond
  const dHalf = 0.3; // visual half-width in axis units
  const cx = xScale(pooled), cy = pooledY;
  const hw = xScale(dHalf) - x0;
  const hh = 8;
  const diamond = el('polygon', {
    points: `${cx - hw},${cy} ${cx},${cy - hh} ${cx + hw},${cy} ${cx},${cy + hh}`,
    fill: '#c0392b'
  });
  svg.appendChild(diamond);

  svg.appendChild(txt(r2(pooled), {
    x: 360, y: pooledY + 4, 'font-size': 11, 'font-weight': 'bold', fill: '#222'
  }));

  // Axis
  const axisY = 380;
  svg.appendChild(el('line', { x1: x0, y1: axisY, x2: x1, y2: axisY, stroke: '#444', 'stroke-width': 1 }));
  for (let v = 0; v <= 6; v++) {
    const x = xScale(v);
    svg.appendChild(el('line', { x1: x, y1: axisY, x2: x, y2: axisY + 5, stroke: '#444', 'stroke-width': 1 }));
    svg.appendChild(txt(String(v), { x: x, y: axisY + 18, 'text-anchor': 'middle', 'font-size': 11, fill: '#444' }));
  }
  svg.appendChild(txt('Pain-score reduction (points)', {
    x: (x0 + x1) / 2, y: axisY + 38, 'text-anchor': 'middle', 'font-size': 11, fill: '#444'
  }));

  stage.appendChild(svg);
}