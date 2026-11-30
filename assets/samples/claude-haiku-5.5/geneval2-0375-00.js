async function render(stage) {
  stage.innerHTML = "";
  stage.style.position = "relative";
  stage.style.overflow = "hidden";

  const zShape = `
    <ellipse cx="100" cy="68" rx="62" ry="30"/>
    <path d="M138 60 L160 28 L184 14 L200 22 L186 52 L168 74 Z"/>
    <ellipse cx="194" cy="30" rx="20" ry="13" transform="rotate(25 194 30)"/>
    <ellipse cx="208" cy="42" rx="9" ry="8"/>
    <path d="M184 16 L186 2 L194 14 Z"/>
    <rect x="52" y="84" width="11" height="48" rx="3"/>
    <rect x="70" y="84" width="11" height="48" rx="3"/>
    <rect x="118" y="84" width="11" height="48" rx="3"/>
    <rect x="134" y="84" width="11" height="48" rx="3"/>
    <path d="M40 60 Q22 66 24 92 L28 92 Q28 72 42 68 Z"/>`;

  let zStripes = "";
  for (let x = -20; x <= 240; x += 13) {
    zStripes += `<path d="M${x} -10 Q${x + 10} 60 ${x - 6} 150"/>`;
  }
  zStripes += `<path d="M150 4 Q160 30 150 50"/><path d="M170 2 Q176 20 168 40"/>`;

  const dShape = `
    <ellipse cx="75" cy="58" rx="44" ry="24"/>
    <ellipse cx="118" cy="30" rx="18" ry="17"/>
    <ellipse cx="138" cy="38" rx="13" ry="9"/>
    <ellipse cx="110" cy="34" rx="8" ry="14" transform="rotate(15 110 34)"/>
    <rect x="46" y="66" width="10" height="44" rx="4"/>
    <rect x="58" y="66" width="10" height="44" rx="4"/>
    <rect x="92" y="66" width="10" height="44" rx="4"/>
    <rect x="104" y="66" width="10" height="44" rx="4"/>
    <path d="M30 50 Q12 36 18 18 L24 20 Q20 36 36 56 Z"/>`;

  const zebraFill = "url(#zfill)";
  const dogFill = "url(#dfill)";

  const defs = `
    <defs>
      <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#7fc8f5"/>
        <stop offset="1" stop-color="#e8f6ff"/>
      </linearGradient>
      <linearGradient id="grass" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#8fc75a"/>
        <stop offset="1" stop-color="#4b8a2b"/>
      </linearGradient>
      <linearGradient id="zfill" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#ffec6e"/>
        <stop offset="1" stop-color="#f0c419"/>
      </linearGradient>
      <linearGradient id="dfill" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#ffdf5c"/>
        <stop offset="1" stop-color="#c98f10"/>
      </linearGradient>
      <clipPath id="zclip">${zShape}</clipPath>
      <clipPath id="dclip">${dShape}</clipPath>
    </defs>`;

  const zebras = [
    { x: 20,  fy: 300, s: 0.55, f: 0 },
    { x: 150, fy: 275, s: 0.42, f: 1 },
    { x: 260, fy: 310, s: 0.50, f: 0 },
    { x: 370, fy: 280, s: 0.40, f: 1 },
    { x: 80,  fy: 400, s: 0.75, f: 0 }
  ];
  const dogs = [
    { x: 330, fy: 420, s: 0.80, f: 1 },
    { x: 150, fy: 470, s: 0.85, f: 0 }
  ];

  const items = [];

  for (const z of zebras) {
    const h = 132 * z.s;
    const w = 220 * z.s;
    const tx = z.f ? z.x + w : z.x;
    const sx = z.f ? -z.s : z.s;
    const ty = z.fy - h;
    items.push({
      fy: z.fy,
      svg: `
        <ellipse cx="${z.x + w / 2}" cy="${z.fy}" rx="${70 * z.s}" ry="${8 * z.s}" fill="rgba(0,0,0,0.25)"/>
        <g transform="translate(${tx},${ty}) scale(${sx},${z.s})">
          <g fill="${zebraFill}">${zShape}</g>
          <g clip-path="url(#zclip)" fill="none" stroke="#6e4f07" stroke-width="5" stroke-linecap="round">${zStripes}</g>
          <circle cx="198" cy="26" r="2.5" fill="#222"/>
        </g>`
    });
  }

  for (const d of dogs) {
    const h = 110 * d.s;
    const w = 150 * d.s;
    const tx = d.f ? d.x + w : d.x;
    const sx = d.f ? -d.s : d.s;
    const ty = d.fy - h;
    items.push({
      fy: d.fy,
      svg: `
        <ellipse cx="${d.x + w / 2}" cy="${d.fy}" rx="${65 * d.s}" ry="${8 * d.s}" fill="rgba(0,0,0,0.25)"/>
        <g transform="translate(${tx},${ty}) scale(${sx},${d.s})">
          <g fill="${dogFill}">${dShape}</g>
          <ellipse cx="75" cy="72" rx="30" ry="6" fill="#a86f0a" opacity="0.35" clip-path="url(#dclip)"/>
          <circle cx="122" cy="26" r="2.5" fill="#2a1a05"/>
          <circle cx="150" cy="36" r="4" fill="#1a1a1a"/>
        </g>`
    });
  }

  items.sort((a, b) => a.fy - b.fy);

  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512">
      ${defs}
      <rect width="512" height="512" fill="url(#sky)"/>
      <circle cx="430" cy="70" r="36" fill="#fff6b0" opacity="0.9"/>
      <rect x="0" y="260" width="512" height="252" fill="url(#grass)"/>
      ${items.map(i => i.svg).join("")}
    </svg>`;

  stage.innerHTML = svg;
}