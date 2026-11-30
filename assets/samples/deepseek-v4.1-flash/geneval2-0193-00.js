async function render(stage) {
  const NS = 'http://www.w3.org/2000/svg';
  let seed = 20240711;
  const rnd = () => { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; };

  /* ---------- water ripple dashes ---------- */
  let ripples = '';
  const rows = [[322,0.14],[336,0.11],[354,0.12],[376,0.10],[402,0.09],[432,0.08],[466,0.07],[500,0.06]];
  for (const [y, op] of rows) {
    const n = 5 + Math.floor(rnd() * 4);
    for (let i = 0; i < n; i++) {
      const x = 4 + rnd() * 500;
      const w = 8 + rnd() * 28;
      ripples += `<path d="M${x.toFixed(1)},${y} q${(w/2).toFixed(1)},-1.8 ${w.toFixed(1)},0" fill="none" stroke="#ffffff" stroke-opacity="${op}" stroke-width="1.5" stroke-linecap="round"/>`;
    }
  }

  /* ---------- grass blades on the bank ---------- */
  const bladePts = [
    [8,461],[24,455],[40,449],[56,445],[72,442],[88,441],[104,441],[120,443],
    [136,447],[152,452],[168,458],[184,465],[196,470],[32,458],[64,448],[96,443],
    [128,445],[160,456],[190,468]
  ];
  let blades = '';
  for (const [x, y] of bladePts) {
    const h = 10 + rnd() * 9;
    const dx = (rnd() - 0.5) * 9;
    blades += `<path d="M${x},${y} q${dx.toFixed(1)},${(-h*0.6).toFixed(1)} ${(dx*1.7).toFixed(1)},${(-h).toFixed(1)}" fill="none" stroke="#5b8a3c" stroke-width="2.2" stroke-linecap="round"/>`;
    blades += `<path d="M${x+3},${y} q${(dx+2).toFixed(1)},${(-h*0.5).toFixed(1)} ${(dx*1.4+3).toFixed(1)},${(-h*0.8).toFixed(1)}" fill="none" stroke="#7cae50" stroke-width="1.6" stroke-linecap="round" opacity="0.85"/>`;
  }

  /* ---------- five flamingos ---------- */
  const flam = [
    { x: 222, y: 438, s: 0.86, r: -3 },
    { x: 278, y: 454, s: 0.96, r:  2 },
    { x: 332, y: 441, s: 0.80, r: -1 },
    { x: 388, y: 458, s: 0.90, r:  3 },
    { x: 442, y: 446, s: 0.76, r: -2 }
  ];
  let refs = '', birds = '';
  for (const f of flam) {
    refs += `<ellipse cx="${f.x}" cy="${f.y}" rx="${(24*f.s).toFixed(1)}" ry="${(5*f.s).toFixed(1)}" fill="#2b4c5e" opacity="0.22"/>`;
    refs += `<use href="#flamShape" transform="translate(${f.x},${f.y}) scale(${f.s}) rotate(${f.r}) scale(1,-0.58)" opacity="0.20" filter="url(#softBlur)"/>`;
    birds += `<g transform="translate(${f.x},${f.y}) scale(${f.s}) rotate(${f.r})"><use href="#flamShape"/></g>`;
  }

  const svg = `
<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512">
  <defs>
    <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#9cc9e6"/>
      <stop offset="0.55" stop-color="#cfe6f2"/>
      <stop offset="1" stop-color="#f8e4cd"/>
    </linearGradient>
    <radialGradient id="sunGlow" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0" stop-color="#fff6dd" stop-opacity="0.95"/>
      <stop offset="0.45" stop-color="#ffe9bd" stop-opacity="0.42"/>
      <stop offset="1" stop-color="#ffe9bd" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="water" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#aecdd0"/>
      <stop offset="0.22" stop-color="#83aab6"/>
      <stop offset="1" stop-color="#466e83"/>
    </linearGradient>
    <linearGradient id="grass" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#93c065"/>
      <stop offset="0.45" stop-color="#6d9d47"/>
      <stop offset="1" stop-color="#3d6330"/>
    </linearGradient>
    <linearGradient id="pigBody" x1="0.15" y1="0" x2="0.85" y2="1">
      <stop offset="0" stop-color="#fdc4c0"/>
      <stop offset="0.5" stop-color="#f2a3a5"/>
      <stop offset="1" stop-color="#d67c86"/>
    </linearGradient>
    <linearGradient id="pigHead" x1="0.2" y1="0" x2="0.75" y2="1">
      <stop offset="0" stop-color="#fecac5"/>
      <stop offset="1" stop-color="#e08e98"/>
    </linearGradient>
    <linearGradient id="flamBody" x1="0.1" y1="0" x2="0.9" y2="1">
      <stop offset="0" stop-color="#ffd3da"/>
      <stop offset="0.45" stop-color="#fb98ae"/>
      <stop offset="1" stop-color="#df638a"/>
    </linearGradient>
    <filter id="softBlur" x="-40%" y="-40%" width="180%" height="180%">
      <feGaussianBlur stdDeviation="2.2"/>
    </filter>
    <filter id="cloudBlur" x="-40%" y="-40%" width="180%" height="180%">
      <feGaussianBlur stdDeviation="6"/>
    </filter>

    <g id="flamShape">
      <!-- legs -->
      <path d="M14,-96 L16,-52 L20,-6" fill="none" stroke="#dd8a99" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M-6,-96 L-12,-54 L-4,-8" fill="none" stroke="#e294a2" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>
      <ellipse cx="20" cy="-4" rx="6.5" ry="2.6" fill="#cd7d8c"/>
      <ellipse cx="-2" cy="-5" rx="7" ry="2.8" fill="#cd7d8c"/>
      <!-- neck -->
      <path d="M-22,-128 C-38,-146 -40,-166 -30,-180 C-22,-192 -30,-202 -42,-204" fill="none" stroke="#f7a3b6" stroke-width="9.5" stroke-linecap="round"/>
      <path d="M-24,-130 C-38,-146 -39,-164 -30,-178 C-23,-189 -30,-200 -41,-202" fill="none" stroke="#ffc3d0" stroke-width="4" stroke-linecap="round" opacity="0.7"/>
      <!-- body -->
      <g transform="rotate(-6 0 -112)">
        <ellipse cx="0" cy="-112" rx="36" ry="25" fill="url(#flamBody)"/>
        <path d="M26,-120 C40,-124 48,-114 47,-104 C38,-106 30,-111 26,-114 Z" fill="#e0638a"/>
        <path d="M-28,-124 C-14,-142 12,-140 26,-124 C10,-114 -12,-114 -28,-124 Z" fill="#f0708f" opacity="0.8"/>
        <path d="M-22,-128 C-8,-139 8,-138 20,-128" fill="none" stroke="#ffffff" stroke-width="1.4" opacity="0.35"/>
        <path d="M-16,-121 C-4,-132 8,-131 18,-122" fill="none" stroke="#ffffff" stroke-width="1.2" opacity="0.25"/>
        <path d="M-10,-116 C2,-126 12,-125 20,-117" fill="none" stroke="#ffffff" stroke-width="1" opacity="0.18"/>
      </g>
      <!-- head -->
      <ellipse cx="-46" cy="-206" rx="10.5" ry="8.5" transform="rotate(-12 -46 -206)" fill="#fbb0c0"/>
      <path d="M-53,-208 Q-67,-206 -76,-197" fill="none" stroke="#f9d8cb" stroke-width="7.5" stroke-linecap="round"/>
      <path d="M-67,-202 Q-73,-200 -77,-196" fill="none" stroke="#2a2a30" stroke-width="6.6" stroke-linecap="round"/>
      <circle cx="-45" cy="-209" r="2.2" fill="#2a2a30"/>
      <circle cx="-44.2" cy="-210.2" r="0.8" fill="#ffffff" opacity="0.85"/>
    </g>
  </defs>

  <!-- sky -->
  <rect x="0" y="0" width="512" height="312" fill="url(#sky)"/>
  <circle cx="398" cy="86" r="120" fill="url(#sunGlow)"/>
  <circle cx="398" cy="86" r="23" fill="#fff8e2" opacity="0.95"/>
  <g filter="url(#cloudBlur)" opacity="0.55">
    <ellipse cx="118" cy="72" rx="66" ry="9" fill="#ffffff"/>
    <ellipse cx="296" cy="54" rx="48" ry="7" fill="#ffffff" opacity="0.8"/>
    <ellipse cx="430" cy="128" rx="58" ry="8" fill="#ffffff" opacity="0.65"/>
    <ellipse cx="188" cy="140" rx="52" ry="7" fill="#ffffff" opacity="0.5"/>
  </g>

  <!-- distant shore -->
  <path d="M0,310 L0,286 C30,278 46,290 70,284 C96,277 112,290 140,285 C168,280 186,292 214,286 C244,280 262,292 292,286 C322,280 340,290 368,285 C396,280 414,290 444,286 C470,282 490,290 512,286 L512,310 Z" fill="#7ea891" opacity="0.9"/>
  <rect x="0" y="284" width="512" height="24" fill="#ffffff" opacity="0.16"/>

  <!-- water -->
  <rect x="0" y="302" width="512" height="210" fill="url(#water)"/>
  ${ripples}
  <rect x="0" y="302" width="512" height="14" fill="#ffffff" opacity="0.10"/>

  <!-- reflections + shadows -->
  ${refs}

  <!-- grassy bank -->
  <path d="M-20,512 L-20,470 C20,448 70,440 110,443 C150,446 180,458 202,472 L206,512 Z" fill="url(#grass)"/>
  <path d="M-20,470 C20,448 70,440 110,443 C150,446 180,458 202,472" fill="none" stroke="#a7d178" stroke-width="2.6" opacity="0.75"/>
  <path d="M-20,478 C20,457 70,449 110,452 C150,455 180,466 202,480" fill="none" stroke="#3f6731" stroke-width="3" opacity="0.35"/>
  ${blades}

  <!-- flamingos -->
  ${birds}

  <!-- pig -->
  <g transform="translate(96,442) scale(1.08)">
    <ellipse cx="2" cy="1" rx="56" ry="9" fill="#22381b" opacity="0.3"/>
    <rect x="-42" y="-32" width="13" height="32" rx="6" fill="#d98b96"/>
    <rect x="-20" y="-32" width="13" height="32" rx="6" fill="#d98b96"/>
    <rect x="-42" y="-8" width="13" height="8" rx="3.5" fill="#bd7280"/>
    <rect x="-20" y="-8" width="13" height="8" rx="3.5" fill="#bd7280"/>
    <rect x="14" y="-32" width="14" height="32" rx="7" fill="#f0a4aa"/>
    <rect x="32" y="-32" width="14" height="32" rx="7" fill="#f0a4aa"/>
    <rect x="14" y="-8" width="14" height="8" rx="3.5" fill="#c47a86"/>
    <rect x="32" y="-8" width="14" height="8" rx="3.5" fill="#c47a86"/>

    <path d="M-54,-68 C-66,-76 -70,-56 -58,-54 C-51,-53 -52,-62 -60,-60" fill="none" stroke="#e798a1" stroke-width="3.6" stroke-linecap="round"/>

    <ellipse cx="-4" cy="-55" rx="52" ry="36" fill="url(#pigBody)"/>
    <ellipse cx="-6" cy="-40" rx="42" ry="18" fill="#ffd9d2" opacity="0.35"/>

    <circle cx="40" cy="-60" r="30" fill="url(#pigHead)"/>
    <ellipse cx="54" cy="-46" rx="9" ry="6" fill="#ef7f8f" opacity="0.3"/>

    <path d="M22,-84 Q26,-104 42,-92 Q36,-82 32,-76 Z" fill="#ea9aa3"/>
    <path d="M27,-86 Q30,-96 38,-90 Q34,-84 32,-80 Z" fill="#d3808c"/>
    <path d="M48,-86 Q60,-104 68,-88 Q58,-82 54,-76 Z" fill="#f0a3ab"/>
    <path d="M53,-87 Q60,-96 64,-88 Q58,-84 56,-80 Z" fill="#d98692"/>

    <ellipse cx="66" cy="-54" rx="14" ry="12" fill="#f2a3aa" stroke="#d9858f" stroke-width="1.5"/>
    <ellipse cx="61" cy="-56" rx="2.8" ry="4" fill="#b2667a"/>
    <ellipse cx="71" cy="-55" rx="2.8" ry="4" fill="#b2667a"/>

    <circle cx="50" cy="-68" r="3.4" fill="#38292a"/>
    <circle cx="51" cy="-69.2" r="1.1" fill="#ffffff" opacity="0.9"/>
  </g>
</svg>`;

  stage.innerHTML = svg;
}