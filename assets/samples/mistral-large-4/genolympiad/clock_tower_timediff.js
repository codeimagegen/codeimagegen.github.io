async function render(stage) {
  stage.style.width = '512px';
  stage.style.height = '512px';

  const f = n => Math.round(n * 10) / 10;
  const polar = (cx, cy, r, deg) => {
    const a = deg * Math.PI / 180;
    return [cx + r * Math.sin(a), cy - r * Math.cos(a)];
  };

  function hand(cx, cy, deg, len, w, color) {
    const [x, y] = polar(cx, cy, len, deg);
    const [tx, ty] = polar(cx, cy, len * 0.16, deg + 180);
    return `<line x1="${f(tx)}" y1="${f(ty)}" x2="${f(x)}" y2="${f(y)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"/>`;
  }

  function clockFace(cx, cy, r, hourDeg, minDeg) {
    const fs = f(r * 0.28);
    let s = '';
    s += `<circle cx="${cx}" cy="${cy}" r="${f(r)}" fill="url(#faceGrad)" stroke="#20233c" stroke-width="${f(r * 0.13)}"/>`;
    s += `<circle cx="${cx}" cy="${cy}" r="${f(r * 0.86)}" fill="none" stroke="#c8b384" stroke-width="1"/>`;
    s += `<ellipse cx="${f(cx - r * 0.22)}" cy="${f(cy - r * 0.32)}" rx="${f(r * 0.5)}" ry="${f(r * 0.3)}" fill="#ffffff" opacity="0.14" transform="rotate(-24 ${f(cx - r * 0.22)} ${f(cy - r * 0.32)})"/>`;
    for (let i = 0; i < 60; i++) {
      const major = i % 5 === 0;
      const [x1, y1] = polar(cx, cy, r * 0.82, i * 6);
      const [x2, y2] = polar(cx, cy, r * (major ? 0.67 : 0.74), i * 6);
      s += `<line x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}" stroke="#20233c" stroke-width="${major ? 2 : 1}"/>`;
    }
    for (let i = 1; i <= 12; i++) {
      const [x, y] = polar(cx, cy, r * 0.57, i * 30);
      s += `<text x="${f(x)}" y="${f(y)}" text-anchor="middle" dominant-baseline="central" font-family="Georgia, 'Times New Roman', serif" font-weight="bold" font-size="${fs}" fill="#20233c">${i}</text>`;
    }
    s += `<g opacity="0.22" transform="translate(1.4 1.8)">${hand(cx, cy, hourDeg, r * 0.48, r * 0.17, '#000000')}${hand(cx, cy, minDeg, r * 0.76, r * 0.11, '#000000')}</g>`;
    s += hand(cx, cy, hourDeg, r * 0.48, r * 0.17, '#20233c');
    s += hand(cx, cy, minDeg, r * 0.76, r * 0.11, '#20233c');
    s += `<circle cx="${cx}" cy="${cy}" r="${f(r * 0.1)}" fill="#b3271e" stroke="#7a1a12" stroke-width="1"/>`;
    return s;
  }

  const defs = `
  <defs>
    <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#27356b"/>
      <stop offset="0.45" stop-color="#7c5a8f"/>
      <stop offset="0.75" stop-color="#e88a68"/>
      <stop offset="1" stop-color="#ffc97a"/>
    </linearGradient>
    <radialGradient id="sunGlow" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0" stop-color="#ffe9a8" stop-opacity="0.9"/>
      <stop offset="1" stop-color="#ffe9a8" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="faceGrad" cx="0.5" cy="0.42" r="0.65">
      <stop offset="0" stop-color="#fffdf4"/>
      <stop offset="1" stop-color="#f0e2c0"/>
    </radialGradient>
    <linearGradient id="londonGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#3d4270"/>
      <stop offset="1" stop-color="#23264a"/>
    </linearGradient>
    <linearGradient id="tokyoGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#ef5a44"/>
      <stop offset="1" stop-color="#c22f22"/>
    </linearGradient>
    <clipPath id="tokyoClip">
      <polygon points="312,470 412,470 378,252 346,252"/>
      <rect x="326" y="190" width="72" height="72" rx="6"/>
      <polygon points="346,190 378,190 368,138 356,138"/>
      <rect x="350" y="124" width="24" height="14" rx="3"/>
      <rect x="360" y="96" width="4" height="30"/>
      <circle cx="362" cy="92" r="4"/>
    </clipPath>
  </defs>`;

  let sky = `<rect width="512" height="512" fill="url(#skyGrad)"/>`;
  sky += `<circle cx="256" cy="112" r="60" fill="url(#sunGlow)"/>`;
  sky += `<circle cx="256" cy="112" r="36" fill="#ffd97a"/>`;
  const cloud = (x, y, s, op) => `<g transform="translate(${x} ${y}) scale(${s})" fill="#fff6e8" opacity="${op}"><ellipse rx="30" ry="11"/><ellipse cx="24" cy="-6" rx="24" ry="10"/><ellipse cx="-24" cy="-4" rx="20" ry="9"/><ellipse cx="6" cy="-11" rx="18" ry="9"/></g>`;
  sky += cloud(78, 94, 1, 0.92) + cloud(436, 158, 0.8, 0.85) + cloud(316, 58, 0.65, 0.8) + cloud(150, 152, 0.55, 0.7);
  const bird = (x, y, s) => `<path d="M0 0 Q ${5 * s} ${-6 * s} ${10 * s} 0 Q ${15 * s} ${-6 * s} ${20 * s} 0" transform="translate(${x} ${y})" fill="none" stroke="#2a2a40" stroke-width="1.6" stroke-linecap="round"/>`;
  sky += bird(206, 66, 1) + bird(232, 80, 0.8) + bird(330, 92, 0.9) + bird(356, 62, 0.7);
  sky += `<rect x="0" y="468" width="512" height="44" fill="#1e2749"/>`;
  sky += `<line x1="0" y1="468" x2="512" y2="468" stroke="#f7ead1" stroke-width="1" opacity="0.35"/>`;

  const shadows = `<ellipse cx="150" cy="471" rx="68" ry="7" fill="rgba(0,0,0,0.28)"/><ellipse cx="362" cy="471" rx="80" ry="7" fill="rgba(0,0,0,0.28)"/>`;

  let london = '';
  london += `<rect x="106" y="272" width="88" height="198" fill="url(#londonGrad)"/>`;
  london += `<rect x="176" y="272" width="18" height="198" fill="rgba(0,0,0,0.18)"/>`;
  for (let y = 292; y < 466; y += 22) london += `<line x1="106" y1="${y}" x2="194" y2="${y}" stroke="rgba(255,255,255,0.07)" stroke-width="1"/>`;
  london += `<rect x="98" y="176" width="104" height="100" rx="6" fill="#31355e" stroke="#d4af6a" stroke-width="2.5"/>`;
  london += `<rect x="139" y="292" width="22" height="34" rx="11" fill="#ffd98b" stroke="#1c1f38" stroke-width="2"/>`;
  london += `<rect x="106" y="342" width="88" height="30" fill="#e9c46a"/>`;
  london += `<text x="150" y="358" text-anchor="middle" dominant-baseline="central" font-family="'Arial Black', Arial, sans-serif" font-size="15" font-weight="900" letter-spacing="2" fill="#262a4d">LONDON</text>`;
  london += `<text x="150" y="392" text-anchor="middle" font-family="Arial, sans-serif" font-size="8" letter-spacing="2" fill="#cfd3ee">UTC+0</text>`;
  london += `<polygon points="98,176 202,176 150,116" fill="#31355e" stroke="#d4af6a" stroke-width="2.5"/>`;
  london += `<rect x="147" y="94" width="6" height="24" fill="#d4af6a"/>`;
  london += `<circle cx="150" cy="90" r="4.5" fill="#d4af6a"/>`;
  london += clockFace(150, 226, 36, 90, 0);

  const tokyoShapes = `
    <polygon points="312,470 412,470 378,252 346,252"/>
    <rect x="326" y="190" width="72" height="72" rx="6"/>
    <polygon points="346,190 378,190 368,138 356,138"/>
    <rect x="350" y="124" width="24" height="14" rx="3"/>
    <rect x="360" y="96" width="4" height="30"/>
    <circle cx="362" cy="92" r="4"/>`;

  let lattice = '';
  for (let x = 250; x <= 470; x += 14) {
    lattice += `<line x1="${x}" y1="482" x2="${x + 192}" y2="290" stroke="rgba(255,236,226,0.5)" stroke-width="2.4"/>`;
    lattice += `<line x1="${x}" y1="290" x2="${x + 192}" y2="482" stroke="rgba(255,236,226,0.5)" stroke-width="2.4"/>`;
  }
  for (let y = 128; y <= 470; y += 18) {
    lattice += `<line x1="298" y1="${y}" x2="426" y2="${y}" stroke="rgba(255,236,226,0.38)" stroke-width="2"/>`;
  }

  let tokyo = `<g fill="url(#tokyoGrad)" stroke="#8f1f16" stroke-width="1.5">${tokyoShapes}</g>`;
  tokyo += `<g clip-path="url(#tokyoClip)">${lattice}</g>`;
  tokyo += `<rect x="326" y="190" width="72" height="72" rx="6" fill="#d63a2c" stroke="#8f1f16" stroke-width="1.5"/>`;
  tokyo += `<line x1="326" y1="199" x2="398" y2="199" stroke="#8f1f16" stroke-width="1"/>`;
  tokyo += clockFace(362, 226, 30, 0, 0);
  tokyo += `<polygon points="330.4,352 393.6,352 397.7,378 326.4,378" fill="#f7ead1" stroke="#8f1f16" stroke-width="1"/>`;
  tokyo += `<text x="362" y="366" text-anchor="middle" dominant-baseline="central" font-family="'Arial Black', Arial, sans-serif" font-size="13" font-weight="900" letter-spacing="1.5" fill="#b3271e">TOKYO</text>`;
  tokyo += `<text x="362" y="398" text-anchor="middle" font-family="Arial, sans-serif" font-size="8" letter-spacing="2" fill="#ffe0da">UTC+9</text>`;

  const frame = `<rect x="10" y="10" width="492" height="492" rx="16" fill="none" stroke="#f7ead1" stroke-width="5" opacity="0.95"/>
  <rect x="20" y="20" width="472" height="472" rx="10" fill="none" stroke="#f7ead1" stroke-width="1.5" opacity="0.5"/>
  <text x="256" y="47" text-anchor="middle" font-family="Arial, sans-serif" font-size="15" font-weight="700" letter-spacing="7" fill="#f7ead1">WORLD CLOCKS</text>`;

  stage.innerHTML = `<svg viewBox="0 0 512 512" width="512" height="512" xmlns="http://www.w3.org/2000/svg" style="display:block" role="img" aria-label="Travel poster of London and Tokyo clock towers showing the same instant 9 hours apart">
    ${defs}${sky}${shadows}<g>${london}</g><g>${tokyo}</g>${frame}
  </svg>`;
}