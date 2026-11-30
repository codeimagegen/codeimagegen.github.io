async function render(stage) {
  stage.style.cssText = "width:512px;height:512px;position:relative;overflow:hidden;";

  const ZEBRA_W = 230, ZEBRA_H = 155;
  const DOG_W = 150, DOG_H = 125;

  function zebra(id) {
    return `
    <defs>
      <clipPath id="zc${id}">
        <ellipse cx="100" cy="80" rx="72" ry="33"/>
        <polygon points="148,72 182,22 200,32 162,88"/>
        <ellipse cx="196" cy="28" rx="22" ry="14"/>
      </clipPath>
      <linearGradient id="zb${id}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#f5d94a"/>
        <stop offset="1" stop-color="#d9ae1f"/>
      </linearGradient>
    </defs>
    <g>
      <!-- tail -->
      <path d="M32,68 C18,78 14,100 20,118" fill="none" stroke="#c99b16" stroke-width="5" stroke-linecap="round"/>
      <path d="M20,118 l-6,12 M20,118 l2,14 M20,118 l8,10" stroke="#1a1a1a" stroke-width="3" stroke-linecap="round"/>
      <!-- legs -->
      <g>
        ${[52, 78, 128, 152].map(x => `
          <rect x="${x}" y="98" width="10" height="50" rx="4" fill="url(#zb${id})"/>
          <line x1="${x+1}" y1="112" x2="${x+9}" y2="112" stroke="#1a1a1a" stroke-width="3"/>
          <line x1="${x+1}" y1="128" x2="${x+9}" y2="128" stroke="#1a1a1a" stroke-width="3"/>
          <rect x="${x-1}" y="144" width="13" height="9" rx="2" fill="#2a2a2a"/>
        `).join('')}
      </g>
      <!-- neck -->
      <polygon points="146,72 182,20 202,32 162,90" fill="url(#zb${id})"/>
      <!-- body -->
      <ellipse cx="100" cy="80" rx="72" ry="33" fill="url(#zb${id})"/>
      <!-- head -->
      <ellipse cx="198" cy="28" rx="23" ry="14" fill="url(#zb${id})"/>
      <ellipse cx="216" cy="31" rx="9" ry="7" fill="#e8c86e"/>
      <path d="M186,18 l-6,-12 l10,6 z" fill="#f0cf55"/>
      <path d="M186,18 l-6,-12 l10,6 z" fill="none" stroke="#1a1a1a" stroke-width="2"/>
      <circle cx="196" cy="25" r="2.6" fill="#111"/>
      <!-- mane -->
      <path d="M150,66 L188,16" stroke="#1a1a1a" stroke-width="9" stroke-linecap="round"/>
      <!-- stripes -->
      <g clip-path="url(#zc${id})" stroke="#1a1a1a" fill="none" stroke-linecap="round">
        ${[48,66,84,102,120,138,156].map(x =>
          `<path d="M${x},44 C${x-5},70 ${x-5},95 ${x},116" stroke-width="8"/>`).join('')}
        <path d="M160,70 L182,60 M166,80 L190,72 M172,52 L188,44" stroke-width="6"/>
        <path d="M192,20 L206,22 M190,32 L206,34" stroke-width="4"/>
        <path d="M100,116 C100,130 100,140 100,150 M138,116 C138,130 138,140 138,150" stroke-width="6"/>
      </g>
      <!-- belly shade -->
      <ellipse cx="100" cy="104" rx="60" ry="8" fill="#8a6b0a" opacity="0.18"/>
    </g>`;
  }

  function dog(id) {
    return `
    <defs>
      <linearGradient id="db${id}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#f2c94c"/>
        <stop offset="1" stop-color="#c99215"/>
      </linearGradient>
    </defs>
    <g>
      <!-- tail -->
      <path d="M30,60 C14,48 12,30 24,20" fill="none" stroke="#f2c94c" stroke-width="8" stroke-linecap="round"/>
      <path d="M24,20 l-2,-8" stroke="#a5720e" stroke-width="8" stroke-linecap="round"/>
      <!-- back legs -->
      <rect x="34" y="82" width="10" height="42" rx="4" fill="url(#db${id})"/>
      <rect x="44" y="86" width="10" height="38" rx="4" fill="#b8860f"/>
      <!-- front legs -->
      <rect x="90" y="86" width="10" height="38" rx="4" fill="#b8860f"/>
      <rect x="100" y="82" width="10" height="42" rx="4" fill="url(#db${id})"/>
      ${[36,46,92,102].map(x=>`<rect x="${x-1}" y="118" width="13" height="7" rx="2" fill="#3a2a10"/>`).join('')}
      <!-- body -->
      <ellipse cx="70" cy="70" rx="46" ry="23" fill="url(#db${id})"/>
      <!-- neck + head -->
      <polygon points="100,62 116,38 130,44 112,70" fill="url(#db${id})"/>
      <ellipse cx="122" cy="40" rx="20" ry="14" fill="url(#db${id})"/>
      <ellipse cx="138" cy="44" rx="9" ry="6.5" fill="#e0a92e"/>
      <circle cx="145" cy="43" r="2" fill="#2a1a05"/>
      <!-- floppy ear -->
      <path d="M116,28 C108,20 100,24 102,36 C104,46 112,46 116,40 Z" fill="#a5720e"/>
      <circle cx="122" cy="36" r="2.4" fill="#2a1a05"/>
      <path d="M142,49 l4,5" stroke="#d4453a" stroke-width="3" stroke-linecap="round"/>
      <!-- shade -->
      <ellipse cx="70" cy="86" rx="38" ry="6" fill="#7a5608" opacity="0.2"/>
    </g>`;
  }

  function shadow(cx, ry, op) {
    return `<ellipse cx="${cx}" cy="0" rx="${ry}" ry="${ry*0.18}" fill="rgba(40,30,10,${op})"/>`;
  }

  const animals = [];
  // [x, feetY, scale, flip, type]
  const layout = [
    [ 55, 372, 0.52, false, 'z'],
    [190, 366, 0.48, true , 'z'],
    [310, 374, 0.55, false, 'z'],
    [ 95, 428, 0.72, true , 'z'],
    [255, 446, 0.85, false, 'z'],
    [420, 468, 0.55, true , 'd'],
    [165, 486, 0.62, false, 'd'],
  ];
  layout.forEach(([x, feet, s, flip, t], i) => {
    const localFeet = t === 'z' ? 153 : 125;
    const w = t === 'z' ? ZEBRA_W : DOG_W;
    const ty = feet - localFeet * s;
    const tr = flip
      ? `translate(${x + w*s},${ty}) scale(${-s},${s}) translate(${-w},0)`
      : `translate(${x},${ty}) scale(${s})`;
    const cx = flip ? x + w*s*0.35 : x + w*s*0.55;
    animals.push(`<g transform="translate(${cx},${feet})">${shadow(0, w*s*0.42, 0.25)}</g>`);
    animals.push(`<g transform="${tr}">${t === 'z' ? zebra(i) : dog(i)}</g>`);
  });

  // grass tufts
  const tufts = [];
  const tuftXs = [15,48,80,130,170,215,260,300,340,380,420,455,490,35,110,240,330,470];
  tuftXs.forEach((x,i) => {
    const y = 345 + ((i*67) % 160);
    const h = 10 + ((i*31) % 12);
    tufts.push(`<path d="M${x},${y} q-3,-${h} -6,-${h+4} M${x},${y} q0,-${h+5} 1,-${h+8} M${x},${y} q4,-${h} 7,-${h+3}" stroke="#7a7a28" stroke-width="1.6" fill="none" stroke-linecap="round" opacity="0.8"/>`);
  });

  const svg = `
  <svg width="512" height="512" viewBox="0 0 512 512" style="display:block">
    <defs>
      <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#8ecae6"/>
        <stop offset="0.7" stop-color="#cde8d8"/>
        <stop offset="1" stop-color="#f6e6b4"/>
      </linearGradient>
      <linearGradient id="ground" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#c9b95e"/>
        <stop offset="1" stop-color="#9c8a3e"/>
      </linearGradient>
      <radialGradient id="sun" cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stop-color="#fff7c0"/>
        <stop offset="1" stop-color="#ffd75e" stop-opacity="0"/>
      </radialGradient>
    </defs>
    <rect width="512" height="340" fill="url(#sky)"/>
    <circle cx="420" cy="80" r="70" fill="url(#sun)"/>
    <circle cx="420" cy="80" r="28" fill="#ffec8a"/>
    <ellipse cx="130" cy="70" rx="55" ry="14" fill="#ffffff" opacity="0.75"/>
    <ellipse cx="165" cy="78" rx="40" ry="11" fill="#ffffff" opacity="0.65"/>
    <ellipse cx="330" cy="120" rx="45" ry="10" fill="#ffffff" opacity="0.6"/>
    <!-- distant acacia -->
    <g opacity="0.85">
      <path d="M470,338 L474,300 M474,300 L460,282 M474,300 L488,284" stroke="#4a3f22" stroke-width="5" fill="none"/>
      <ellipse cx="474" cy="278" rx="34" ry="12" fill="#5d6b2a"/>
    </g>
    <rect y="336" width="512" height="176" fill="url(#ground)"/>
    <rect y="336" width="512" height="6" fill="#e0d080"/>
    ${tufts.join('')}
    ${animals.join('')}
    <rect width="512" height="512" fill="none" stroke="rgba(60,40,10,0.35)" stroke-width="6"/>
  </svg>`;

  stage.innerHTML = svg;
}