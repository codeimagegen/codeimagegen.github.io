async function render(stage) {
  const uid = 'r' + Math.random().toString(36).slice(2, 9);
  stage.innerHTML = '';
  stage.style.overflow = 'hidden';
  stage.style.position = stage.style.position || 'relative';

  // Deterministic pseudo-random for repeatable foliage
  let seed = 7;
  const rnd = () => {
    seed = (seed * 9301 + 49297) % 233280;
    return seed / 233280;
  };

  // Foliage cluster
  const tree = (x, y, r, c1, c2) => {
    let s = `<ellipse cx="${x}" cy="${y}" rx="${r * 0.35}" ry="${r * 1.6}" fill="#4a3320"/>`;
    s += `<ellipse cx="${x}" cy="${y - r * 0.9}" rx="${r}" ry="${r * 1.25}" fill="${c1}"/>`;
    for (let i = 0; i < 9; i++) {
      const dx = (rnd() - 0.5) * r * 1.8;
      const dy = (rnd() - 0.5) * r * 1.6 - r * 0.9;
      const rr = r * (0.3 + rnd() * 0.3);
      s += `<circle cx="${(x + dx).toFixed(1)}" cy="${(y + dy).toFixed(1)}" r="${rr.toFixed(1)}" fill="${rnd() > 0.5 ? c1 : c2}" opacity="0.9"/>`;
    }
    return s;
  };

  // Wooden boat (dark stained wood), origin at top-left of its bounding box
  const boat = (x, y, rot) => `
    <g transform="translate(${x},${y}) rotate(${rot} 84 17)">
      <ellipse cx="84" cy="38" rx="90" ry="4" fill="#000" opacity="0.18"/>
      <path d="M0,0 L150,0 Q170,12 150,22 Q120,34 90,34 L40,34 Q10,28 0,0 Z"
            fill="url(#${uid}wood)" stroke="#120a05" stroke-width="1.2"/>
      <path d="M2,1 L148,1" stroke="rgba(255,235,200,0.35)" stroke-width="1.2"/>
      <path d="M6,3 L146,3 Q118,11 90,12 L42,12 Q16,9 6,3 Z" fill="#1a0e07"/>
      <rect x="44" y="9" width="6" height="16" fill="#2b1a0d"/>
      <rect x="104" y="9" width="6" height="16" fill="#2b1a0d"/>
      <line x1="18" y1="7" x2="140" y2="5" stroke="#d8b57a" stroke-width="3" stroke-linecap="round"/>
      <line x1="26" y1="11" x2="132" y2="10" stroke="#c9a46a" stroke-width="3" stroke-linecap="round"/>
      <ellipse cx="18" cy="7" rx="4" ry="2.5" fill="#b08650"/>
      <ellipse cx="132" cy="10" rx="4" ry="2.5" fill="#b08650"/>
    </g>`;

  const boats = [
    boat(52, 306, -2),
    boat(190, 316, 1),
    boat(318, 302, -1)
  ].join('');

  // Shore trees and hills
  let hills = `<path d="M0,250 Q90,205 180,240 T360,228 T512,246 L512,342 L0,342 Z" fill="#3e7d5a"/>`;
  hills += `<path d="M0,268 Q120,236 240,262 T512,258 L512,342 L0,342 Z" fill="#2f6b49"/>`;

  let trees = '';
  const greens = ['#2e6b3a', '#3f8a46', '#56a04f', '#245c33'];
  const greens2 = ['#4f9c4a', '#6bb55a', '#2a6336', '#3a7d3f'];
  for (let i = 0; i < 16; i++) {
    const x = -10 + i * 36 + rnd() * 14;
    const y = 300 + rnd() * 14;
    trees += tree(x, y, 22 + rnd() * 8, greens[i % 4], greens2[(i + 1) % 4]);
  }
  for (let i = 0; i < 6; i++) {
    const x = 380 + i * 30 + rnd() * 10;
    trees += tree(x, 318 + rnd() * 8, 16 + rnd() * 6, greens2[i % 4], greens[(i + 2) % 4]);
  }

  // Grassy bank the boats rest on
  const bank = `
    <path d="M0,330 Q120,318 250,330 T512,324 L512,372 L0,372 Z" fill="#7aa35a"/>
    <path d="M0,338 Q140,330 260,340 T512,336 L512,350 L0,352 Z" fill="#5d8a46"/>
    <path d="M0,346 Q150,338 260,348 T512,344 L512,356 L0,360 Z" fill="#8a7450" opacity="0.7"/>`;

  const world = `${hills}${trees}${bank}${boats}`;

  const ripples = [
    [120, 390, 40], [260, 412, 56], [400, 380, 34], [60, 445, 50], [330, 470, 70], [440, 440, 30]
  ].map(([x, y, w]) =>
    `<ellipse cx="${x}" cy="${y}" rx="${w}" ry="3" fill="none" stroke="#e8fbff" stroke-width="1.2" opacity="0.35"/>`
  ).join('');

  const glints = Array.from({ length: 18 }, () => {
    const x = rnd() * 512, y = 362 + rnd() * 150, w = 3 + rnd() * 8;
    return `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="${w.toFixed(1)}" ry="1" fill="#ffffff" opacity="${(0.3 + rnd() * 0.4).toFixed(2)}"/>`;
  }).join('');

  stage.innerHTML = `
  <svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512" style="display:block">
    <defs>
      <linearGradient id="${uid}sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#2d8fd6"/>
        <stop offset="0.6" stop-color="#7fc8f0"/>
        <stop offset="1" stop-color="#d9f3ff"/>
      </linearGradient>
      <linearGradient id="${uid}water" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#3cc3dc"/>
        <stop offset="0.5" stop-color="#14a3c8"/>
        <stop offset="1" stop-color="#0a6f9a"/>
      </linearGradient>
      <linearGradient id="${uid}wood" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#4a2c16"/>
        <stop offset="0.5" stop-color="#2e1a0c"/>
        <stop offset="1" stop-color="#1c1008"/>
      </linearGradient>
      <clipPath id="${uid}lake"><rect x="0" y="342" width="512" height="170"/></clipPath>
      <filter id="${uid}soft"><feGaussianBlur stdDeviation="0.8"/></filter>
    </defs>

    <rect width="512" height="512" fill="url(#${uid}sky)"/>
    <circle cx="430" cy="90" r="70" fill="#fff6d0" opacity="0.25"/>
    <circle cx="430" cy="90" r="34" fill="#fffbe6" opacity="0.9"/>
    <ellipse cx="120" cy="70" rx="50" ry="10" fill="#ffffff" opacity="0.7" filter="url(#${uid}soft)"/>
    <ellipse cx="200" cy="55" rx="35" ry="7" fill="#ffffff" opacity="0.6" filter="url(#${uid}soft)"/>

    <g>${world}</g>

    <rect x="0" y="342" width="512" height="170" fill="url(#${uid}water)"/>

    <g clip-path="url(#${uid}lake)" opacity="0.55">
      <g transform="translate(0,684) scale(1,-1)" filter="url(#${uid}soft)">${world}</g>
    </g>
    <rect x="0" y="342" width="512" height="170" fill="#0b8fb8" opacity="0.12"/>

    ${ripples}
    ${glints}
  </svg>`;

  return stage;
}