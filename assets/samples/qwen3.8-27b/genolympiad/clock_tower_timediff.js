async function render(stage) {
  const W = 512, H = 512;
  stage.style.position = 'relative';
  stage.style.width = W + 'px';
  stage.style.height = H + 'px';
  stage.style.overflow = 'hidden';
  stage.innerHTML = '';

  const svgNS = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(svgNS, 'svg');
  svg.setAttribute('width', W);
  svg.setAttribute('height', H);
  svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
  svg.style.display = 'block';

  // ---------- defs ----------
  const defs = document.createElementNS(svgNS, 'defs');
  svg.appendChild(defs);

  const sky = el('linearGradient', { id: 'sky', x1: '0', y1: '0', x2: '0', y2: '1' });
  sky.appendStops([
    ['#d7ecf6', '0%'],
    ['#eef6fb', '55%'],
    ['#fdf7ee', '100%']
  ]);
  defs.appendChild(sky);

  const sun = el('radialGradient', { id: 'sun', cx: '0.5', cy: '0.5', r: '0.5' });
  sun.appendStops([
    ['#fff7d6', '0%'],
    ['#ffe9a3', '55%'],
    ['rgba(255,233,163,0)', '100%']
  ]);
  defs.appendChild(sun);

  const ground = el('linearGradient', { id: 'ground', x1: '0', y1: '0', x2: '0', y2: '1' });
  ground.appendStops([
    ['#dbe6dd', '0%'],
    ['#c2d2c8', '100%']
  ]);
  defs.appendChild(ground);

  // ---------- sky ----------
  const bg = el('rect', { x: 0, y: 0, width: W, height: H, fill: 'url(#sky)' });
  svg.appendChild(bg);

  // sun
  const sunC = el('circle', { cx: 398, cy: 110, r: 86, fill: 'url(#sun)' });
  svg.appendChild(sunC);
  svg.appendChild(el('circle', { cx: 398, cy: 110, r: 30, fill: '#fff4c9' }));

  // clouds
  function cloud(cx, cy, s, o) {
    const g = el('g', { transform: 'translate(' + cx + ',' + cy + ') scale(' + s + ')', opacity: o });
    [[0, 0, 22], [22, 4, 18], [-20, 6, 16], [8, -10, 18], [-8, -8, 16]].forEach(p => {
      g.appendChild(el('ellipse', { cx: p[0], cy: p[1], rx: p[2], ry: p[2] * 0.8, fill: '#ffffff' }));
    });
    return g;
  }
  svg.appendChild(cloud(95, 95, 1.0, 0.95));
  svg.appendChild(cloud(270, 70, 0.7, 0.8));
  svg.appendChild(cloud(455, 165, 0.6, 0.85));
  svg.appendChild(cloud(180, 150, 0.5, 0.7));

  // birds
  function bird(x, y, s) {
    const p = el('path', {
      d: 'M0,0 q6,-6 12,0 q6,-6 12,0',
      fill: 'none', stroke: '#6c7a82', 'stroke-width': 1.4, 'stroke-linecap': 'round',
      transform: 'translate(' + x + ',' + y + ') scale(' + s + ')'
    });
    return p;
  }
  svg.appendChild(bird(300, 120, 1));
  svg.appendChild(bird(330, 135, 0.8));
  svg.appendChild(bird(120, 185, 0.7));

  // ---------- ground ----------
  svg.appendChild(el('rect', { x: 0, y: 384, width: W, height: H - 384, fill: 'url(#ground)' }));
  // distant hills
  svg.appendChild(el('path', { d: 'M0,392 Q120,372 256,390 T512,388 L512,392 L0,392 Z', fill: '#cdd9cf', opacity: 0.7 }));
  // path
  svg.appendChild(el('path', { d: 'M236,392 L150,512 L362,512 L276,392 Z', fill: '#e6ddc7' }));
  // trees
  function tree(x, s) {
    const g = el('g', { transform: 'translate(' + x + ',392) scale(' + s + ')' });
    g.appendChild(el('rect', { x: -3, y: -22, width: 6, height: 22, fill: '#8a6a45' }));
    g.appendChild(el('circle', { cx: 0, cy: -30, r: 16, fill: '#7fae6f' }));
    g.appendChild(el('circle', { cx: -10, cy: -24, r: 11, fill: '#8bbf7c' }));
    g.appendChild(el('circle', { cx: 10, cy: -24, r: 11, fill: '#8bbf7c' }));
    return g;
  }
  svg.appendChild(tree(58, 1));
  svg.appendChild(tree(466, 1.05));
  svg.appendChild(tree(18, 0.8));

  // ---------- banner ----------
  const banner = el('g', {});
  svg.appendChild(banner);
  banner.appendChild(el('rect', { x: 96, y: 18, width: 320, height: 34, rx: 17, fill: '#f6ecd9', stroke: '#c99a3c', 'stroke-width': 1.5 }));
  const title = el('text', {
    x: 256, y: 41, 'text-anchor': 'middle',
    'font-family': 'Georgia, "Times New Roman", serif',
    'font-size': 17, 'letter-spacing': '5', fill: '#7a5a1f', 'font-weight': 'bold'
  });
  title.textContent = 'WORLD CLOCKS';
  banner.appendChild(title);

  // small divider dots
  banner.appendChild(el('circle', { cx: 120, cy: 35, r: 2.5, fill: '#c99a3c' }));
  banner.appendChild(el('circle', { cx: 392, cy: 35, r: 2.5, fill: '#c99a3c' }));

  // ---------- tower ----------
  function tower(cx, label, hour, minute) {
    const g = el('g', {});
    const baseY = 392;
    const w = 92;
    const half = w / 2;

    // shadow
    g.appendChild(el('ellipse', { cx: cx, cy: baseY + 4, rx: 60, ry: 9, fill: 'rgba(60,80,70,0.18)' }));

    // body
    const bodyTop = 128;
    const bodyH = baseY - bodyTop;
    const bodyGrad = el('linearGradient', { id: 'tb' + cx, x1: '0', y1: '0', x2: '1', y2: '0' });
    bodyGrad.appendStops([['#f7f3ea', '0%'], ['#e7e0d0', '55%'], ['#d8cfba', '100%']]);
    defs.appendChild(bodyGrad);

    g.appendChild(el('rect', { x: cx - half, y: bodyTop, width: w, height: bodyH, fill: 'url(#tb' + cx + ')' }));
    g.appendChild(el('rect', { x: cx - half, y: bodyTop, width: w, height: bodyH, fill: 'none', stroke: '#b9ab8c', 'stroke-width': 1 }));

    // side pilasters
    g.appendChild(el('rect', { x: cx - half, y: bodyTop, width: 7, height: bodyH, fill: '#e0d8c6' }));
    g.appendChild(el('rect', { x: cx + half - 7, y: bodyTop, width: 7, height: bodyH, fill: '#cfc6b0' }));

    // cornice under spire
    g.appendChild(el('rect', { x: cx - half - 6, y: bodyTop - 8, width: w + 12, height: 8, fill: '#e7e0d0', stroke: '#b9ab8c', 'stroke-width': 1 }));

    // ---- spire (roof) ----
    const spire = el('g', {});
    const roofBase = bodyTop - 8;
    const roofH = 54;
    spire.appendChild(el('path', {
      d: 'M' + (cx - half - 2) + ',' + roofBase +
         ' L' + (cx - half - 2) + ',' + (roofBase - 12) +
         ' L' + (cx + half + 2) + ',' + (roofBase - 12) +
         ' L' + (cx + half + 2) + ',' + roofBase + ' Z',
      fill: '#cfc6b0', stroke: '#b9ab8c', 'stroke-width': 1
    }));
    spire.appendChild(el('path', {
      d: 'M' + (cx - half) + ',' + (roofBase - 12) +
         ' L' + cx + ',' + (roofBase - 12 - roofH) +
         ' L' + (cx + half) + ',' + (roofBase - 12) + ' Z',
      fill: '#5f7d8a', stroke: '#47616d', 'stroke-width': 1
    }));
    // roof shading
    spire.appendChild(el('path', {
      d: 'M' + cx + ',' + (roofBase - 12 - roofH) +
         ' L' + (cx + half) + ',' + (roofBase - 12) +
         ' L' + cx + ',' + (roofBase - 12) + ' Z',
      fill: '#47616d', opacity: 0.4
    }));
    // finial
    spire.appendChild(el('line', { x1: cx, y1: roofBase - 12 - roofH, x2: cx, y2: roofBase - 12 - roofH - 14, stroke: '#7a5a1f', 'stroke-width': 2 }));
    spire.appendChild(el('circle', { cx: cx, cy: roofBase - 12 - roofH - 16, r: 4, fill: '#e6c14a', stroke: '#a8842a', 'stroke-width': 1 }));
    g.appendChild(spire);

    // ---- clock face ----
    const clockCy = bodyTop + 78;
    const clockR = 40;
    g.appendChild(el('circle', { cx: cx, cy: clockCy, r: clockR + 5, fill: '#7a5a1f' }));
    g.appendChild(el('circle', { cx: cx, cy: clockCy, r: clockR + 1, fill: '#fbf7ec', stroke: '#caa43f', 'stroke-width': 3 }));
    // inner ring
    g.appendChild(el('circle', { cx: cx, cy: clockCy, r: clockR - 5, fill: 'none', stroke: '#e3d6b6', 'stroke-width': 1 }));

    // ticks
    for (let i = 0; i < 60; i++) {
      const a = (i / 60) * Math.PI * 2 - Math.PI / 2;
      const isHour = i % 5 === 0;
      const r1 = clockR - (isHour ? 9 : 4);
      const r2 = clockR - 3;
      const x1 = cx + Math.cos(a) * r1, y1 = clockCy + Math.sin(a) * r1;
      const x2 = cx + Math.cos(a) * r2, y2 = clockCy + Math.sin(a) * r2;
      g.appendChild(el('line', { x1, y1, x2, y2, stroke: isHour ? '#3a3a3a' : '#9a9a9a', 'stroke-width': isHour ? 2 : 1 }));
    }

    // numerals 1-12
    for (let n = 1; n <= 12; n++) {
      const a = (n / 12) * Math.PI * 2 - Math.PI / 2;
      const rx = clockR - 16;
      const x = cx + Math.cos(a) * rx;
      const y = clockCy + Math.sin(a) * rx;
      const t = el('text', {
        x, y: y + 4, 'text-anchor': 'middle',
        'font-family': 'Georgia, serif', 'font-size': 11, 'font-weight': 'bold', fill: '#333333'
      });
      t.textContent = n;
      g.appendChild(t);
    }

    // hands
    function hand(len, wdt, col, hh) {
      const a = hh - Math.PI / 2;
      const x2 = cx + Math.cos(a) * len;
      const y2 = clockCy + Math.sin(a) * len;
      const x1 = cx - Math.cos(a) * (len * 0.18);
      const y1 = clockCy - Math.sin(a) * (len * 0.18);
      g.appendChild(el('line', { x1, y1, x2, y2, stroke: col, 'stroke-width': wdt, 'stroke-linecap': 'round' }));
    }
    // hour hand
    hand(clockR * 0.55, 5, '#2b2b2b', (hour / 12) * Math.PI * 2);
    // minute hand
    hand(clockR * 0.8, 3.2, '#2b2b2b', (minute / 60) * Math.PI * 2);
    // center
    g.appendChild(el('circle', { cx, cy: clockCy, r: 4, fill: '#7a5a1f' }));
    g.appendChild(el('circle', { cx, cy: clockCy, r: 1.6, fill: '#e6c14a' }));

    // ---- base plinth ----
    g.appendChild(el('rect', { x: cx - half - 6, y: baseY - 16, width: w + 12, height: 16, fill: '#d8cfba', stroke: '#b9ab8c', 'stroke-width': 1 }));
    g.appendChild(el('rect', { x: cx - half - 10, y: baseY - 4, width: w + 20, height: 4, fill: '#c4b99e' }));

    // ---- label plaque ----
    const plqY = bodyTop + 130;
    g.appendChild(el('rect', { x: cx - 46, y: plqY, width: 92, height: 24, rx: 4, fill: '#7a5a1f', stroke: '#e6c14a', 'stroke-width': 1.5 }));
    const lbl = el('text', {
      x: cx, y: plqY + 16, 'text-anchor': 'middle',
      'font-family': 'Georgia, serif', 'font-size': 14, 'letter-spacing': '2',
      'font-weight': 'bold', fill: '#f6ecd9'
    });
    lbl.textContent = label;
    g.appendChild(lbl);

    // small door at base
    g.appendChild(el('path', {
      d: 'M' + (cx - 12) + ',' + (baseY) + ' L' + (cx - 12) + ',' + (baseY - 20) +
         ' A12,12 0 0 1 ' + (cx + 12) + ',' + (baseY - 20) + ' L' + (cx + 12) + ',' + (baseY) + ' Z',
      fill: '#5b4636', stroke: '#3d2f24', 'stroke-width': 1
    }));

    return g;
  }

  // London 3:00 -> hour=3, minute=0
  // Tokyo is +9h -> 12:00 -> hour=12, minute=0
  svg.appendChild(tower(150, 'LONDON', 3, 0));
  svg.appendChild(tower(362, 'TOKYO', 12, 0));

  stage.appendChild(svg);
}

function el(tag, attrs) {
  const n = document.createElementNS('http://www.w3.org/2000/svg', tag);
  if (attrs) {
    for (const k in attrs) n.setAttribute(k, attrs[k]);
  }
  return n;
}

(function patchGradient() {
  const proto = document.createElementNS('http://www.w3.org/2000/svg', 'g');
  if (proto.appendStops) return;
  ['linearGradient', 'radialGradient'].forEach(function (tg) {
    const orig = document.createElementNS;
    // augment prototype
    const protoEl = Object.getPrototypeOf(document.createElementNS('http://www.w3.org/2000/svg', tg));
    protoEl.appendStops = function (stops) {
      stops.forEach(function (s) {
        const st = document.createElementNS('http://www.w3.org/2000/svg', 'stop');
        st.setAttribute('stop-color', s[0]);
        st.setAttribute('offset', s[1]);
        this.appendChild(st);
      });
    };
  });
})();