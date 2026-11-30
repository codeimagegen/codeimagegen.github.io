async function render(stage) {
  stage.innerHTML = "";
  stage.style.width = "512px";
  stage.style.height = "512px";
  stage.style.position = "relative";
  stage.style.overflow = "hidden";

  const NS = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(NS, "svg");
  svg.setAttribute("width", "512");
  svg.setAttribute("height", "512");
  svg.setAttribute("viewBox", "0 0 512 512");
  stage.appendChild(svg);

  // Time instant: London 03:00 (UTC+0), Tokyo = 03:00 + 9h = 12:00 (UTC+9)
  const londonTime = { h: 3, m: 0 };
  const tokyoTime = { h: (londonTime.h + 9) % 12, m: londonTime.m }; // 12:00 on the face

  const defs = `
    <defs>
      <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#1d3b6e"/>
        <stop offset="55%" stop-color="#f08a5d"/>
        <stop offset="100%" stop-color="#f9d28b"/>
      </linearGradient>
      <linearGradient id="tower" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="#8a7f73"/>
        <stop offset="50%" stop-color="#c9bfb1"/>
        <stop offset="100%" stop-color="#8a7f73"/>
      </linearGradient>
      <radialGradient id="face" cx="0.4" cy="0.35" r="0.8">
        <stop offset="0%" stop-color="#ffffff"/>
        <stop offset="100%" stop-color="#e6e1d6"/>
      </radialGradient>
      <linearGradient id="ground" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#4f6b3a"/>
        <stop offset="100%" stop-color="#2d3f20"/>
      </linearGradient>
    </defs>`;

  function clockFace(cx, cy, r, hour, minute) {
    let s = `<circle cx="${cx}" cy="${cy}" r="${r + 6}" fill="#3b2f25"/>`;
    s += `<circle cx="${cx}" cy="${cy}" r="${r + 2}" fill="#d4af37"/>`;
    s += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="url(#face)"/>`;
    // Tick marks
    for (let i = 0; i < 60; i++) {
      const a = (i * 6 * Math.PI) / 180;
      const major = i % 5 === 0;
      const r1 = r - (major ? 9 : 4);
      const r2 = r - 1;
      const x1 = cx + r1 * Math.sin(a), y1 = cy - r1 * Math.cos(a);
      const x2 = cx + r2 * Math.sin(a), y2 = cy - r2 * Math.cos(a);
      s += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#222" stroke-width="${major ? 2.2 : 1}"/>`;
    }
    // Numerals 1-12
    for (let n = 1; n <= 12; n++) {
      const a = (n * 30 * Math.PI) / 180;
      const rn = r - 20;
      const x = cx + rn * Math.sin(a);
      const y = cy - rn * Math.cos(a);
      s += `<text x="${x}" y="${y}" text-anchor="middle" dominant-baseline="central" font-family="Georgia, serif" font-size="${r * 0.22}" font-weight="bold" fill="#1a1a1a">${n}</text>`;
    }
    // Hands
    const hAng = ((hour % 12) + minute / 60) * 30 * Math.PI / 180;
    const mAng = minute * 6 * Math.PI / 180;
    const hLen = r * 0.5, mLen = r * 0.78;
    const hx = cx + hLen * Math.sin(hAng), hy = cy - hLen * Math.cos(hAng);
    const mx = cx + mLen * Math.sin(mAng), my = cy - mLen * Math.cos(mAng);
    s += `<line x1="${cx}" y1="${cy}" x2="${hx}" y2="${hy}" stroke="#111" stroke-width="6" stroke-linecap="round"/>`;
    s += `<line x1="${cx}" y1="${cy}" x2="${mx}" y2="${my}" stroke="#111" stroke-width="4" stroke-linecap="round"/>`;
    s += `<circle cx="${cx}" cy="${cy}" r="4" fill="#b22222"/>`;
    return s;
  }

  function towerBody(x, label, cx, cy, r, hour, minute) {
    const w = 124;
    let s = "";
    // Main shaft
    s += `<rect x="${x - w / 2}" y="${cy + r + 20}" width="${w}" height="${470 - (cy + r + 20)}" fill="url(#tower)"/>`;
    // Clock stage
    s += `<rect x="${x - w / 2 - 8}" y="${cy - r - 30}" width="${w + 16}" height="${r * 2 + 60}" fill="url(#tower)" stroke="#5c5248" stroke-width="2"/>`;
    // Cornice
    s += `<rect x="${x - w / 2 - 14}" y="${cy - r - 40}" width="${w + 28}" height="12" fill="#6e6459"/>`;
    // Spire
    s += `<polygon points="${x - 40},${cy - r - 40} ${x},${cy - r - 120} ${x + 40},${cy - r - 40}" fill="#2f4a6b"/>`;
    s += `<line x1="${x}" y1="${cy - r - 120}" x2="${x}" y2="${cy - r - 145}" stroke="#d4af37" stroke-width="3"/>`;
    // Clock
    s += clockFace(x, cy, r, hour, minute);
    // Label plate
    s += `<rect x="${x - 58}" y="${cy + r + 40}" width="116" height="30" rx="4" fill="#1c1c1c" opacity="0.85"/>`;
    s += `<text x="${x}" y="${cy + r + 61}" text-anchor="middle" font-family="Helvetica, Arial, sans-serif" font-size="18" font-weight="bold" letter-spacing="3" fill="#f5f0e1">${label}</text>`;
    // Windows
    for (let i = 0; i < 2; i++) {
      s += `<rect x="${x - 10}" y="${cy + r + 90 + i * 60}" width="20" height="36" rx="10" fill="#2a2a33"/>`;
    }
    return s;
  }

  const body = `
    <rect x="0" y="0" width="512" height="512" fill="url(#sky)"/>
    <circle cx="430" cy="90" r="26" fill="#fff3c4" opacity="0.9"/>
    <rect x="0" y="470" width="512" height="42" fill="url(#ground)"/>
    ${towerBody(140, "LONDON", 140, 190, 48, londonTime.h, londonTime.m)}
    ${towerBody(372, "TOKYO", 372, 190, 48, tokyoTime.h, tokyoTime.m)}
    <rect x="0" y="0" width="512" height="0" fill="none"/>
    <text x="256" y="500" text-anchor="middle" font-family="Helvetica, Arial, sans-serif" font-size="13" fill="#f5f0e1" letter-spacing="2">LONDON +0  •  TOKYO +9</text>
  `;

  svg.innerHTML = defs + body;
}