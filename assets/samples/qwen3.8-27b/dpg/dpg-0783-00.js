async function render(stage) {
  stage.innerHTML = '';
  stage.style.width = '512px';
  stage.style.height = '512px';
  stage.style.position = 'relative';
  stage.style.overflow = 'hidden';
  stage.style.background = '#000';
  const NS = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(NS, 'svg');
  svg.setAttribute('width', '512');
  svg.setAttribute('height', '512');
  svg.setAttribute('viewBox', '0 0 512 512');
  stage.appendChild(svg);

  const defs = document.createElementNS(NS, 'defs');
  svg.appendChild(defs);

  const brickPattern = document.createElementNS(NS, 'pattern');
  brickPattern.setAttribute('id', 'brick');
  brickPattern.setAttribute('width', '58');
  brickPattern.setAttribute('height', '28');
  brickPattern.setAttribute('patternUnits', 'userSpaceOnUse');
  brickPattern.innerHTML = `
    <rect width="58" height="28" fill="#8a4a35"/>
    <rect x="1" y="1" width="27" height="12" fill="#9c5540" stroke="#5a2e22" stroke-width="0.8"/>
    <rect x="30" y="1" width="27" height="12" fill="#a86349" stroke="#5a2e22" stroke-width="0.8"/>
    <rect x="-13.5" y="15" width="27" height="12" fill="#94503b" stroke="#5a2e22" stroke-width="0.8"/>
    <rect x="15.5" y="15" width="27" height="12" fill="#aa6a52" stroke="#5a2e22" stroke-width="0.8"/>
    <rect x="44.5" y="15" width="27" height="12" fill="#8e4d38" stroke="#5a2e22" stroke-width="0.8"/>
  `;
  defs.appendChild(brickPattern);

  const brickPattern2 = document.createElementNS(NS, 'pattern');
  brickPattern2.setAttribute('id', 'brick2');
  brickPattern2.setAttribute('width', '64');
  brickPattern2.setAttribute('height', '32');
  brickPattern2.setAttribute('patternUnits', 'userSpaceOnUse');
  brickPattern2.setAttribute('patternTransform', 'translate(10,6)');
  brickPattern2.innerHTML = `
    <rect width="64" height="32" fill="#7d4030"/>
    <rect x="2" y="2" width="28" height="13" fill="#b06a50" stroke="#4f281c" stroke-width="0.9"/>
    <rect x="33" y="2" width="28" height="13" fill="#9e5842" stroke="#4f281c" stroke-width="0.9"/>
    <rect x="-11" y="17" width="28" height="13" fill="#b8785c" stroke="#4f281c" stroke-width="0.9"/>
    <rect x="21" y="17" width="28" height="13" fill="#a05a45" stroke="#4f281c" stroke-width="0.9"/>
    <rect x="53" y="17" width="28" height="13" fill="#c08068" stroke="#4f281c" stroke-width="0.9"/>
  `;
  defs.appendChild(brickPattern2);

  const faceGrad = document.createElementNS(NS, 'radialGradient');
  faceGrad.setAttribute('id', 'faceGrad');
  faceGrad.setAttribute('cx', '0.38');
  faceGrad.setAttribute('cy', '0.32');
  faceGrad.setAttribute('r', '0.75');
  faceGrad.innerHTML = `
    <stop offset="0%" stop-color="#8cc97a"/>
    <stop offset="55%" stop-color="#57a04d"/>
    <stop offset="100%" stop-color="#34702e"/>
  `;
  defs.appendChild(faceGrad);

  const glassGrad = document.createElementNS(NS, 'radialGradient');
  glassGrad.setAttribute('id', 'glass');
  glassGrad.setAttribute('cx', '0.35');
  glassGrad.setAttribute('cy', '0.28');
  glassGrad.setAttribute('r', '0.9');
  glassGrad.innerHTML = `
    <stop offset="0%" stop-color="#cfe4f5" stop-opacity="0.85"/>
    <stop offset="40%" stop-color="#7ea7c9" stop-opacity="0.9"/>
    <stop offset="100%" stop-color="#38556e" stop-opacity="0.95"/>
  `;
  defs.appendChild(glassGrad);

  const goldGrad = document.createElementNS(NS, 'linearGradient');
  goldGrad.setAttribute('id', 'gold');
  goldGrad.setAttribute('x1', '0');
  goldGrad.setAttribute('y1', '0');
  goldGrad.setAttribute('x2', '1');
  goldGrad.setAttribute('y2', '1');
  goldGrad.innerHTML = `
    <stop offset="0%" stop-color="#fff4c2"/>
    <stop offset="35%" stop-color="#f2cf66"/>
    <stop offset="65%" stop-color="#d9a52a"/>
    <stop offset="100%" stop-color="#9c6f14"/>
  `;
  defs.appendChild(goldGrad);

  const shade = document.createElementNS(NS, 'radialGradient');
  shade.setAttribute('id', 'shade');
  shade.setAttribute('cx', '0.5');
  shade.setAttribute('cy', '0.5');
  shade.setAttribute('r', '0.5');
  shade.innerHTML = `
    <stop offset="55%" stop-color="#000000" stop-opacity="0"/>
    <stop offset="100%" stop-color="#1a0e08" stop-opacity="0.55"/>
  `;
  defs.appendChild(shade);

  // wall
  const wall = document.createElementNS(NS, 'rect');
  wall.setAttribute('width', '512');
  wall.setAttribute('height', '512');
  wall.setAttribute('fill', 'url(#brick)');
  svg.appendChild(wall);
  const wall2 = document.createElementNS(NS, 'rect');
  wall2.setAttribute('width', '512');
  wall2.setAttribute('height', '512');
  wall2.setAttribute('fill', 'url(#brick2)');
  wall2.setAttribute('opacity', '0.35');
  svg.appendChild(wall2);

  const wallShade = document.createElementNS(NS, 'rect');
  wallShade.setAttribute('width', '512');
  wallShade.setAttribute('height', '512');
  wallShade.setAttribute('fill', 'url(#shade)');
  svg.appendChild(wallShade);

  // subtle brick highlights
  for (let i = 0; i < 40; i++) {
    const h = document.createElementNS(NS, 'rect');
    h.setAttribute('x', Math.random() * 500);
    h.setAttribute('y', Math.random() * 500);
    h.setAttribute('width', 10 + Math.random() * 12);
    h.setAttribute('height', 4);
    h.setAttribute('fill', '#ffffff');
    h.setAttribute('opacity', 0.03 + Math.random() * 0.05);
    svg.appendChild(h);
  }

  // arched window
  const win = document.createElementNS(NS, 'g');
  const ax = 402, aw = 86, aTopY = 260, aBottomY = 460;
  const winShadow = document.createElementNS(NS, 'path');
  winShadow.setAttribute('d', `M ${ax - aw / 2 + 5} ${aBottomY + 5} L ${ax - aw / 2 + 5} ${aTopY} A ${aw / 2} ${aw / 2} 0 0 1 ${ax + aw / 2 + 5} ${aTopY} L ${ax + aw / 2 + 5} ${aBottomY + 5} Z`);
  winShadow.setAttribute('fill', '#000');
  winShadow.setAttribute('opacity', '0.35');
  win.appendChild(winShadow);

  const arch = document.createElementNS(NS, 'path');
  arch.setAttribute('d', `M ${ax - aw / 2} ${aBottomY} L ${ax - aw / 2} ${aTopY} A ${aw / 2} ${aw / 2} 0 0 1 ${ax + aw / 2} ${aTopY} L ${ax + aw / 2} ${aBottomY} Z`);
  arch.setAttribute('fill', 'url(#glass)');
  arch.setAttribute('stroke', '#e6d3a3');
  arch.setAttribute('stroke-width', '5');
  win.appendChild(arch);

  // lattice
  const lattice = document.createElementNS(NS, 'g');
  lattice.setAttribute('stroke', '#e6d3a3');
  lattice.setAttribute('stroke-width', '1.6');
  lattice.setAttribute('opacity', '0.9');
  for (let i = 1; i < 5; i++) {
    const line = document.createElementNS(NS, 'line');
    const y = aTopY + (aBottomY - aTopY) * i / 5;
    line.setAttribute('x1', ax - aw / 2 + 3);
    line.setAttribute('x2', ax + aw / 2 - 3);
    line.setAttribute('y1', y);
    line.setAttribute('y2', y);
    lattice.appendChild(line);
  }
  for (let i = 1; i < 4; i++) {
    const line = document.createElementNS(NS, 'line');
    const x = ax - aw / 2 + (aw) * i / 4;
    line.setAttribute('x1', x);
    line.setAttribute('x2', x);
    line.setAttribute('y1', aTopY - aw / 2 + 8);
    line.setAttribute('y2', aBottomY - 3);
    lattice.appendChild(line);
  }
  win.appendChild(lattice);
  svg.appendChild(win);

  // window sill
  const sill = document.createElementNS(NS, 'rect');
  sill.setAttribute('x', ax - aw / 2 - 6);
  sill.setAttribute('y', aBottomY);
  sill.setAttribute('width', aw + 12);
  sill.setAttribute('height', 12);
  sill.setAttribute('fill', '#d8c39a');
  sill.setAttribute('stroke', '#7a5a30');
  svg.appendChild(sill);

  // clock
  const clock = document.createElementNS(NS, 'g');
  const cx = 160, cy = 250, r = 145;

  const castShadow = document.createElementNS(NS, 'circle');
  castShadow.setAttribute('cx', cx + 8);
  castShadow.setAttribute('cy', cy + 10);
  castShadow.setAttribute('r', r + 14);
  castShadow.setAttribute('fill', '#000');
  castShadow.setAttribute('opacity', '0.35');
  clock.appendChild(castShadow);

  const rim = document.createElementNS(NS, 'circle');
  rim.setAttribute('cx', cx);
  rim.setAttribute('cy', cy);
  rim.setAttribute('r', r + 14);
  rim.setAttribute('fill', 'url(#gold)');
  rim.setAttribute('stroke', '#6e4e0e');
  rim.setAttribute('stroke-width', '3');
  clock.appendChild(rim);

  const face = document.createElementNS(NS, 'circle');
  face.setAttribute('cx', cx);
  face.setAttribute('cy', cy);
  face.setAttribute('r', r);
  face.setAttribute('fill', 'url(#faceGrad)');
  face.setAttribute('stroke', '#2a5c26');
  face.setAttribute('stroke-width', '2');
  clock.appendChild(face);

  // inner ring
  const innerRing = document.createElementNS(NS, 'circle');
  innerRing.setAttribute('cx', cx);
  innerRing.setAttribute('cy', cy);
  innerRing.setAttribute('r', r - 8);
  innerRing.setAttribute('fill', 'none');
  innerRing.setAttribute('stroke', '#3a6a35');
  innerRing.setAttribute('stroke-width', '1.5');
  clock.appendChild(innerRing);

  // minute ticks
  for (let i = 0; i < 60; i++) {
    const angle = i * 6 * Math.PI / 180;
    const isMajor = i % 5 === 0;
    const rOut = r - 14;
    const rIn = isMajor ? r - 30 : r - 22;
    const x1 = cx + Math.sin(angle) * rIn;
    const y1 = cy - Math.cos(angle) * rIn;
    const x2 = cx + Math.sin(angle) * rOut;
    const y2 = cy - Math.cos(angle) * rOut;
    const tick = document.createElementNS(NS, 'line');
    tick.setAttribute('x1', x1);
    tick.setAttribute('y1', y1);
    tick.setAttribute('x2', x2);
    tick.setAttribute('y2', y2);
    tick.setAttribute('stroke', isMajor ? '#2f5d2a' : '#3f6a39');
    tick.setAttribute('stroke-width', isMajor ? 3 : 1.2);
    clock.appendChild(tick);
  }

  const roman = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII'];
  for (let i = 0; i < 12; i++) {
    const angle = i * 30 * Math.PI / 180;
    const tx = cx + Math.sin(angle) * (r - 48);
    const ty = cy - Math.cos(angle) * (r - 48);
    const text = document.createElementNS(NS, 'text');
    text.setAttribute('x', tx);
    text.setAttribute('y', ty);
    text.setAttribute('text-anchor', 'middle');
    text.setAttribute('dominant-baseline', 'central');
    text.setAttribute('font-family', "'Times New Roman', Georgia, serif");
    text.setAttribute('font-size', '30');
    text.setAttribute('font-weight', 'bold');
    text.setAttribute('fill', '#f4e2a0');
    text.setAttribute('stroke', '#a8801e');
    text.setAttribute('stroke-width', '0.6');
    text.setAttribute('letter-spacing', '0.5');
    text.textContent = roman[i];
    clock.appendChild(text);
  }

  // center hub
  const hub = document.createElementNS(NS, 'circle');
  hub.setAttribute('cx', cx);
  hub.setAttribute('cy', cy);
  hub.setAttribute('r', 9);
  hub.setAttribute('fill', 'url(#gold)');
  hub.setAttribute('stroke', '#6e4e0e');
  clock.appendChild(hub);

  // hands (10:08)
  const hourAngle = (-10 + 8 / 60) * 30 * Math.PI / 180;
  const minAngle = 8 * 6 * Math.PI / 180;

  const drawHand = (ang, len, w, color) => {
    const x2 = cx + Math.sin(ang) * len;
    const y2 = cy - Math.cos(ang) * len;
    const x1 = cx - Math.sin(ang) * 18;
    const y1 = cy + Math.cos(ang) * 18;
    const hand = document.createElementNS(NS, 'line');
    hand.setAttribute('x1', x1);
    hand.setAttribute('y1', y1);
    hand.setAttribute('x2', x2);
    hand.setAttribute('y2', y2);
    hand.setAttribute('stroke', color);
    hand.setAttribute('stroke-width', w);
    hand.setAttribute('stroke-linecap', 'round');
    clock.appendChild(hand);
  };
  drawHand(hourAngle, 62, 8, '#3a2a12');
  drawHand(minAngle, 95, 5, '#3a2a12');

  // glass highlight
  const highlight = document.createElementNS(NS, 'ellipse');
  highlight.setAttribute('cx', cx - 45);
  highlight.setAttribute('cy', cy - 55);
  highlight.setAttribute('rx', 55);
  highlight.setAttribute('ry', 35);
  highlight.setAttribute('fill', '#ffffff');
  highlight.setAttribute('opacity', '0.12');
  highlight.setAttribute('transform', `rotate(-25 ${cx - 45} ${cy - 55})`);
  clock.appendChild(highlight);

  svg.appendChild(clock);

  // ambient light overlay
  const ambient = document.createElementNS(NS, 'rect');
  ambient.setAttribute('width', '512');
  ambient.setAttribute('height', '512');
  ambient.setAttribute('fill', '#ffdfb0');
  ambient.setAttribute('opacity', '0.05');
  svg.appendChild(ambient);
}