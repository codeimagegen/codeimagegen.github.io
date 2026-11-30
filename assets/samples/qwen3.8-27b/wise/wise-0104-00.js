async function render(stage) {
  stage.style.position = 'relative';
  stage.style.overflow = 'hidden';
  stage.style.width = '512px';
  stage.style.height = '512px';
  stage.style.background = '#000';

  const W = 512, H = 512;

  const svgNS = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(svgNS, 'svg');
  svg.setAttribute('width', W);
  svg.setAttribute('height', H);
  svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
  stage.appendChild(svg);

  function el(name, attrs = {}, parent = svg) {
    const e = document.createElementNS(svgNS, name);
    for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v);
    parent.appendChild(e);
    return e;
  }

  // ---------- DEFS ----------
  const defs = el('defs', {});

  // sky
  const sky = el('radialGradient', { id: 'sky', cx: '0.5', cy: '0.35', r: '0.85' }, defs);
  [[0, '#6ea0c4'], [0.4, '#4a7ba0'], [0.75, '#2c5575'], [1, '#1a3549']]
    .forEach(([o, c]) => el('stop', { offset: o, 'stop-color': c }, sky));

  // star
  el('filter', { id: 'starBlur', x: '-50%', y: '-50%', width: '200%', height: '200%' }, defs);
  const starGlow = el('radialGradient', { id: 'starGlow', cx: '0.5', cy: '0.5', r: '0.5' }, defs);
  [[0, 'rgba(255,255,220,0.95)'], [0.3, 'rgba(255,240,180,0.5)'], [1, 'rgba(255,240,180,0)']]
    .forEach(([o, c]) => el('stop', { offset: o, 'stop-color': c }, starGlow));

  // torch flame
  const flame = el('radialGradient', { id: 'flame', cx: '0.5', cy: '0.7', r: '0.6' }, defs);
  [[0, '#fff6d5'], [0.3, '#ffd97a'], [0.6, '#ff9b3a'], [1, 'rgba(255,120,40,0)']]
    .forEach(([o, c]) => el('stop', { offset: o, 'stop-color': c }, flame));
  const flameGlow = el('radialGradient', { id: 'flameGlow', cx: '0.5', cy: '0.5', r: '0.5' }, defs);
  [[0, 'rgba(255,200,90,0.9)'], [0.5, 'rgba(255,150,50,0.3)'], [1, 'rgba(255,150,50,0)']]
    .forEach(([o, c]) => el('stop', { offset: o, 'stop-color': c }, flameGlow));

  // copper body gradient
  const copper = el('linearGradient', { id: 'copper', x1: '0', y1: '0', x2: '1', y2: '0' }, defs);
  [[0, '#3d5c58'], [0.2, '#6e8e85'], [0.45, '#9cb8a8'], [0.6, '#b6cfc0'], [0.75, '#8fa99b'], [1, '#4d6b63']]
    .forEach(([o, c]) => el('stop', { offset: o, 'stop-color': c }, copper));

  // copper highlight
  const copperHi = el('linearGradient', { id: 'copperHi', x1: '0', y1: '0', x2: '1', y2: '0' }, defs);
  [[0, '#5e7d74'], [0.5, '#c4d8cc'], [1, '#4d6b63']]
    .forEach(([o, c]) => el('stop', { offset: o, 'stop-color': c }, copperHi));

  // dark copper for arm/legs shadow side
  const copperDark = el('linearGradient', { id: 'copperDark', x1: '0', y1: '0', x2: '1', y2: '0' }, defs);
  [[0, '#3a564f'], [0.5, '#5e7d74'], [1, '#334c45']]
    .forEach(([o, c]) => el('stop', { offset: o, 'stop-color': c }, copperDark));

  // tablet
  const tablet = el('linearGradient', { id: 'tablet', x1: '0', y1: '0', x2: '1', y2: '0' }, defs);
  [[0, '#2f4a43'], [0.5, '#5e7d74'], [1, '#2f4a43']]
    .forEach(([o, c]) => el('stop', { offset: o, 'stop-color': c }, tablet));

  // star on crown
  const starShape = el('radialGradient', { id: 'starShape', cx: '0.4', cy: '0.3', r: '0.9' }, defs);
  [[0, '#d8e4dc'], [0.5, '#8fa99b'], [1, '#3d5c58']]
    .forEach(([o, c]) => el('stop', { offset: o, 'stop-color': c }, starShape));

  // water
  const water = el('linearGradient', { id: 'water', x1: '0', y1: '0', x2: '0', y2: '1' }, defs);
  [[0, '#2f5d72'], [0.4, '#1f4458'], [1, '#122b3a']]
    .forEach(([o, c]) => el('stop', { offset: o, 'stop-color': c }, water));

  // pedestal
  const ped = el('linearGradient', { id: 'ped', x1: '0', y1: '0', x2: '0', y2: '1' }, defs);
  [[0, '#4a4a48'], [0.3, '#6b6863'], [0.6, '#54514c'], [1, '#3a3834']]
    .forEach(([o, c]) => el('stop', { offset: o, 'stop-color': c }, ped));

  // vignette
  const vig = el('radialGradient', { id: 'vig', cx: '0.5', cy: '0.45', r: '0.75' }, defs);
  [[0, 'rgba(0,0,0,0)'], [0.6, 'rgba(0,0,0,0)'], [1, 'rgba(0,0,0,0.55)']]
    .forEach(([o, c]) => el('stop', { offset: o, 'stop-color': c }, vig));

  // cloud filter
  el('filter', { id: 'cloudBlur' }, defs).appendChild(
    el('feGaussianBlur', { stdDeviation: 18 })
  );
  el('filter', { id: 'softBlur', x: '-30%', y: '-30%', width: '160%', height: '160%' }, defs)
    .appendChild(el('feGaussianBlur', { stdDeviation: 2.5 }));

  // grain
  el('filter', { id: 'grain' }, defs)
    .appendChild(el('feTurbulence', { type: 'fractalNoise', baseFrequency: '0.9', numOctaves: '2', stitchTiles: 'stitch' }));

  // ---------- SKY ----------
  el('rect', { x: 0, y: 0, width: W, height: H, fill: 'url(#sky)' });

  // stars (subtle)
  for (let i = 0; i < 40; i++) {
    const x = Math.random() * W, y = Math.random() * H * 0.5;
    el('circle', { cx: x, cy: y, r: Math.random() * 0.8 + 0.3, fill: 'rgba(255,255,255,' + (0.2 + Math.random() * 0.5) + ')' });
  }

  // clouds
  const cloudGroup = el('g', { filter: 'url(#cloudBlur)', opacity: '0.5' });
  for (let i = 0; i < 8; i++) {
    const cx = Math.random() * W, cy = 60 + Math.random() * 140;
    el('ellipse', { cx: cx, cy: cy, rx: 80 + Math.random() * 80, ry: 14 + Math.random() * 14, fill: '#c9dde8' }, cloudGroup);
  }

  // big glow behind torch
  el('circle', { cx: 375, cy: 95, r: 130, fill: 'url(#flameGlow)' });

  // ---------- WATER ----------
  el('rect', { x: 0, y: H - 110, width: W, height: 110, fill: 'url(#water)' });
  // water ripples
  const rippleGroup = el('g', { opacity: '0.5' });
  for (let i = 0; i < 14; i++) {
    const y = H - 100 + Math.random() * 95;
    const w = 60 + Math.random() * 200;
    const x = Math.random() * W - 50;
    el('rect', { x, y, width: w, height: 1 + Math.random(), fill: 'rgba(180,210,225,' + (0.05 + Math.random() * 0.12) + ')', rx: 1 }, rippleGroup);
  }
  // torch reflection
  el('ellipse', { cx: 375, cy: H - 70, rx: 25, ry: 55, fill: 'rgba(255,170,70,0.25)', filter: 'url(#softBlur)' });
  // statue reflection hint
  el('ellipse', { cx: 250, cy: H - 60, rx: 70, ry: 50, fill: 'rgba(150,180,165,0.12)', filter: 'url(#softBlur)' });

  // ---------- STATUE GROUP ----------
  const statue = el('g', { id: 'statue' });

  // Pedestal (island)
  el('rect', { x: 150, y: H - 120, width: 200, height: 120, fill: 'url(#ped)' });
  el('rect', { x: 140, y: H - 128, width: 220, height: 14, fill: '#706b64' });
  el('rect', { x: 158, y: H - 112, width: 184, height: 6, fill: 'rgba(0,0,0,0.25)' });
  // pedestal texture
  for (let i = 0; i < 8; i++) {
    const y = H - 100 + i * 12;
    el('line', { x1: 150, y1: y, x2: 350, y2: y, stroke: 'rgba(0,0,0,0.15)', 'stroke-width': 1 });
  }

  // Base of statue (robe bottom)
  el('path', {
    d: 'M 175 ' + (H - 118) + ' Q 200 ' + (H - 135) + ' 250 ' + (H - 138) + ' Q 300 ' + (H - 135) + ' 337 ' + (H - 118) + ' Z',
    fill: 'url(#copper)'
  });

  // Robe / body (flowing gown)
  el('path', {
    d: 'M 205 ' + (H - 135) +
       ' C 195 ' + (H - 200) + ' 195 ' + (H - 280) + ' 210 ' + (H - 360) +
       ' C 215 ' + (H - 395) + ' 225 ' + (H - 420) + ' 250 ' + (H - 430) +
       ' C 275 ' + (H - 420) + ' 285 ' + (H - 395) + ' 290 ' + (H - 360) +
       ' C 305 ' + (H - 280) + ' 305 ' + (H - 200) + ' 295 ' + (H - 135) +
       ' Q 250 ' + (H - 150) + ' 205 ' + (H - 135) + ' Z',
    fill: 'url(#copper)'
  });

  // Robe shadow side (right)
  el('path', {
    d: 'M 270 ' + (H - 425) + ' C 285 ' + (H - 395) + ' 290 ' + (H - 360) + ' C 305 ' + (H - 280) + ' 305 ' + (H - 200) + ' 295 ' + (H - 135) + ' Q 275 ' + (H - 145) + ' 255 ' + (H - 148) + ' C 260 ' + (H - 220) + ' 262 ' + (H - 330) + ' 258 ' + (H - 420) + ' Z',
    fill: 'url(#copperDark)', opacity: '0.55'
  });

  // Robe highlight (left of center)
  el('path', {
    d: 'M 225 ' + (H - 420) + ' C 222 ' + (H - 380) + ' 220 ' + (H - 320) + ' 222 ' + (H - 250) + ' C 222 ' + (H - 200) + ' 224 ' + (H - 160) + ' 232 ' + (H - 140) + ' Q 245 ' + (H - 145) + ' 250 ' + (H - 148) + ' C 245 ' + (H - 250) + ' 243 ' + (H - 360) + ' 245 ' + (H - 415) + ' Z',
    fill: 'url(#copperHi)', opacity: '0.4'
  });

  // Robe folds (vertical lines)
  const foldX = [215, 232, 250, 268, 285];
  foldX.forEach((fx, i) => {
    const isShadow = i >= 3;
    el('path', {
      d: 'M ' + fx + ' ' + (H - 140) + ' C ' + (fx + (isShadow ? 4 : -3)) + ' ' + (H - 230) + ' ' + (fx + (isShadow ? 5 : -4)) + ' ' + (H - 320) + ' ' + (fx + (isShadow ? 3 : -2)) + ' ' + (H - 410) + '',
      stroke: isShadow ? 'rgba(40,60,55,0.35)' : 'rgba(210,230,220,0.2)',
      'stroke-width': 1.5, fill: 'none'
    });
  });

  // Left arm holding tablet
  el('path', {
    d: 'M 218 ' + (H - 415) +
       ' C 205 ' + (H - 410) + ' 195 ' + (H - 400) + ' 188 ' + (H - 385) +
       ' C 182 ' + (H - 368) + ' 182 ' + (H - 345) + ' 185 ' + (H - 325) +
       ' L 200 ' + (H - 322) +
       ' C 198 ' + (H - 345) + ' 200 ' + (H - 365) + ' 208 ' + (H - 380) +
       ' C 213 ' + (H - 392) + ' 218 ' + (H - 400) + ' 228 ' + (H - 405) +
       ' Z',
    fill: 'url(#copperDark)'
  });

  // Tablet (held in left hand)
  const tx = 180, ty = H - 415;
  el('path', {
    d: 'M ' + tx + ' ' + ty +
       ' L ' + (tx + 40) + ' ' + (ty - 8) +
       ' L ' + (tx + 42) + ' ' + (ty + 55) +
       ' L ' + (tx + 2) + ' ' + (ty + 62) + ' Z',
    fill: 'url(#tablet)', stroke: '#2f4a43', 'stroke-width': 1
  });
  // tablet lines (date)
  for (let i = 0; i < 4; i++) {
    el('line', { x1: tx + 7, y1: ty + 8 + i * 12, x2: tx + 33, y2: ty + 4 + i * 12, stroke: 'rgba(200,220,210,0.4)', 'stroke-width': 1 });
  }

  // Hand gripping tablet
  el('ellipse', { cx: tx + 22, cy: ty + 30, rx: 9, ry: 12, fill: 'url(#copper)' });

  // Right arm raised holding torch
  // upper arm
  el('path', {
    d: 'M 282 ' + (H - 415) +
       ' C 300 ' + (H - 420) + ' 318 ' + (H - 430) + ' 330 ' + (H - 445) +
       ' C 340 ' + (H - 458) + ' 348 ' + (H - 470) + ' 355 ' + (H - 480) +
       ' L 368 ' + (H - 472) +
       ' C 362 ' + (H - 460) + ' 355 ' + (H - 448) + ' 346 ' + (H - 435) +
       ' C 335 ' + (H - 420) + ' 320 ' + (H - 412) + ' 305 ' + (H - 408) +
       ' Z',
    fill: 'url(#copperHi)'
  });

  // Forearm / hand near torch
  el('path', {
    d: 'M 350 ' + (H - 485) + ' C 358 ' + (H - 495) + ' 365 ' + (H - 505) + ' 372 ' + (H - 515) +
       ' L 385 ' + (H - 508) + ' C 378 ' + (H - 498) + ' 372 ' + (H - 488) + ' 365 ' + (H - 478) + ' Z',
    fill: 'url(#copperHi)'
  });
  // hand
  el('ellipse', { cx: 378, cy: H - 510, rx: 10, ry: 14, fill: 'url(#copperHi)' });

  // Torch basket (cup)
  el('path', {
    d: 'M 362 ' + (H - 505) + ' L 395 ' + (H - 505) + ' L 390 ' + (H - 535) + ' L 367 ' + (H - 535) + ' Z',
    fill: 'url(#copper)'
  });
  el('rect', { x: 360, y: H - 508, width: 38, height: 6, fill: '#9cb8a8', rx: 2 });
  // torch handle
  el('rect', { x: 373, y: H - 505, width: 8, height: 30, fill: 'url(#copper)', rx: 2 });

  // Torch flame
  const flameCx = 378, flameCy = H - 545;
  el('circle', { cx: flameCx, cy: flameCy, r: 40, fill: 'url(#flameGlow)' });
  el('path', {
    d: 'M ' + flameCx + ' ' + (flameCy - 25) +
       ' C ' + (flameCx - 15) + ' ' + (flameCy - 10) + ' ' + (flameCx - 14) + ' ' + (flameCy + 5) + ' ' + flameCx + ' ' + (flameCy + 12) +
       ' C ' + (flameCx + 14) + ' ' + (flameCy + 5) + ' ' + (flameCx + 15) + ' ' + (flameCy - 10) + ' ' + flameCx + ' ' + (flameCy - 25) + ' Z',
    fill: 'url(#flame)'
  });
  el('ellipse', { cx: flameCx, cy: flameCy + 2, rx: 6, ry: 12, fill: 'rgba(255,250,220,0.9)' });

  // Head / face
  const headCx = 250, headCy = H - 470;
  // neck
  el('rect', { x: headCx - 10, y: headCy + 18, width: 20, height: 20, fill: 'url(#copper)' });
  // face
  el('ellipse', { cx: headCx, cy: headCy, rx: 22, ry: 28, fill: 'url(#copper)' });
  // face shadow right
  el('path', { d: 'M ' + headCx + ' ' + (headCy - 28) + ' C ' + (headCx + 18) + ' ' + (headCy - 20) + ' ' + (headCx + 20) + ' ' + (headCy + 5) + ' ' + (headCx + 12) + ' ' + (headCy + 24) + ' C ' + (headCx + 4) + ' ' + (headCy + 26) + ' ' + headCx + ' ' + (headCy + 24) + ' ' + headCx + ' ' + (headCy + 20) + ' Z', fill: 'url(#copperDark)', opacity: '0.5' });
  // simple facial features (subtle)
  el('ellipse', { cx: headCx - 8, cy: headCy - 4, rx: 2.5, ry: 4, fill: 'rgba(40,60,55,0.4)' });
  el('ellipse', { cx: headCx + 6, cy: headCy - 4, rx: 2.5, ry: 4, fill: 'rgba(40,60,55,0.4)' });
  el('path', { d: 'M ' + (headCx - 7) + ' ' + (headCy + 8) + ' Q ' + headCx + ' ' + (headCy + 11) + ' ' + (headCx + 5) + ' ' + (headCy + 8) + '', stroke: 'rgba(40,60,55,0.35)', 'stroke-width': 1.5, fill: 'none' });

  // Crown / diadem with rays (crown of rays)
  el('path', {
    d: 'M ' + (headCx - 26) + ' ' + (headCy - 15) +
       ' C ' + (headCx - 22) + ' ' + (headCy - 30) + ' ' + (headCx + 22) + ' ' + (headCy - 30) + ' ' + (headCx + 26) + ' ' + (headCy - 15) +
       ' L ' + (headCx + 22) + ' ' + (headCy - 12) +
       ' C ' + (headCx + 18) + ' ' + (headCy - 24) + ' ' + (headCx - 18) + ' ' + (headCy - 24) + ' ' + (headCx - 22) + ' ' + (headCy - 12) + ' Z',
    fill: 'url(#copperHi)'
  });
  // rays
  const rayCount = 7;
  for (let i = 0; i < rayCount; i++) {
    const angle = (-110 + i * (220 / (rayCount - 1))) * Math.PI / 180;
    const x1 = headCx + Math.cos(angle) * 24;
    const y1 = headCy - 22 + Math.sin(angle) * 10;
    const x2 = headCx + Math.cos(angle) * 48;
    const y2 = headCy - 22 + Math.sin(angle) * 30 - 20;
    el('path', {
      d: 'M ' + x1 + ' ' + y1 + ' L ' + x2 + ' ' + y2 + ' L ' + (x2 - 3) + ' ' + (y2 + 4) + ' Z',
      fill: 'url(#copper)', opacity: '0.9'
    });
  }

  // Hair (simple back hair)
  el('path', {
    d: 'M ' + (headCx - 22) + ' ' + (headCy - 10) +
       ' C ' + (headCx - 28) + ' ' + (headCy + 5) + ' ' + (headCx - 25) + ' ' + (headCy + 20) + ' ' + (headCx - 15) + ' ' + (headCy + 25) +
       ' C ' + (headCx - 20) + ' ' + (headCy + 10) + ' ' + (headCx - 22) + ' ' + (headCy - 2) + ' ' + (headCx - 20) + ' ' + (headCy - 14) + ' Z',
    fill: 'url(#copperDark)', opacity: '0.6'
  });
  el('path', {
    d: 'M ' + (headCx + 22) + ' ' + (headCy - 10) +
       ' C ' + (headCx + 28) + ' ' + (headCy + 5) + ' ' + (headCx + 25) + ' ' + (headCy + 20) + ' ' + (headCx + 15) + ' ' + (headCy + 25) +
       ' C ' + (headCx + 20) + ' ' + (headCy + 10) + ' ' + (headCx + 22) + ' ' + (headCy - 2) + ' ' + (headCx + 20) + ' ' + (headCy - 14) + ' Z',
    fill: 'url(#copperDark)', opacity: '0.6'
  });

  // ---------- OVERLAYS ----------
  // subtle overall glow / haze
  el('rect', { x: 0, y: 0, width: W, height: H, fill: 'url(#sky)', opacity: '0.06' });

  // vignette
  el('rect', { x: 0, y: 0, width: W, height: H, fill: 'url(#vig)' });

  // grain
  el('rect', { x: 0, y: 0, width: W, height: H, filter: 'url(#grain)', opacity: '0.04', style: 'mix-blend-mode: overlay' });

  // color grade overlay (warm/teal)
  el('rect', { x: 0, y: 0, width: W, height: H, fill: '#1a3549', opacity: '0.05', style: 'mix-blend-mode: multiply' });

  // Add a gentle CSS animation for flame flicker
  const style = document.createElement('style');
  style.textContent = `
    #statue { transform-origin: 256px 256px; }
    @keyframes flicker { 0%,100%{opacity:1} 50%{opacity:0.85} }
    @keyframes sway { 0%,100%{transform:scale(1)} 50%{transform:scale(1.03,1.05)} }
    .flame-anim { animation: flicker 0.18s infinite alternate; transform-origin: 378px 167px; }
  `;
  stage.appendChild(style);

  // Wrap flame parts to animate - find the flame path & glow (re-apply class via query)
  const flamePaths = svg.querySelectorAll('path');
  // We'll just add a class to the group containing flame by selecting the flame ellipse+path (last added before head). Simpler: add animation to a group.
  // Rebuild: put flame in a group with class. We'll create a new group and move flame elements.
  // For simplicity, animate the glow circle that's the big torch glow:
  const glowCircles = svg.querySelectorAll('circle[fill="url(#flameGlow)"]');
  glowCircles.forEach(c => { c.style.animation = 'flicker 0.2s infinite alternate'; c.style.transformOrigin = '378px 167px'; });
}