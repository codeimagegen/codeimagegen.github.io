async function render(stage) {
  stage.innerHTML = '';
  stage.style.position = 'relative';
  stage.style.overflow = 'hidden';

  const NS = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(NS, 'svg');
  svg.setAttribute('width', '512');
  svg.setAttribute('height', '512');
  svg.setAttribute('viewBox', '0 0 512 512');
  stage.appendChild(svg);

  const el = (name, attrs = {}, parent = svg) => {
    const e = document.createElementNS(NS, name);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    parent.appendChild(e);
    return e;
  };

  // Seeded random for repeatable layout
  let seed = 7;
  const rnd = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  // ---------- Defs ----------
  const defs = el('defs');

  const bgGrad = el('linearGradient', { id: 'bgG', x1: '0', y1: '0', x2: '0.3', y2: '1' }, defs);
  el('stop', { offset: '0%', 'stop-color': '#7fa35a' }, bgGrad);
  el('stop', { offset: '55%', 'stop-color': '#3f6b34' }, bgGrad);
  el('stop', { offset: '100%', 'stop-color': '#1f3d1c' }, bgGrad);

  const petalGrad = el('radialGradient', { id: 'petalG', cx: '50%', cy: '40%', r: '65%' }, defs);
  el('stop', { offset: '0%', 'stop-color': '#fff27a' }, petalGrad);
  el('stop', { offset: '45%', 'stop-color': '#fcd21c' }, petalGrad);
  el('stop', { offset: '100%', 'stop-color': '#d99a00' }, petalGrad);

  const centerGrad = el('radialGradient', { id: 'centerG' }, defs);
  el('stop', { offset: '0%', 'stop-color': '#5a3a0a' }, centerGrad);
  el('stop', { offset: '100%', 'stop-color': '#2a1a04' }, centerGrad);

  const wingGrad = el('linearGradient', { id: 'wingG', x1: '0', y1: '0', x2: '1', y2: '1' }, defs);
  el('stop', { offset: '0%', 'stop-color': '#1a1a1a' }, wingGrad);
  el('stop', { offset: '60%', 'stop-color': '#0b0b0d' }, wingGrad);
  el('stop', { offset: '100%', 'stop-color': '#222428' }, wingGrad);

  const blueGrad = el('radialGradient', { id: 'blueG' }, defs);
  el('stop', { offset: '0%', 'stop-color': '#9fd8ff' }, blueGrad);
  el('stop', { offset: '60%', 'stop-color': '#2f74d0' }, blueGrad);
  el('stop', { offset: '100%', 'stop-color': '#143a7a' }, blueGrad);

  const leafGrad = el('linearGradient', { id: 'leafG', x1: '0', y1: '0', x2: '1', y2: '0' }, defs);
  el('stop', { offset: '0%', 'stop-color': '#2d5e25' }, leafGrad);
  el('stop', { offset: '50%', 'stop-color': '#5f9a3e' }, leafGrad);
  el('stop', { offset: '100%', 'stop-color': '#2d5e25' }, leafGrad);

  const blurBg = el('filter', { id: 'blurBg', x: '-50%', y: '-50%', width: '200%', height: '200%' }, defs);
  el('feGaussianBlur', { stdDeviation: '9' }, blurBg);

  const blurSoft = el('filter', { id: 'blurSoft', x: '-20%', y: '-20%', width: '140%', height: '140%' }, defs);
  el('feGaussianBlur', { stdDeviation: '1.1' }, blurSoft);

  const blurSpot = el('filter', { id: 'blurSpot', x: '-50%', y: '-50%', width: '200%', height: '200%' }, defs);
  el('feGaussianBlur', { stdDeviation: '0.6' }, blurSpot);

  const shadow = el('filter', { id: 'shadow', x: '-30%', y: '-30%', width: '160%', height: '160%' }, defs);
  el('feDropShadow', { dx: '3', dy: '5', stdDeviation: '4', 'flood-color': '#000', 'flood-opacity': '0.45' }, shadow);

  // ---------- Background ----------
  el('rect', { x: 0, y: 0, width: 512, height: 512, fill: 'url(#bgG)' });

  const bokeh = el('g', { filter: 'url(#blurBg)' });
  const bokehColors = ['#4f8a3a', '#6aa04a', '#2c5a2a', '#8fbf5c', '#3d7032', '#a8c86a'];
  for (let i = 0; i < 26; i++) {
    el('circle', {
      cx: rnd() * 512,
      cy: rnd() * 512,
      r: 20 + rnd() * 55,
      fill: bokehColors[Math.floor(rnd() * bokehColors.length)],
      opacity: 0.45 + rnd() * 0.35
    }, bokeh);
  }

  // Blurred background blooms
  const bgBlooms = el('g', { filter: 'url(#blurBg)' });
  const bloomCols = ['#ffd83a', '#fff3a0', '#ffc21a', '#f7e27a', '#ff9f5a'];
  const bloomPos = [[70, 90], [430, 120], [120, 420], [440, 400], [380, 60], [40, 250]];
  bloomPos.forEach(([x, y], idx) => {
    const c = bloomCols[idx % bloomCols.length];
    for (let p = 0; p < 6; p++) {
      el('ellipse', {
        cx: 0, cy: -14,
        rx: 9, ry: 16,
        fill: c,
        transform: `translate(${x},${y}) rotate(${p * 60})`
      }, bgBlooms);
    }
    el('circle', { cx: x, cy: y, r: 7, fill: '#8a5a10' }, bgBlooms);
  });

  // Soft out-of-focus leaves
  const bgLeaves = el('g', { filter: 'url(#blurBg)', opacity: 0.7 });
  for (let i = 0; i < 10; i++) {
    const x = rnd() * 512, y = rnd() * 512;
    el('ellipse', {
      cx: 0, cy: 0, rx: 40 + rnd() * 25, ry: 12 + rnd() * 8,
      fill: '#4d8a3a',
      transform: `translate(${x},${y}) rotate(${rnd() * 180})`
    }, bgLeaves);
  }

  // ---------- Stem and leaves ----------
  const stemG = el('g', { filter: 'url(#blurSoft)' });
  el('path', {
    d: 'M300 340 C 298 390, 320 440, 300 512',
    stroke: '#2f6a2a', 'stroke-width': 9, fill: 'none', 'stroke-linecap': 'round'
  }, stemG);
  el('path', {
    d: 'M304 420 C 260 400, 230 410, 210 430 C 240 440, 270 438, 304 420 Z',
    fill: 'url(#leafG)'
  }, stemG);
  el('path', {
    d: 'M310 450 C 350 430, 380 440, 400 470 C 370 475, 340 468, 310 450 Z',
    fill: 'url(#leafG)'
  }, stemG);

  // ---------- Flower ----------
  const flower = el('g', { filter: 'url(#shadow)' });
  const petalCount = 8;
  for (let i = 0; i < petalCount; i++) {
    const a = (i * 360) / petalCount;
    el('path', {
      d: 'M0 0 C -48 -20, -52 -95, 0 -118 C 52 -95, 48 -20, 0 0 Z',
      fill: 'url(#petalG)',
      stroke: '#d59a10',
      'stroke-width': 1,
      transform: `translate(300,300) rotate(${a}) `
    }, flower);
    // Veins
    el('path', {
      d: 'M0 -4 Q 2 -50, 0 -100',
      stroke: '#e8a810', 'stroke-width': 1.2, fill: 'none', opacity: 0.6,
      transform: `translate(300,300) rotate(${a})`
    }, flower);
  }
  el('circle', { cx: 300, cy: 300, r: 26, fill: 'url(#centerG)' }, flower);
  for (let i = 0; i < 26; i++) {
    const r = Math.sqrt(rnd()) * 22;
    const t = rnd() * Math.PI * 2;
    el('circle', {
      cx: 300 + Math.cos(t) * r, cy: 300 + Math.sin(t) * r,
      r: 1.6, fill: '#e8b040', opacity: 0.7
    }, flower);
  }

  // ---------- Butterfly ----------
  // Define one half-wing set (right side), mirrored for left side
  const halfWings = el('g', { id: 'halfWings' }, defs);

  // Forewing
  el('path', {
    d: 'M6 -6 C 50 -78, 112 -96, 134 -66 C 146 -46, 128 -14, 96 8 C 70 22, 40 18, 8 10 Z',
    fill: 'url(#wingG)'
  }, halfWings);
  // Hindwing with tails
  el('path', {
    d: 'M8 12 C 60 2, 128 16, 124 66 C 120 96, 96 110, 78 102 L 70 128 L 58 104 C 42 100, 26 96, 16 80 C 4 60, 2 30, 8 12 Z',
    fill: 'url(#wingG)'
  }, halfWings);

  // Wing veins
  const veins = el('g', { stroke: '#3a3a3a', 'stroke-width': 0.8, fill: 'none', opacity: 0.7 }, halfWings);
  el('path', { d: 'M8 0 Q 60 -40 118 -62' }, veins);
  el('path', { d: 'M8 2 Q 70 -10 110 -24' }, veins);
  el('path', { d: 'M8 4 Q 60 20 100 14' }, veins);
  el('path', { d: 'M10 14 Q 60 30 110 40' }, veins);
  el('path', { d: 'M12 18 Q 60 46 100 78' }, veins);

  // White forewing spots (band near margin)
  const whiteG = el('g', { filter: 'url(#blurSpot)' }, halfWings);
  [[96, -60, 6], [112, -36, 5.5], [118, -12, 5], [100, 2, 4.5], [72, 10, 4], [50, 8, 3.5],
   [40, -40, 3], [70, -55, 3.5], [84, -34, 2.5]].forEach(([x, y, r]) => {
    el('ellipse', { cx: x, cy: y, rx: r, ry: r * 1.2, fill: '#f8f8f2' }, whiteG);
  });

  // Hindwing blue crescents and white dots along margin
  const blueG = el('g', { filter: 'url(#blurSpot)' }, halfWings);
  [[116, 40], [112, 60], [104, 80], [90, 96], [74, 46], [96, 34]].forEach(([x, y], i) => {
    el('ellipse', {
      cx: x, cy: y, rx: 6, ry: 9 - (i % 2),
      fill: 'url(#blueG)',
      transform: `rotate(${i * 18 - 20} ${x} ${y})`
    }, blueG);
  });
  [[60, 40], [44, 56], [36, 36], [54, 22]].forEach(([x, y]) => {
    el('circle', { cx: x, cy: y, r: 2.6, fill: '#f4f4ee' }, blueG);
  });

  // Subtle wing-edge highlight
  el('path', {
    d: 'M126 -62 C 140 -46, 128 -18, 100 4',
    stroke: '#ffffff', 'stroke-width': 0.8, fill: 'none', opacity: 0.12
  }, halfWings);

  // Butterfly group
  const bf = el('g', {
    filter: 'url(#shadow)',
    transform: 'translate(232,246) rotate(-10) scale(0.92)'
  });
  const wingsWrap = el('g', { filter: 'url(#blurSoft)' }, bf);
  el('use', { href: '#halfWings' }, wingsWrap);
  el('use', { href: '#halfWings', transform: 'scale(-1,1)' }, wingsWrap);

  // Body
  el('ellipse', { cx: 0, cy: 6, rx: 6.5, ry: 36, fill: '#0c0c0e' }, bf);
  el('ellipse', { cx: -2, cy: -4, rx: 2.2, ry: 18, fill: '#3a3a40', opacity: 0.7 }, bf);
  for (let i = 0; i < 9; i++) {
    el('circle', { cx: 0, cy: -20 + i * 6, r: 1.1, fill: '#f2f2ee' }, bf);
  }
  // Head
  el('circle', { cx: 0, cy: -38, r: 7, fill: '#0c0c0e' }, bf);
  el('circle', { cx: -2.5, cy: -40, r: 1.2, fill: '#d8d8d8' }, bf);
  el('circle', { cx: 2.5, cy: -40, r: 1.2, fill: '#d8d8d8' }, bf);

  // Antennae
  el('path', { d: 'M-2 -43 C -12 -60, -22 -70, -30 -66', stroke: '#101010', 'stroke-width': 1.6, fill: 'none' }, bf);
  el('path', { d: 'M2 -43 C 12 -60, 22 -70, 30 -66', stroke: '#101010', 'stroke-width': 1.6, fill: 'none' }, bf);
  el('circle', { cx: -30, cy: -66, r: 2.6, fill: '#1a1a1a' }, bf);
  el('circle', { cx: 30, cy: -66, r: 2.6, fill: '#1a1a1a' }, bf);

  // Legs gripping petal
  el('path', { d: 'M-3 -10 L -14 -4 L -18 4', stroke: '#111', 'stroke-width': 1.4, fill: 'none' }, bf);
  el('path', { d: 'M3 -10 L 14 -4 L 18 4', stroke: '#111', 'stroke-width': 1.4, fill: 'none' }, bf);

  // ---------- Foreground soft blur overlay for depth ----------
  const fg = el('g', { filter: 'url(#blurBg)', opacity: 0.35 });
  for (let i = 0; i < 4; i++) {
    el('circle', {
      cx: rnd() < 0.5 ? rnd() * 60 : 452 + rnd() * 60,
      cy: rnd() * 512,
      r: 30 + rnd() * 30,
      fill: '#3f7a32'
    }, fg);
  }

  return svg;
}