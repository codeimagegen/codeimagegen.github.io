async function render(stage) {
  // ---- deterministic pseudo-random ----
  let seed = 20240617;
  const rand = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };

  const R = 132; // cookie radius
  const mid = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];

  // ---- wobbly, slightly bumpy cookie outline ----
  function cookiePath(rad) {
    const N = 72, pts = [];
    for (let i = 0; i < N; i++) {
      const a = (i / N) * Math.PI * 2;
      const r = rad * (1 + 0.022 * Math.sin(a * 5 + 0.7) + 0.013 * Math.sin(a * 9 + 2.1) + 0.007 * Math.sin(a * 13 + 4.0));
      pts.push([Math.cos(a) * r, Math.sin(a) * r]);
    }
    const m0 = mid(pts[N - 1], pts[0]);
    let d = `M ${m0[0].toFixed(2)} ${m0[1].toFixed(2)}`;
    for (let i = 0; i < N; i++) {
      const p = pts[i], q = pts[(i + 1) % N], mm = mid(p, q);
      d += ` Q ${p[0].toFixed(2)} ${p[1].toFixed(2)} ${mm[0].toFixed(2)} ${mm[1].toFixed(2)}`;
    }
    return d + ' Z';
  }

  // ---- chocolate chips ----
  let chips = '';
  for (let i = 0; i < 20; i++) {
    const a = rand() * Math.PI * 2;
    const rr = Math.sqrt(rand()) * R * 0.80;
    const cx = Math.cos(a) * rr, cy = Math.sin(a) * rr;
    const rx = 6 + rand() * 8, ry = rx * (0.72 + rand() * 0.42);
    const rot = (rand() * 180).toFixed(0);
    chips += `<g transform="translate(${cx.toFixed(1)},${cy.toFixed(1)}) rotate(${rot})">
      <ellipse rx="${rx.toFixed(1)}" ry="${ry.toFixed(1)}" fill="url(#chipG)"/>
      <ellipse cx="${(-rx * 0.22).toFixed(1)}" cy="${(-ry * 0.30).toFixed(1)}" rx="${(rx * 0.42).toFixed(1)}" ry="${(ry * 0.30).toFixed(1)}" fill="#7a5133" opacity="0.5"/>
    </g>`;
  }

  // ---- crumbs ----
  let crumbs = '';
  for (let i = 0; i < 12; i++) {
    const cx = 120 + rand() * 272;
    const cy = 348 + rand() * 40;
    const r = 1.4 + rand() * 2.6;
    crumbs += `<ellipse cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" rx="${r.toFixed(1)}" ry="${(r * 0.7).toFixed(1)}" fill="#7d532c" opacity="${(0.35 + rand() * 0.3).toFixed(2)}"/>`;
  }

  // ---- sitting dog ----
  function dog({ x, y, s, gid, ear, muzzle, paw }) {
    return `<g transform="translate(${x},${y}) scale(${s})">
      <path d="M 34,-66 C 70,-70 86,-100 74,-126" stroke="${ear}" stroke-width="17" fill="none" stroke-linecap="round"/>
      <path d="M 36,-64 C 68,-68 82,-96 73,-120" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" opacity="0.15"/>
      <path d="M -36,-184 C -10,-196 10,-196 36,-184 C 58,-174 66,-134 60,-98 C 56,-68 48,-40 42,-24 L -42,-24 C -48,-40 -56,-68 -60,-98 C -66,-134 -58,-174 -36,-184 Z" fill="url(#${gid})"/>
      <ellipse cx="0" cy="-118" rx="29" ry="48" fill="${muzzle}" opacity="0.42"/>
      <ellipse cx="0" cy="-176" rx="36" ry="20" fill="#000" opacity="0.13" filter="url(#blurM)"/>
      <rect x="-34" y="-52" width="27" height="54" rx="13" fill="url(#${gid})"/>
      <rect x="7" y="-52" width="27" height="54" rx="13" fill="url(#${gid})"/>
      <ellipse cx="-20.5" cy="-5" rx="15" ry="9" fill="${paw}"/>
      <ellipse cx="20.5" cy="-5" rx="15" ry="9" fill="${paw}"/>
      <path d="M -30,-236 C -62,-238 -76,-206 -66,-176 C -60,-158 -38,-157 -33,-176 C -27,-197 -24,-226 -30,-236 Z" fill="${ear}"/>
      <path d="M 30,-236 C 62,-238 76,-206 66,-176 C 60,-158 38,-157 33,-176 C 27,-197 24,-226 30,-236 Z" fill="${ear}"/>
      <ellipse cx="0" cy="-208" rx="46" ry="41" fill="url(#${gid})"/>
      <ellipse cx="-14" cy="-230" rx="22" ry="12" fill="#fff" opacity="0.13"/>
      <ellipse cx="0" cy="-186" rx="27" ry="19" fill="${muzzle}"/>
      <ellipse cx="0" cy="-194" rx="10" ry="7.5" fill="#332a24"/>
      <ellipse cx="-3" cy="-196.5" rx="3.2" ry="2.2" fill="#fff" opacity="0.4"/>
      <path d="M 0,-187 L 0,-181 M 0,-181 Q -7,-175 -13,-180 M 0,-181 Q 7,-175 13,-180" stroke="#5a4436" stroke-width="1.8" fill="none" stroke-linecap="round" opacity="0.65"/>
      <ellipse cx="-18" cy="-226" rx="12" ry="6" fill="#000" opacity="0.07"/>
      <ellipse cx="18" cy="-226" rx="12" ry="6" fill="#000" opacity="0.07"/>
      <ellipse cx="-18" cy="-215" rx="5.6" ry="6.2" fill="#2a211c"/>
      <ellipse cx="18" cy="-215" rx="5.6" ry="6.2" fill="#2a211c"/>
      <circle cx="-16.2" cy="-217.4" r="1.9" fill="#fff" opacity="0.8"/>
      <circle cx="19.8" cy="-217.4" r="1.9" fill="#fff" opacity="0.8"/>
    </g>`;
  }

  // ---- pig ----
  function pig({ x, y, s }) {
    return `<g transform="translate(${x},${y}) scale(${s})">
      <path d="M 46,-60 C 68,-62 78,-80 68,-90 C 60,-98 50,-92 54,-82" stroke="#e0929a" stroke-width="8" fill="none" stroke-linecap="round"/>
      <ellipse cx="0" cy="-64" rx="56" ry="56" fill="url(#pigG)"/>
      <ellipse cx="0" cy="-46" rx="38" ry="30" fill="#ffd0d4" opacity="0.25"/>
      <rect x="-36" y="-30" width="26" height="30" rx="12" fill="#e79aa2"/>
      <rect x="10" y="-30" width="26" height="30" rx="12" fill="#e79aa2"/>
      <ellipse cx="-23" cy="-6" rx="14" ry="8" fill="#cc7f89"/>
      <ellipse cx="23" cy="-6" rx="14" ry="8" fill="#cc7f89"/>
      <path d="M -24,-152 C -46,-160 -56,-186 -42,-190 C -30,-193 -16,-172 -16,-156 Z" fill="#e79aa2"/>
      <path d="M 24,-152 C 46,-160 56,-186 42,-190 C 30,-193 16,-172 16,-156 Z" fill="#e79aa2"/>
      <ellipse cx="0" cy="-126" rx="45" ry="40" fill="url(#pigG)"/>
      <ellipse cx="-15" cy="-150" rx="20" ry="11" fill="#fff" opacity="0.12"/>
      <ellipse cx="0" cy="-108" rx="25" ry="19" fill="#f2a2ab"/>
      <ellipse cx="0" cy="-112" rx="24" ry="13" fill="#f8b6bd" opacity="0.55"/>
      <ellipse cx="-8" cy="-107" rx="4.2" ry="6" fill="#c4757f"/>
      <ellipse cx="8" cy="-107" rx="4.2" ry="6" fill="#c4757f"/>
      <ellipse cx="-17" cy="-136" rx="5.4" ry="6" fill="#3a2a2c"/>
      <ellipse cx="17" cy="-136" rx="5.4" ry="6" fill="#3a2a2c"/>
      <circle cx="-15.4" cy="-138.4" r="1.8" fill="#fff" opacity="0.85"/>
      <circle cx="18.6" cy="-138.4" r="1.8" fill="#fff" opacity="0.85"/>
    </g>`;
  }

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512">
    <defs>
      <radialGradient id="wallG" cx="42%" cy="26%" r="88%">
        <stop offset="0" stop-color="#fdf1de"/>
        <stop offset="0.5" stop-color="#eed9b9"/>
        <stop offset="1" stop-color="#c6a882"/>
      </radialGradient>
      <linearGradient id="floorG" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#cfa87a"/>
        <stop offset="0.35" stop-color="#b9905f"/>
        <stop offset="1" stop-color="#8a6640"/>
      </linearGradient>
      <radialGradient id="cookieG" cx="34%" cy="26%" r="84%">
        <stop offset="0" stop-color="#e9b877"/>
        <stop offset="0.42" stop-color="#d69a55"/>
        <stop offset="0.78" stop-color="#bf8343"/>
        <stop offset="1" stop-color="#96622c"/>
      </radialGradient>
      <radialGradient id="chipG" cx="32%" cy="28%" r="78%">
        <stop offset="0" stop-color="#5e3c23"/>
        <stop offset="1" stop-color="#281709"/>
      </radialGradient>
      <radialGradient id="dog1G" cx="34%" cy="22%" r="86%">
        <stop offset="0" stop-color="#f3cd96"/>
        <stop offset="0.45" stop-color="#dda65f"/>
        <stop offset="1" stop-color="#ab7238"/>
      </radialGradient>
      <radialGradient id="dog2G" cx="34%" cy="22%" r="86%">
        <stop offset="0" stop-color="#d7dde3"/>
        <stop offset="0.45" stop-color="#9ba4ae"/>
        <stop offset="1" stop-color="#5f6771"/>
      </radialGradient>
      <radialGradient id="pigG" cx="34%" cy="22%" r="86%">
        <stop offset="0" stop-color="#ffd6d9"/>
        <stop offset="0.45" stop-color="#f2a4ab"/>
        <stop offset="1" stop-color="#cb7883"/>
      </radialGradient>
      <radialGradient id="vig" cx="50%" cy="48%" r="72%">
        <stop offset="0.5" stop-color="#000" stop-opacity="0"/>
        <stop offset="1" stop-color="#000" stop-opacity="0.40"/>
      </radialGradient>
      <filter id="blurS" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="8"/></filter>
      <filter id="blurM" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="4"/></filter>
    </defs>

    <!-- background -->
    <rect width="512" height="512" fill="url(#wallG)"/>
    <rect y="338" width="512" height="174" fill="url(#floorG)"/>
    <rect y="332" width="512" height="8" fill="#8b6642" opacity="0.55"/>
    <rect y="340" width="512" height="7" fill="#000" opacity="0.09"/>

    <!-- cookie shadow -->
    <ellipse cx="258" cy="346" rx="122" ry="16" fill="#3a2716" opacity="0.35" filter="url(#blurS)"/>

    <!-- giant cookie backdrop -->
    <g transform="translate(256,210) rotate(-5)">
      <path d="${cookiePath(R)}" fill="url(#cookieG)"/>
      <ellipse cx="-34" cy="-42" rx="70" ry="54" fill="#f5cd94" opacity="0.22" filter="url(#blurM)"/>
      <ellipse cx="46" cy="54" rx="60" ry="44" fill="#8f5e26" opacity="0.20" filter="url(#blurM)"/>
      ${chips}
      <path d="${cookiePath(R)}" fill="none" stroke="#8a5a28" stroke-width="3.5" opacity="0.30"/>
      <path d="${cookiePath(R * 0.985)}" fill="none" stroke="#f7d9a6" stroke-width="2" opacity="0.18"/>
    </g>

    ${crumbs}

    <!-- contact shadows -->
    <ellipse cx="124" cy="457" rx="64" ry="15" fill="#3a2716" opacity="0.34" filter="url(#blurM)"/>
    <ellipse cx="388" cy="457" rx="64" ry="15" fill="#3a2716" opacity="0.34" filter="url(#blurM)"/>
    <ellipse cx="256" cy="473" rx="54" ry="13" fill="#3a2716" opacity="0.34" filter="url(#blurM)"/>

    <!-- golden dog -->
    ${dog({ x: 124, y: 452, s: 0.80, gid: 'dog1G', ear: '#b5792f', muzzle: '#f2d8ad', paw: '#f2d8ad' })}
    <!-- grey dog -->
    ${dog({ x: 388, y: 452, s: 0.80, gid: 'dog2G', ear: '#5c646e', muzzle: '#f2f4f6', paw: '#e8ecf0' })}
    <!-- pig -->
    ${pig({ x: 256, y: 470, s: 0.72 })}

    <!-- atmosphere -->
    <ellipse cx="150" cy="40" rx="280" ry="190" fill="#fff6e2" opacity="0.18" filter="url(#blurS)"/>
    <rect width="512" height="512" fill="url(#vig)"/>
  </svg>`;

  const holder = document.createElement('div');
  holder.innerHTML = svg;
  const node = holder.firstElementChild;
  node.style.display = 'block';
  stage.appendChild(node);
}