async function render(stage) {
  stage.innerHTML = '';
  stage.style.background = '#ffffff';
  stage.style.overflow = 'hidden';

  let seed = 7;
  const rnd = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
  const jit = a => (rnd() - 0.5) * a;

  const defs = [];
  let cid = 0;

  const clipPoly = pts => {
    const id = 'clip' + (cid++);
    defs.push(`<clipPath id="${id}"><polygon points="${pts.map(p => p.join(',')).join(' ')}"/></clipPath>`);
    return id;
  };

  // Hand-drawn style line with slight wobble and variable weight
  const hl = (x1, y1, x2, y2, w = 1.5, op = 1) => {
    const mx = (x1 + x2) / 2 + jit(1.6);
    const my = (y1 + y2) / 2 + jit(1.6);
    const sw = (w + rnd() * 0.7).toFixed(2);
    return `<path d="M${(x1 + jit(1)).toFixed(1)},${(y1 + jit(1)).toFixed(1)} Q${mx.toFixed(1)},${my.toFixed(1)} ${(x2 + jit(1)).toFixed(1)},${(y2 + jit(1)).toFixed(1)}" stroke="#111" stroke-width="${sw}" fill="none" stroke-linecap="round" opacity="${op}"/>`;
  };

  // Diagonal hatching clipped to a polygon
  const hatchPoly = (pts, gap = 4, sw = 0.7) => {
    const xs = pts.map(p => p[0]), ys = pts.map(p => p[1]);
    const bx = Math.min(...xs), by = Math.min(...ys);
    const bw = Math.max(...xs) - bx, bh = Math.max(...ys) - by;
    const id = clipPoly(pts);
    let s = `<g clip-path="url(#${id})">`;
    for (let k = -bh; k < bw + bh; k += gap) {
      s += `<line x1="${(bx + k).toFixed(1)}" y1="${(by + bh).toFixed(1)}" x2="${(bx + k + bh).toFixed(1)}" y2="${by.toFixed(1)}" stroke="#222" stroke-width="${sw}"/>`;
    }
    return s + '</g>';
  };

  // Rectangle outline in sketch style
  const rectHL = (x, y, w, h, sw = 1.6) =>
    hl(x, y, x + w, y, sw) + hl(x + w, y, x + w, y + h, sw) +
    hl(x + w, y + h, x, y + h, sw) + hl(x, y + h, x, y, sw);

  // Window with frame, muntins, sill, shutters and glass reflections
  const windowUnit = (x, y, w, h) => {
    let s = '';
    s += `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#fff"/>`;
    s += rectHL(x, y, w, h, 1.8);
    s += rectHL(x + 4, y + 4, w - 8, h - 8, 1);
    s += hl(x + w / 2, y + 4, x + w / 2, y + h - 4, 1.1);
    s += hl(x + 4, y + h / 2, x + w - 4, y + h / 2, 1.1);
    // glass reflections
    s += hl(x + 8, y + h * 0.7, x + 8 + w * 0.22, y + h * 0.3, 0.8, 0.6);
    s += hl(x + 12 + w * 0.12, y + h * 0.8, x + 12 + w * 0.34, y + h * 0.4, 0.8, 0.5);
    // sill
    s += hl(x - 6, y + h + 2, x + w + 6, y + h + 2, 2.2);
    s += hl(x - 8, y + h + 7, x + w + 8, y + h + 7, 1.4);
    // lintel
    s += hl(x - 4, y - 5, x + w + 4, y - 5, 1.3);
    // shutters with louvers
    const sw = 10;
    [[x - sw - 4], [x + w + 4]].forEach(([sx]) => {
      s += rectHL(sx, y + 2, sw, h - 4, 1.3);
      for (let ly = y + 8; ly < y + h - 6; ly += 5) {
        s += hl(sx + 2, ly, sx + sw - 2, ly + 2, 0.7, 0.9);
      }
    });
    return s;
  };

  // Shrub drawn as scalloped mass with shadow hatching
  const shrub = (cx, cy, r) => {
    let s = '';
    const n = 9;
    let d = '';
    for (let i = 0; i <= n; i++) {
      const a = (i / n) * Math.PI * 2;
      const rr = r * (0.9 + rnd() * 0.18);
      const x = cx + Math.cos(a) * rr;
      const y = cy + Math.sin(a) * rr * 0.85;
      d += (i === 0 ? 'M' : 'Q') + (x + jit(2)).toFixed(1) + ',' + (y + jit(2)).toFixed(1) + ' ';
      if (i > 0) {
        const am = a - Math.PI / n;
        d += (cx + Math.cos(am) * r * 1.22).toFixed(1) + ',' + (cy + Math.sin(am) * r * 1.0).toFixed(1) + ' ';
      }
    }
    s += `<path d="${d}Z" fill="#fff" stroke="#111" stroke-width="1.5" stroke-linejoin="round"/>`;
    const shade = [[cx + r * 0.1, cy - r * 0.1], [cx + r * 0.95, cy + r * 0.1], [cx + r * 0.55, cy + r * 0.8]];
    s += hatchPoly(shade, 3.5, 0.6);
    return s;
  };

  // Tree with scribbled canopy
  const tree = (cx, cy, r) => {
    let s = '';
    s += hl(cx - 4, cy + r * 0.9, cx - 6, 402, 2.2);
    s += hl(cx + 4, cy + r * 0.9, cx + 6, 402, 2.2);
    s += hl(cx, cy + r * 0.2, cx - 8, cy + r * 0.9, 1.2, 0.8);
    let d = '';
    const n = 12;
    for (let i = 0; i <= n; i++) {
      const a = (i / n) * Math.PI * 2;
      const rr = r * (0.88 + rnd() * 0.22);
      d += (i === 0 ? 'M' : 'L') + (cx + Math.cos(a) * rr).toFixed(1) + ',' + (cy + Math.sin(a) * rr).toFixed(1) + ' ';
    }
    s += `<path d="${d}Z" fill="#fff" stroke="#111" stroke-width="1.5"/>`;
    const sh = [[cx + r * 0.1, cy - r * 0.6], [cx + r * 1.0, cy], [cx + r * 0.2, cy + r * 1.0]];
    s += hatchPoly(sh, 3, 0.6);
    for (let i = 0; i < 6; i++) {
      const a = rnd() * Math.PI * 2;
      const rr = r * rnd() * 0.7;
      s += hl(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr, cx + Math.cos(a) * rr + 6, cy + Math.sin(a) * rr - 3, 0.7, 0.6);
    }
    return s;
  };

  // ---------- Drawing ----------
  let g = '';

  // Ground line and lawn
  g += hl(20, 402, 492, 402, 2.2);
  g += hl(20, 404, 492, 404, 1);
  for (let i = 0; i < 90; i++) {
    const x = 22 + rnd() * 468;
    const y = 410 + rnd() * 70;
    g += hl(x, y, x - 3, y + 6, 0.7, 0.55);
  }

  // Trees (kept symmetric on both sides)
  g += tree(56, 300, 38);
  g += tree(456, 300, 38);

  // Ground shadow under house
  g += hl(118, 402, 394, 402, 3.2);

  // Walkway and steps
  g += hl(226, 402, 214, 500, 1.6);
  g += hl(286, 402, 298, 500, 1.6);
  g += hl(214, 500, 298, 500, 1.4);
  g += hl(218, 412, 294, 412, 1.2);
  g += hl(216, 424, 296, 424, 1.2);
  g += hatchPoly([[214, 402], [298, 402], [298, 500], [214, 500]], 8, 0.5);

  // Foundation band
  g += rectHL(124, 392, 264, 12, 1.5);

  // Main body
  g += `<rect x="136" y="232" width="240" height="160" fill="#fff"/>`;
  g += hl(136, 232, 136, 392, 2.2);
  g += hl(376, 232, 376, 392, 2.2);
  g += hl(136, 232, 376, 232, 1.6);

  // Right side shading (wall in shadow)
  g += hatchPoly([[346, 240], [376, 240], [376, 392], [346, 392]], 4, 0.7);

  // Floor line separating stories (broken at portico)
  g += hl(136, 316, 214, 316, 1.8);
  g += hl(298, 316, 376, 316, 1.8);
  g += hl(138, 318, 212, 318, 0.9, 0.7);
  g += hl(300, 318, 374, 318, 0.9, 0.7);

  // Corner quoins
  for (let y = 240; y < 392; y += 16) {
    g += hl(136, y, 146, y, 0.9, 0.8);
    g += hl(366, y, 376, y, 0.9, 0.8);
  }

  // Clapboard lines
  for (let y = 244; y < 392; y += 8) {
    if (Math.abs(y - 316) < 3) continue;
    g += hl(148, y + jit(0.8), 210, y + jit(0.8), 0.45, 0.45);
    g += hl(302, y + jit(0.8), 364, y + jit(0.8), 0.45, 0.45);
    g += hl(218, y + jit(0.8), 294, y + jit(0.8), 0.45, 0.35);
  }

  // Upper windows
  g += windowUnit(168, 262, 52, 46);
  g += windowUnit(292, 262, 52, 46);
  g += windowUnit(230, 262, 52, 46);

  // Lower windows
  g += windowUnit(168, 334, 52, 50);
  g += windowUnit(292, 334, 52, 50);

  // Central entrance: portico with pediment and columns
  g += hl(214, 326, 298, 326, 2.2);
  g += hl(212, 300, 256, 282, 2);
  g += hl(256, 282, 300, 300, 2);
  g += hl(212, 300, 300, 300, 1.8);
  g += hl(216, 308, 296, 308, 1);
  g += hatchPoly([[256, 284], [300, 300], [212, 300]], 4, 0.5);

  // Columns
  g += rectHL(216, 326, 10, 66, 1.5);
  g += rectHL(286, 326, 10, 66, 1.5);
  g += hl(214, 326, 228, 326, 2);
  g += hl(284, 326, 298, 326, 2);
  g += hl(212, 392, 230, 392, 1.8);
  g += hl(282, 392, 300, 392, 1.8);
  g += hl(221, 340, 221, 390, 0.6, 0.6);
  g += hl(291, 340, 291, 390, 0.6, 0.6);

  // Door with fanlight
  g += rectHL(234, 340, 44, 52, 2);
  g += `<rect x="236" y="342" width="40" height="48" fill="#fff"/>`;
  g += hl(256, 342, 256, 390, 1.2);
  for (let i = 0; i < 3; i++) {
    g += rectHL(240, 346 + i * 15, 14, 11, 0.9);
    g += rectHL(258, 346 + i * 15, 14, 11, 0.9);
  }
  g += hl(252, 368, 252, 376, 2.4);
  g += hl(260, 368, 260, 376, 2.4);
  // Fanlight above door
  g += `<path d="M236,338 A20,16 0 0 1 276,338" fill="#fff" stroke="#111" stroke-width="1.6"/>`;
  g += hl(256, 338, 256, 326, 0.9);
  g += hl(240, 336, 272, 336, 1.2);
  g += hl(244, 334, 268, 334, 0.9, 0.7);

  // Entrance landing and lamps
  g += hl(226, 392, 286, 392, 2);
  g += hl(244, 380, 244, 392, 1.6);
  g += hl(268, 380, 268, 392, 1.6);

  // Roof: gable with eaves and shingle courses
  const eaveL = 116, eaveR = 396, eaveY = 232, apexX = 256, apexY = 116;
  g += hl(eaveL, eaveY, apexX, apexY, 2.4);
  g += hl(apexX, apexY, eaveR, eaveY, 2.4);
  g += hl(eaveL, eaveY + 6, eaveR, eaveY + 6, 2.1);
  g += hl(eaveL + 8, eaveY + 1, apexX, apexY + 12, 1.2, 0.7);
  g += hl(apexX, apexY + 12, eaveR - 8, eaveY + 1, 1.2, 0.7);

  // Roof shading on right slope
  g += hatchPoly([[apexX + 1, apexY + 2], [eaveR, eaveY], [apexX + 1, eaveY]], 3.5, 0.6);

  // Shingle courses
  for (let y = 150; y < eaveY - 2; y += 11) {
    const dx = (eaveY - y) * ((eaveR - eaveL) / 2) / (eaveY - apexY);
    g += hl(apexX - dx + 4, y, apexX + dx - 4, y, 0.6, 0.55);
  }

  // Roof ridge
  g += hl(apexX - 2, apexY + 1, apexX + 2, apexY - 1, 1.6);

  // Gable vent (symmetrical)
  g += `<path d="M236,180 L276,180 L256,160 Z" fill="#fff" stroke="#111" stroke-width="1.5"/>`;
  g += hl(240, 176, 272, 176, 0.8, 0.7);
  g += hl(244, 172, 268, 172, 0.8, 0.7);

  // Symmetrical chimneys
  g += rectHL(152, 150, 16, 40, 1.6);
  g += rectHL(344, 150, 16, 40, 1.6);
  g += hl(150, 150, 170, 150, 1.8);
  g += hl(342, 150, 362, 150, 1.8);
  g += hatchPoly([[162, 150], [168, 150], [168, 190], [162, 190]], 3, 0.5);
  g += hatchPoly([[354, 150], [360, 150], [360, 190], [354, 190]], 3, 0.5);

  // Front walk and garden beds
  g += shrub(118, 384, 14);
  g += shrub(394, 384, 14);
  g += shrub(146, 390, 11);
  g += shrub(366, 390, 11);
  g += shrub(190, 404 + 8, 9);
  g += shrub(322, 404 + 8, 9);

  // Foundation-level hedge along the base
  g += hl(124, 404, 210, 404, 1, 0.6);
  g += hl(302, 404, 388, 404, 1, 0.6);

  // Flower dabs
  for (let i = 0; i < 16; i++) {
    const side = i % 2 ? 1 : -1;
    const x = 256 + side * (60 + rnd() * 120);
    const y = 418 + rnd() * 40;
    g += hl(x, y, x + 2, y + 2, 1.8, 0.8);
  }

  const svg = `
<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512">
  <defs>
    ${defs.join('\n')}
    <filter id="rough" x="0" y="0" width="100%" height="100%">
      <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="3" result="noise"/>
      <feDisplacementMap in="SourceGraphic" in2="noise" scale="2.2"/>
    </filter>
    <filter id="paper" x="0" y="0" width="100%" height="100%">
      <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="8" result="n"/>
      <feColorMatrix type="saturate" values="0"/>
      <feComponentTransfer><feFuncA type="linear" slope="0.05"/></feComponentTransfer>
      <feComposite in2="SourceGraphic" operator="in"/>
    </filter>
  </defs>
  <rect x="0" y="0" width="512" height="512" fill="#ffffff"/>
  <g filter="url(#rough)">${g}</g>
  <rect x="0" y="0" width="512" height="512" fill="#000" filter="url(#paper)" opacity="0.6"/>
</svg>`;

  stage.innerHTML = svg;
}