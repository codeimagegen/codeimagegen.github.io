async function render(stage) {
  // US convention: skip 13; floors 1,2,14–26 = 15 buttons
  const floors = [];
  floors.push(1, 2);
  for (let f = 14; f <= 26; f++) floors.push(f);

  const NS = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(NS, 'svg');
  svg.setAttribute('width', 512);
  svg.setAttribute('height', 512);
  svg.setAttribute('viewBox', '0 0 512 512');
  stage.appendChild(svg);

  const defs = document.createElementNS(NS, 'defs');
  defs.innerHTML = `
    <linearGradient id="panelGrad" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#4a4f55"/><stop offset="0.5" stop-color="#33373c"/><stop offset="1" stop-color="#22252a"/>
    </linearGradient>
    <linearGradient id="plateGrad" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#6f7479"/><stop offset="0.15" stop-color="#9aa0a6"/>
      <stop offset="0.5" stop-color="#c7ccd1"/><stop offset="0.85" stop-color="#9aa0a6"/>
      <stop offset="1" stop-color="#6f7479"/>
    </linearGradient>
    <radialGradient id="btnFace" cx="0.35" cy="0.3" r="0.9">
      <stop offset="0" stop-color="#3b3f44"/><stop offset="0.6" stop-color="#1d2023"/>
      <stop offset="1" stop-color="#0d0f11"/>
    </radialGradient>
    <radialGradient id="rim" cx="0.4" cy="0.35" r="0.8">
      <stop offset="0" stop-color="#e8ebee"/><stop offset="0.7" stop-color="#aeb4b9"/>
      <stop offset="1" stop-color="#767c81"/>
    </radialGradient>
    <radialGradient id="halo" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0" stop-color="rgba(255,180,60,0.45)"/><stop offset="1" stop-color="rgba(255,180,60,0)"/>
    </radialGradient>
    <filter id="soft"><feGaussianBlur stdDeviation="1.5"/></filter>
    <filter id="dropShadow" x="-50%" y="-50%" width="200%" height="200%">
      <feDropShadow dx="2" dy="3" stdDeviation="3" flood-color="rgba(0,0,0,0.5)"/>
    </filter>
  `;
  svg.appendChild(defs);

  // Background wall
  const bg = document.createElementNS(NS, 'rect');
  bg.setAttribute('width', 512); bg.setAttribute('height', 512);
  bg.setAttribute('fill', '#5a5148');
  svg.appendChild(bg);
  // Wall texture
  for (let i = 0; i < 1400; i++) {
    const r = document.createElementNS(NS, 'rect');
    r.setAttribute('x', Math.random() * 512);
    r.setAttribute('y', Math.random() * 512);
    r.setAttribute('width', Math.random() * 2 + 0.5);
    r.setAttribute('height', Math.random() * 2 + 0.5);
    r.setAttribute('fill', Math.random() > 0.5 ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.06)');
    svg.appendChild(r);
  }

  // Panel housing
  const housing = document.createElementNS(NS, 'rect');
  housing.setAttribute('x', 96); housing.setAttribute('y', 30);
  housing.setAttribute('width', 320); housing.setAttribute('height', 452);
  housing.setAttribute('rx', 22);
  housing.setAttribute('fill', 'url(#panelGrad)');
  housing.setAttribute('filter', 'url(#dropShadow)');
  svg.appendChild(housing);

  // Brushed metal plate
  const plate = document.createElementNS(NS, 'rect');
  plate.setAttribute('x', 116); plate.setAttribute('y', 50);
  plate.setAttribute('width', 280); plate.setAttribute('height', 412);
  plate.setAttribute('rx', 16);
  plate.setAttribute('fill', 'url(#plateGrad)');
  svg.appendChild(plate);
  // brushed lines
  const brush = document.createElementNS(NS, 'g');
  brush.setAttribute('clip-path', 'none');
  for (let y = 52; y < 460; y += 2) {
    const ln = document.createElementNS(NS, 'line');
    ln.setAttribute('x1', 118); ln.setAttribute('x2', 394);
    ln.setAttribute('y1', y); ln.setAttribute('y2', y);
    ln.setAttribute('stroke', `rgba(255,255,255,${(Math.random() * 0.05).toFixed(3)})`);
    ln.setAttribute('stroke-width', 1);
    svg.appendChild(ln);
  }

  // Caption
  const cap = document.createElementNS(NS, 'text');
  cap.setAttribute('x', 256); cap.setAttribute('y', 84);
  cap.setAttribute('text-anchor', 'middle');
  cap.setAttribute('font-family', 'Georgia, serif');
  cap.setAttribute('font-size', 24);
  cap.setAttribute('font-weight', 'bold');
  cap.setAttribute('fill', '#2b2e31');
  cap.setAttribute('letter-spacing', 2);
  cap.textContent = 'UNITED STATES';
  svg.appendChild(cap);

  // Buttons: 4 columns, lowest at bottom (reversed order)
  const cols = 4;
  const rows = Math.ceil(floors.length / cols); // 4 rows
  const bw = 56, gapX = 12, gapY = 14;
  const totalW = cols * bw + (cols - 1) * gapX;
  const startX = 256 - totalW / 2 + bw / 2;
  const startY = 96 + 14 + (rows - 1) * (bw + gapY) + bw / 2 + 40;
  const stepY = bw + gapY;

  const ordered = [...floors].reverse(); // highest first
  ordered.forEach((f, i) => {
    const col = i % cols;
    const row = Math.floor(i / cols);
    const cx = startX + col * (bw + gapX);
    const cy = startY - row * stepY;
    const r = bw / 2;

    const g = document.createElementNS(NS, 'g');

    // glow halo
    const halo = document.createElementNS(NS, 'circle');
    halo.setAttribute('cx', cx); halo.setAttribute('cy', cy);
    halo.setAttribute('r', r + 6);
    halo.setAttribute('fill', 'url(#halo)');
    g.appendChild(halo);

    // outer rim
    const rim = document.createElementNS(NS, 'circle');
    rim.setAttribute('cx', cx); rim.setAttribute('cy', cy);
    rim.setAttribute('r', r);
    rim.setAttribute('fill', 'url(#rim)');
    g.appendChild(rim);

    // inner face
    const face = document.createElementNS(NS, 'circle');
    face.setAttribute('cx', cx); face.setAttribute('cy', cy + 1.5);
    face.setAttribute('r', r - 4);
    face.setAttribute('fill', 'url(#btnFace)');
    g.appendChild(face);

    // highlight
    const hl = document.createElementNS(NS, 'ellipse');
    hl.setAttribute('cx', cx - r * 0.25); hl.setAttribute('cy', cy - r * 0.35);
    hl.setAttribute('rx', r * 0.45); hl.setAttribute('ry', r * 0.28);
    hl.setAttribute('fill', 'rgba(255,255,255,0.14)');
    hl.setAttribute('filter', 'url(#soft)');
    g.appendChild(hl);

    // number
    const txt = document.createElementNS(NS, 'text');
    txt.setAttribute('x', cx); txt.setAttribute('y', cy + 8);
    txt.setAttribute('text-anchor', 'middle');
    txt.setAttribute('font-family', "'Helvetica Neue', Arial, sans-serif");
    txt.setAttribute('font-size', f >= 10 ? 22 : 24);
    txt.setAttribute('font-weight', 'bold');
    txt.setAttribute('fill', '#f0f2f4');
    txt.textContent = f;
    g.appendChild(txt);

    svg.appendChild(g);
  });

  // subtle vignette
  const vg = document.createElementNS(NS, 'rect');
  vg.setAttribute('width', 512); vg.setAttribute('height', 512);
  vg.setAttribute('fill', 'url(#vig)');
  defs.innerHTML += `<radialGradient id="vig" cx="0.5" cy="0.45" r="0.75">
    <stop offset="0.6" stop-color="rgba(0,0,0,0)"/><stop offset="1" stop-color="rgba(0,0,0,0.35)"/>
  </radialGradient>`;
  svg.appendChild(vg);
}