async function render(stage) {
  stage.innerHTML = '';
  stage.style.overflow = 'hidden';
  stage.style.position = stage.style.position || 'relative';

  const NS = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(NS, 'svg');
  svg.setAttribute('width', '512');
  svg.setAttribute('height', '512');
  svg.setAttribute('viewBox', '0 0 512 512');
  svg.style.display = 'block';
  stage.appendChild(svg);

  const mk = (tag, attrs = {}, parent = svg) => {
    const e = document.createElementNS(NS, tag);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    parent.appendChild(e);
    return e;
  };
  const txt = (s, attrs, parent = svg) => {
    const e = mk('text', attrs, parent);
    e.textContent = s;
    return e;
  };

  // ---------- Defs ----------
  const defs = mk('defs');

  const sky = mk('linearGradient', { id: 'sky', x1: 0, y1: 0, x2: 0, y2: 1 }, defs);
  mk('stop', { offset: '0', 'stop-color': '#5fb8ea' }, sky);
  mk('stop', { offset: '1', 'stop-color': '#dff3ff' }, sky);

  const ped = mk('linearGradient', { id: 'ped', x1: 0, y1: 0, x2: 0, y2: 1 }, defs);
  mk('stop', { offset: '0', 'stop-color': '#a89f94' }, ped);
  mk('stop', { offset: '1', 'stop-color': '#7d7469' }, ped);

  const cob = mk('pattern', { id: 'cob', width: 22, height: 14, patternUnits: 'userSpaceOnUse' }, defs);
  mk('rect', { x: 0, y: 0, width: 22, height: 14, fill: '#7f766b' }, cob);
  mk('rect', { x: 1, y: 1, width: 9, height: 5, rx: 3, fill: '#a39a8f' }, cob);
  mk('rect', { x: 12, y: 1, width: 9, height: 5, rx: 3, fill: '#978d82' }, cob);
  mk('rect', { x: -6, y: 8, width: 9, height: 5, rx: 3, fill: '#91867a' }, cob);
  mk('rect', { x: 6, y: 8, width: 9, height: 5, rx: 3, fill: '#aaa196' }, cob);
  mk('rect', { x: 17, y: 8, width: 9, height: 5, rx: 3, fill: '#8b8075' }, cob);

  const stripe = mk('pattern', { id: 'stripe', width: 40, height: 10, patternUnits: 'userSpaceOnUse' }, defs);
  mk('rect', { x: 0, y: 0, width: 40, height: 10, fill: '#2a9d9a' }, stripe);
  mk('rect', { x: 20, y: 0, width: 20, height: 10, fill: '#d62828' }, stripe);

  const wicker = mk('pattern', { id: 'wicker', width: 6, height: 6, patternUnits: 'userSpaceOnUse', patternTransform: 'rotate(45)' }, defs);
  mk('rect', { x: 0, y: 0, width: 6, height: 6, fill: '#6b4a2b' }, wicker);
  mk('rect', { x: 0, y: 0, width: 3, height: 6, fill: '#8f6a3f' }, wicker);

  const glass = mk('linearGradient', { id: 'glass', x1: 0, y1: 0, x2: 1, y2: 1 }, defs);
  mk('stop', { offset: '0', 'stop-color': '#2f4a5c' }, glass);
  mk('stop', { offset: '0.5', 'stop-color': '#78a4b8' }, glass);
  mk('stop', { offset: '1', 'stop-color': '#1d3142' }, glass);

  // ---------- Sky ----------
  mk('rect', { x: 0, y: 0, width: 512, height: 512, fill: 'url(#sky)' });

  // ---------- Background buildings ----------
  const bgColors = ['#e9dcc4', '#d9c6a5', '#efe6d6', '#cfbfa3'];
  for (let i = 0; i < 9; i++) {
    const x = -10 + i * 62;
    const h = 150 + ((i * 37) % 60);
    mk('rect', { x, y: 40 + (i % 3) * 10, width: 66, height: h, fill: bgColors[i % bgColors.length] });
    mk('rect', { x, y: 36 + (i % 3) * 10, width: 66, height: 6, fill: '#8a6e55' });
    for (let r = 0; r < 4; r++) {
      for (let c = 0; c < 2; c++) {
        mk('rect', {
          x: x + 10 + c * 26, y: 60 + (i % 3) * 10 + r * 30,
          width: 14, height: 18, fill: '#3e5a6b', stroke: '#f5f0e6', 'stroke-width': 1.5
        });
      }
    }
  }

  // ---------- Left and right neighbouring buildings ----------
  mk('rect', { x: 0, y: 150, width: 150, height: 260, fill: '#e8dfcf' });
  mk('rect', { x: 0, y: 140, width: 150, height: 12, fill: '#7a5c42' });
  mk('rect', { x: 362, y: 150, width: 150, height: 260, fill: '#ddd2bd' });
  mk('rect', { x: 362, y: 140, width: 150, height: 12, fill: '#7a5c42' });
  [[12, 170], [90, 170], [12, 240], [90, 240], [380, 170], [450, 170], [380, 240], [450, 240]].forEach(([x, y]) => {
    mk('rect', { x, y, width: 46, height: 52, fill: '#3b5565', stroke: '#fbf7ef', 'stroke-width': 3 });
    mk('line', { x1: x + 23, y1: y, x2: x + 23, y2: y + 52, stroke: '#fbf7ef', 'stroke-width': 2 });
  });

  // ---------- Main building (white facade) ----------
  mk('rect', { x: 150, y: 40, width: 220, height: 262, fill: '#fbfbf8' });
  mk('rect', { x: 150, y: 40, width: 220, height: 6, fill: '#c9c4b8' });
  mk('rect', { x: 150, y: 296, width: 220, height: 4, fill: '#c9c4b8' });
  // Cornice lines
  mk('rect', { x: 150, y: 224, width: 220, height: 3, fill: '#d5d0c4' });

  // Top floor windows + flower boxes
  [[180, 0], [290, 0]].forEach(([x]) => {
    mk('rect', { x: x - 4, y: 86, width: 58, height: 80, fill: '#e9e4d8' });
    mk('rect', { x, y: 90, width: 50, height: 72, fill: 'url(#glass)', stroke: '#ffffff', 'stroke-width': 3 });
    mk('line', { x1: x + 25, y1: 90, x2: x + 25, y2: 162, stroke: '#ffffff', 'stroke-width': 2 });
    mk('line', { x1: x, y1: 126, x2: x + 50, y2: 126, stroke: '#ffffff', 'stroke-width': 2 });
    // Flower box
    mk('rect', { x: x - 4, y: 162, width: 58, height: 11, rx: 2, fill: '#5b3b22' });
    for (let f = 0; f < 11; f++) {
      mk('circle', { cx: x - 1 + f * 5.2, cy: 160, r: 4.2, fill: f % 2 ? '#d7261e' : '#b3121b' });
      mk('circle', { cx: x - 1 + f * 5.2, cy: 156.5, r: 2.8, fill: '#ff5a4a' });
    }
  });

  // Small French flag on left window box
  mk('line', { x1: 222, y1: 118, x2: 222, y2: 160, stroke: '#555', 'stroke-width': 1.5 });
  mk('rect', { x: 210, y: 116, width: 12, height: 8, fill: '#1f4fa3' });
  mk('rect', { x: 221, y: 116, width: 6, height: 8, fill: '#ffffff' });
  mk('rect', { x: 226, y: 116, width: 6, height: 8, fill: '#d62828' });

  // 3D "LE CONSULAT" sign
  mk('rect', { x: 186, y: 196, width: 148, height: 26, rx: 3, fill: '#ffffff', stroke: '#d9d4c7', 'stroke-width': 1 });
  txt('LE CONSULAT', {
    x: 262, y: 215, 'text-anchor': 'middle', 'font-family': 'Georgia, serif',
    'font-weight': 'bold', 'font-size': 18, fill: '#7a0c0c', 'letter-spacing': 1.5
  });
  txt('LE CONSULAT', {
    x: 260, y: 213, 'text-anchor': 'middle', 'font-family': 'Georgia, serif',
    'font-weight': 'bold', 'font-size': 18, fill: '#e02a2a', 'letter-spacing': 1.5
  });

  // First floor windows with small red awnings
  [[178, 0], [292, 0]].forEach(([x]) => {
    mk('rect', { x: x - 4, y: 236, width: 58, height: 56, fill: '#e6e0d2' });
    mk('rect', { x, y: 240, width: 50, height: 48, fill: 'url(#glass)', stroke: '#ffffff', 'stroke-width': 3 });
    mk('line', { x1: x + 25, y1: 240, x2: x + 25, y2: 288, stroke: '#ffffff', 'stroke-width': 2 });
    // mini awning
    mk('path', {
      d: `M${x - 6},230 L${x + 56},230 L${x + 60},240 L${x - 10},240 Z`, fill: '#c81d25'
    });
    for (let s = 0; s < 6; s++) {
      mk('rect', { x: x - 10 + s * 12, y: 230, width: 6, height: 10, fill: '#ffffff', opacity: 0.85 });
    }
  });

  // Red and white square logo between first floor windows
  mk('rect', { x: 246, y: 248, width: 30, height: 30, fill: '#c81d25', stroke: '#ffffff', 'stroke-width': 2 });
  mk('rect', { x: 252, y: 254, width: 18, height: 18, fill: '#ffffff' });
  mk('circle', { cx: 261, cy: 263, r: 5, fill: '#c81d25' });

  // ---------- Ground floor shop front ----------
  mk('rect', { x: 150, y: 330, width: 220, height: 66, fill: '#f2efe8' });
  // Windows under the awning
  [[158, 0], [272, 0]].forEach(([x]) => {
    mk('rect', { x, y: 342, width: 52, height: 52, fill: 'url(#glass)', stroke: '#ffffff', 'stroke-width': 3 });
  });
  // Door
  mk('rect', { x: 216, y: 340, width: 40, height: 56, fill: '#24443c', stroke: '#ffffff', 'stroke-width': 3 });
  mk('circle', { cx: 250, cy: 370, r: 2, fill: '#e0c070' });

  // Large retractable awning
  const awningTop = mk('rect', { x: 140, y: 298, width: 240, height: 24, fill: 'url(#stripe)' });
  // Scalloped valance
  const scallopCount = 12;
  const sw = 240 / scallopCount;
  for (let i = 0; i < scallopCount; i++) {
    const x = 140 + i * sw;
    mk('path', {
      d: `M${x},322 L${x + sw},322 A${sw / 2},${sw / 2 + 4} 0 0 1 ${x},322 Z`,
      fill: 'url(#stripe)'
    });
  }
  // Valance lettering
  mk('rect', { x: 170, y: 306, width: 180, height: 13, rx: 2, fill: 'rgba(255,255,255,0.85)' });
  txt('RESTAURANT · LE CONSULAT', {
    x: 260, y: 316, 'text-anchor': 'middle', 'font-family': 'Georgia, serif',
    'font-size': 9.5, 'font-style': 'italic', 'font-weight': 'bold', fill: '#7a0c0c'
  });
  // Awning shadow on the facade
  mk('rect', { x: 140, y: 330, width: 240, height: 6, fill: 'rgba(0,0,0,0.12)' });

  // ---------- Pavement & curved street ----------
  mk('path', { d: 'M0,396 Q256,372 512,396 L512,512 L0,512 Z', fill: 'url(#cob)' });
  mk('path', { d: 'M0,396 Q256,372 512,396 L512,404 Q256,380 0,404 Z', fill: '#c9bfae' });
  mk('path', { d: 'M0,470 Q256,455 512,470 L512,512 L0,512 Z', fill: 'rgba(0,0,0,0.08)' });

  // ---------- Table & chair helpers ----------
  const chair = (cx, cy, facing = 1) => {
    // seat
    mk('ellipse', { cx, cy, rx: 11, ry: 5, fill: '#4b3320' });
    // back
    mk('path', {
      d: `M${cx - 10},${cy} Q${cx - 10},${cy - 26 * facing} ${cx},${cy - 26 * facing} Q${cx + 10},${cy - 26 * facing} ${cx + 10},${cy}`,
      fill: 'url(#wicker)', stroke: '#3d2716', 'stroke-width': 1.5
    });
    // legs
    mk('line', { x1: cx - 8, y1: cy + 2, x2: cx - 9, y2: cy + 14, stroke: '#3d2716', 'stroke-width': 2 });
    mk('line', { x1: cx + 8, y1: cy + 2, x2: cx + 9, y2: cy + 14, stroke: '#3d2716', 'stroke-width': 2 });
  };

  const table = (cx, cy, r) => {
    mk('line', { x1: cx, y1: cy, x2: cx, y2: cy + 22, stroke: '#2b2b2b', 'stroke-width': 3 });
    mk('ellipse', { cx, cy: cy + 23, rx: 9, ry: 3, fill: '#2b2b2b' });
    mk('ellipse', { cx, cy: cy + 1, rx: r, ry: r * 0.45, fill: '#3a3a3a' });
    mk('ellipse', { cx, cy, rx: r, ry: r * 0.45, fill: '#fdfbf4', stroke: '#c9c2b2', 'stroke-width': 1 });
    // cup and plate details
    mk('ellipse', { cx: cx - r * 0.3, cy: cy - 1, rx: 4, ry: 2, fill: '#ffffff', stroke: '#b9b2a2', 'stroke-width': 0.6 });
    mk('rect', { x: cx + r * 0.2, y: cy - 6, width: 4, height: 5, rx: 1, fill: '#b5402f' });
  };

  // Person helper
  const person = (x, y, shirt, pants, scale = 1, seated = false) => {
    const g = mk('g', { transform: `translate(${x},${y}) scale(${scale})` });
    const skin = ['#f1c9a5', '#d9a77f', '#b57a52', '#f7d7b8'][Math.floor(Math.abs(Math.sin(x * 7 + y)) * 4) % 4];
    const hair = ['#2a1d14', '#6b4a2e', '#c9a46a', '#1a1a1a'][Math.floor(Math.abs(Math.cos(x + y * 3)) * 4) % 4];
    if (seated) {
      mk('rect', { x: -7, y: 8, width: 14, height: 14, rx: 4, fill: pants }, g);
      mk('rect', { x: -6, y: -8, width: 12, height: 18, rx: 5, fill: shirt }, g);
      mk('rect', { x: -9, y: 2, width: 4, height: 13, rx: 2, fill: shirt }, g);
    } else {
      mk('rect', { x: -5, y: 8, width: 4, height: 18, rx: 1.5, fill: pants }, g);
      mk('rect', { x: 1, y: 8, width: 4, height: 18, rx: 1.5, fill: pants }, g);
      mk('rect', { x: -7, y: -8, width: 14, height: 18, rx: 5, fill: shirt }, g);
      mk('rect', { x: -10, y: -6, width: 4, height: 14, rx: 2, fill: shirt }, g);
      mk('rect', { x: 6, y: -6, width: 4, height: 14, rx: 2, fill: shirt }, g);
    }
    mk('circle', { cx: 0, cy: -15, r: 6, fill: skin }, g);
    mk('path', { d: 'M-6,-16 Q0,-26 6,-16 Q4,-20 0,-20 Q-4,-20 -6,-16 Z', fill: hair }, g);
    return g;
  };

  // ---------- Outdoor seating (back to front) ----------
  // Table group A (left-center)
  chair(176, 452, -1);
  chair(214, 470, 1);
  person(180, 418, '#2e5aa8', '#2b2b2b', 0.9, true);
  person(204, 440, '#e8e0cc', '#4a5a6a', 0.95, true);
  table(190, 448, 24);
  chair(244, 455, -1);
  person(258, 428, '#c33b3b', '#333', 0.95, true);

  // Table group B (center-right)
  chair(330, 438, -1);
  person(330, 410, '#f0c419', '#1d3557', 0.95, true);
  person(298, 432, '#4b7d4a', '#3b3b3b', 0.9, true);
  table(312, 448, 22);
  chair(296, 466, 1);
  chair(340, 470, 1);

  // Table group C (far left)
  chair(72, 470, 1);
  person(60, 432, '#7b3f9e', '#1f2a44', 0.95, true);
  table(90, 462, 22);
  chair(114, 474, 1);
  person(116, 440, '#e07a2d', '#2c2c2c', 0.9, true);

  // Standing patrons and walkers
  person(42, 420, '#3f6e8c', '#202020', 1.05, false);
  person(226, 392, '#8a1e3f', '#2d3e50', 0.85, false);
  person(358, 388, '#2e8b57', '#363636', 0.85, false);
  person(470, 405, '#555b66', '#222', 1.0, false);

  // ---------- Red parasol and its table ----------
  mk('line', { x1: 430, y1: 330, x2: 430, y2: 448, stroke: '#333', 'stroke-width': 3 });
  mk('path', {
    d: 'M386,332 Q430,276 476,332 Z', fill: '#d62828', stroke: '#8f1414', 'stroke-width': 1.2
  });
  mk('path', { d: 'M430,284 Q418,308 430,332', fill: 'none', stroke: '#ffffff', 'stroke-width': 3, opacity: 0.8 });
  mk('path', { d: 'M446,298 Q440,318 446,332', fill: 'none', stroke: '#ffffff', 'stroke-width': 2, opacity: 0.7 });
  for (let i = 0; i < 5; i++) {
    const x = 386 + i * 22.5;
    mk('path', { d: `M${x},332 Q${x + 11},340 ${x + 22.5},332`, fill: '#d62828', stroke: '#8f1414', 'stroke-width': 0.6 });
  }
  chair(414, 452, -1);
  person(412, 420, '#1b1b1b', '#3a4a5a', 0.95, true);
  table(438, 452, 20);
  chair(462, 462, 1);
  person(476, 436, '#f5f1e6', '#2a2a2a', 0.9, true);

  // ---------- Lamp post (street detail) ----------
  mk('line', { x1: 136, y1: 300, x2: 136, y2: 430, stroke: '#2e2e2e', 'stroke-width': 3 });
  mk('ellipse', { cx: 136, cy: 430, rx: 6, ry: 2.5, fill: '#2e2e2e' });
  mk('path', { d: 'M136,300 Q140,292 146,296', fill: 'none', stroke: '#2e2e2e', 'stroke-width': 2 });
  mk('rect', { x: 143, y: 294, width: 8, height: 10, rx: 2, fill: '#ffe9a8', stroke: '#2e2e2e', 'stroke-width': 1 });

  // ---------- Foreground stone bollards ----------
  const bollard = (x, y) => {
    mk('rect', { x: x - 8, y, width: 16, height: 42, rx: 3, fill: 'url(#ped)' });
    mk('ellipse', { cx: x, cy: y, rx: 8, ry: 3, fill: '#d6cfbf' });
    mk('rect', { x: x - 8, y: y + 26, width: 16, height: 3, fill: 'rgba(0,0,0,0.15)' });
  };
  bollard(30, 466);
  bollard(104, 482);
  bollard(402, 484);
  bollard(486, 468);

  // Subtle vignette for depth
  const vig = mk('radialGradient', { id: 'vig', cx: 0.5, cy: 0.5, r: 0.75 }, defs);
  mk('stop', { offset: '0.6', 'stop-color': '#000', 'stop-opacity': 0 }, vig);
  mk('stop', { offset: '1', 'stop-color': '#000', 'stop-opacity': 0.18 }, vig);
  mk('rect', { x: 0, y: 0, width: 512, height: 512, fill: 'url(#vig)', 'pointer-events': 'none' });

  return svg;
}