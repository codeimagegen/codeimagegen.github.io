async function render(stage) {
  stage.innerHTML = '';
  stage.style.position = 'relative';
  stage.style.width = '512px';
  stage.style.height = '512px';
  stage.style.backgroundColor = '#ffffff';

  const W = 512, H = 512;
  const M = { top: 40, bottom: 25, left: 140, right: 250 };

  const plotX = M.left;
  const plotW = W - M.left - M.right;
  const plotY = M.top;
  const plotH = H - M.top - M.bottom;

  const studies = [
    { label: 'Aldana 2019', est: 3.47, se: 0.62, weight: 25 },
    { label: 'Bellucci 2020', est: 1.92, se: 0.41, weight: 30 },
    { label: 'Csorba 2021', est: 4.08, se: 0.87, weight: 15 },
    { label: 'Duarte 2023', est: 2.61, se: 0.55, weight: 30 },
  ];

  function round2(x) {
    return Math.round((x + Number.EPSILON) * 100) / 100;
  }
  function fmt(x) {
    return x.toFixed(2);
  }

  let sw = 0, swe = 0;
  for (const s of studies) {
    sw += s.weight;
    swe += s.weight * s.est;
  }
  const pooled = swe / sw;
  const pooledVal = round2(pooled);

  const domainMin = 0, domainMax = 6;
  function xOf(v) {
    return plotX + (v - domainMin) / (domainMax - domainMin) * plotW;
  }

  const rowYs = [120, 175, 230, 285];
  const poolY = 340;

  // Title
  const title = document.createElement('div');
  title.textContent = 'Pain-Score Reduction (Post-Operative Painkiller)';
  title.style.cssText = `position:absolute;top:8px;left:0;width:512px;text-align:center;font:600 13px "Helvetica Neue",Arial,sans-serif;color:#111;`;
  stage.appendChild(title);

  // SVG
  const NS = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(NS, 'svg');
  svg.setAttribute('width', W);
  svg.setAttribute('height', H);
  svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
  stage.appendChild(svg);

  function el(tag, attrs, text) {
    const e = document.createElementNS(NS, tag);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    if (text != null) e.textContent = text;
    return e;
  }

  // Vertical gridlines + axis ticks
  for (let v = 0; v <= 6; v++) {
    const x = xOf(v);
    svg.appendChild(el('line', {
      x1: x, y1: plotY - 6, x2: x, y2: plotY + plotH,
      stroke: v === 0 ? '#999' : '#d0d0d0', 'stroke-width': v === 0 ? 1.5 : 1,
      'shape-rendering': 'crispEdges'
    }));
    svg.appendChild(el('text', {
      x: x, y: plotY + plotH + 16, 'text-anchor': 'middle',
      'font': '11px "Helvetica Neue",Arial,sans-serif', fill: '#333'
    }, String(v)));
  }

  // X-axis label
  svg.appendChild(el('text', {
    x: plotX + plotW / 2, y: plotY + plotH + 34, 'text-anchor': 'middle',
    'font': '600 11px "Helvetica Neue",Arial,sans-serif', fill: '#333'
  }, 'Pain-Score Reduction (points)'));

  // Column headers
  svg.appendChild(el('text', {
    x: plotX - 10, y: plotY + 12, 'text-anchor': 'end',
    'font': '600 11px "Helvetica Neue",Arial,sans-serif', fill: '#222'
  }, 'Study'));

  const txtStart = plotX + plotW + 10;
  svg.appendChild(el('text', {
    x: txtStart, y: plotY + 12, 'text-anchor': 'start',
    'font': '600 11px "Helvetica Neue",Arial,sans-serif', fill: '#222'
  }, 'Effect Estimate (95% CI)'));

  // Study rows
  studies.forEach((s, i) => {
    const y = rowYs[i];
    const low = s.est - 1.96 * s.se;
    const high = s.est + 1.96 * s.se;
    const xl = xOf(low), xh = xOf(high), xe = xOf(s.est);

    // CI line
    svg.appendChild(el('line', {
      x1: xl, y1: y, x2: xh, y2: y,
      stroke: '#2b6cb0', 'stroke-width': 2, 'stroke-linecap': 'round'
    }));

    // Square marker (size ~ weight)
    const half = 5 + s.weight * 0.12;
    svg.appendChild(el('rect', {
      x: xe - half, y: y - half, width: half * 2, height: half * 2,
      fill: '#2b6cb0', stroke: '#1a4f8b', 'stroke-width': 1
    }));

    // Label + weight
    const label = document.createElementNS(NS, 'text');
    label.setAttribute('x', plotX - 10);
    label.setAttribute('y', y + 4);
    label.setAttribute('text-anchor', 'end');
    label.setAttribute('font', '12px "Helvetica Neue",Arial,sans-serif');
    label.setAttribute('fill', '#111');
    label.textContent = s.label + '  (' + s.weight + '%)';
    svg.appendChild(label);

    // Right text
    svg.appendChild(el('text', {
      x: txtStart, y: y + 4, 'text-anchor': 'start',
      'font': '11px "Helvetica Neue",Arial,sans-serif', fill: '#222'
    }, `${fmt(s.est)} [${fmt(round2(low))}, ${fmt(round2(high))}]`));
  });

  // Pooled row
  // separator line
  svg.appendChild(el('line', {
    x1: M.left - 10, y1: poolY - 32, x2: W - M.right + 30, y2: poolY - 32,
    stroke: '#888', 'stroke-width': 1, 'stroke-dasharray': '3 3'
  }));

  const xp = xOf(pooledVal);
  const diamondHalfW = 16;
  const diamondHalfH = 9;
  svg.appendChild(el('polygon', {
    points: `${xp - diamondHalfW},${poolY} ${xp},${poolY - diamondHalfH} ${xp + diamondHalfW},${poolY} ${xp},${poolY + diamondHalfH}`,
    fill: '#1a4f8b', stroke: '#0d3358', 'stroke-width': 1
  }));

  svg.appendChild(el('text', {
    x: plotX - 10, y: poolY + 4, 'text-anchor': 'end',
    'font': '600 12px "Helvetica Neue",Arial,sans-serif', fill: '#111'
  }, 'Pooled (Fixed-Effect)'));

  svg.appendChild(el('text', {
    x: txtStart, y: poolY + 4, 'text-anchor': 'start',
    'font': '600 11px "Helvetica Neue",Arial,sans-serif', fill: '#0d3358'
  }, fmt(pooledVal)));
}