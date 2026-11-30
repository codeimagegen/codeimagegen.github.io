async function render(stage) {
  stage.innerHTML = `
  <svg width="512" height="512" viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#ffe9d6"/>
        <stop offset="0.6" stop-color="#ffd9b0"/>
        <stop offset="1" stop-color="#ffc9a0"/>
      </linearGradient>
      <linearGradient id="water" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#7fc4d8"/>
        <stop offset="1" stop-color="#3f8fa8"/>
      </linearGradient>
      <radialGradient id="sun" cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stop-color="#fff3c0"/>
        <stop offset="1" stop-color="#fff3c0" stop-opacity="0"/>
      </radialGradient>
      <filter id="blur"><feGaussianBlur stdDeviation="2"/></filter>
    </defs>
    <rect width="512" height="260" fill="url(#sky)"/>
    <circle cx="410" cy="80" r="90" fill="url(#sun)"/>
    <circle cx="410" cy="80" r="38" fill="#fff2b8"/>
    <ellipse cx="120" cy="90" rx="70" ry="16" fill="#fff" opacity="0.7" filter="url(#blur)"/>
    <ellipse cx="300" cy="60" rx="55" ry="12" fill="#fff" opacity="0.55" filter="url(#blur)"/>
    <rect y="250" width="512" height="262" fill="url(#water)"/>
    <ellipse cx="256" cy="262" rx="300" ry="14" fill="#e8f4f6" opacity="0.5"/>

    <g id="pig">
      <ellipse cx="105" cy="300" rx="72" ry="48" fill="#f2a6b3"/>
      <ellipse cx="105" cy="300" rx="72" ry="48" fill="none" stroke="#d98a99" stroke-width="1.5" opacity="0.5"/>
      <circle cx="175" cy="270" r="38" fill="#f2a6b3"/>
      <ellipse cx="196" cy="278" rx="18" ry="13" fill="#e7899a"/>
      <ellipse cx="196" cy="278" rx="18" ry="13" fill="none" stroke="#c96f81" stroke-width="1"/>
      <ellipse cx="191" cy="276" rx="3" ry="4.5" fill="#b95d70"/>
      <ellipse cx="201" cy="276" rx="3" ry="4.5" fill="#b95d70"/>
      <circle cx="166" cy="260" r="4" fill="#4a2c30"/>
      <circle cx="167" cy="259" r="1.3" fill="#fff"/>
      <ellipse cx="152" cy="245" rx="16" ry="17" fill="#f0b7c1"/>
      <ellipse cx="152" cy="245" rx="16" ry="17" fill="none" stroke="#d98a99" stroke-width="1"/>
      <ellipse cx="60" cy="255" rx="9" ry="14" fill="#e7899a" transform="rotate(-15 60 255)"/>
      <rect x="72" y="338" width="13" height="26" rx="6" fill="#e7899a"/>
      <rect x="96" y="340" width="13" height="26" rx="6" fill="#e7899a"/>
      <rect x="126" y="338" width="13" height="26" rx="6" fill="#e7899a"/>
      <path d="M45 285 q-22 6 -30 20 q14 2 26 -6" fill="#e7899a"/>
      <path d="M170 322 q14 8 16 22" stroke="#d98a99" stroke-width="4" fill="none" stroke-linecap="round"/>
      <ellipse cx="118" cy="318" rx="20" ry="10" fill="#e0808f" opacity="0.35"/>
    </g>

    <g id="flamingos"></g>
    <g id="refl" opacity="0.25"></g>
  </svg>`;

  const svg = stage.querySelector('svg');
  const fg = svg.querySelector('#flamingos');
  const refl = svg.querySelector('#refl');
  const NS = 'http://www.w3.org/2000/svg';

  function makeFlamingo(x, y, s, legPhase) {
    const g = document.createElementNS(NS, 'g');
    g.setAttribute('transform', `translate(${x},${y}) scale(${s})`);
    const bodyY = -60;
    const body = `
      <path d="M0 ${bodyY} q-40 -8 -46 -34 q-4 -24 14 -34 q20 -10 40 2 q18 12 16 34 q-2 26 -24 32 z" fill="#f4879b"/>
      <path d="M-20 ${bodyY-4} q-22 -8 -26 -26" stroke="#e06b80" stroke-width="2" fill="none" opacity="0.6"/>
      <path d="M14 ${bodyY+8} q10 18 4 34" stroke="#e06b80" stroke-width="6" fill="none" stroke-linecap="round"/>
      <path d="M-8 ${bodyY+14} q-6 16 2 28" stroke="#e06b80" stroke-width="6" fill="none" stroke-linecap="round"/>
      <path d="M-34 ${bodyY-30} q-6 -14 -2 -26 q4 -10 12 -14" stroke="#e06b80" stroke-width="5" fill="none" stroke-linecap="round"/>
      <path d="M-24 ${bodyY-70} q-8 -2 -12 -10" stroke="#e06b80" stroke-width="5" fill="none" stroke-linecap="round"/>
      <ellipse cx="-22" cy="${bodyY-72}" rx="9" ry="12" fill="#f4879b"/>
      <circle cx="-26" cy="${bodyY-76}" r="2.6" fill="#3a2226"/>
      <circle cx="-26.8" cy="${bodyY-76.8}" r="0.9" fill="#fff"/>
      <path d="M-30 ${bodyY-66} q-14 4 -22 0 q10 -6 22 -3 z" fill="#e8a13c"/>
      <path d="M-31 ${bodyY-65} q-12 3 -19 1" stroke="#c07d1f" stroke-width="1.4" fill="none"/>
      <path d="M-12 ${bodyY-88} q-10 -4 -14 -14" stroke="#e06b80" stroke-width="4" fill="none" stroke-linecap="round"/>
      <path d="M-16 ${bodyY-98} q-4 -10 2 -18 q8 4 6 16 z" fill="#f4879b"/>`;
    const legs = legPhase
      ? `<path d="M-4 ${bodyY+40} q-4 30 -6 60" stroke="#e8a13c" stroke-width="4" fill="none" stroke-linecap="round"/>
         <path d="M10 ${bodyY+38} q6 30 4 60" stroke="#d88f2a" stroke-width="4" fill="none" stroke-linecap="round"/>
         <path d="M4 0 l-10 4 M4 0 l8 4 M4 0 l2 6" stroke="#d88f2a" stroke-width="2.5" fill="none" stroke-linecap="round"/>`
      : `<path d="M-4 ${bodyY+40} q-6 30 -14 60" stroke="#e8a13c" stroke-width="4" fill="none" stroke-linecap="round"/>
         <path d="M10 ${bodyY+38} q2 30 8 60" stroke="#d88f2a" stroke-width="4" fill="none" stroke-linecap="round"/>
         <path d="M-4 0 l-10 4 M-4 0 l8 3 M-4 0 l0 6" stroke="#d88f2a" stroke-width="2.5" fill="none" stroke-linecap="round"/>`;
    g.innerHTML = legs + body;
    return g;
  }

  const spots = [
    [330, 400, 0.85, false],
    [382, 380, 1.0, true],
    [432, 402, 0.9, false],
    [478, 375, 0.95, true],
    [420, 330, 0.6, false],
  ];
  spots.forEach(([x, y, s, p]) => {
    fg.appendChild(makeFlamingo(x, y, s, p));
    const r = makeFlamingo(x, 500 - y, s, p);
    r.setAttribute('transform', `translate(${x},${2*y - 0 + 0}) scale(${s},-${s*0.5}) translate(0,${y/s})`);
    r.setAttribute('opacity', '0.18');
    refl.appendChild(r);
  });

  for (let i = 0; i < 6; i++) {
    const w = document.createElementNS(NS, 'path');
    const y = 300 + i * 35;
    w.setAttribute('d', `M${20 + i * 40} ${y} q30 -5 60 0 q30 5 60 0`);
    w.setAttribute('stroke', '#dff2f5');
    w.setAttribute('stroke-width', '2');
    w.setAttribute('fill', 'none');
    w.setAttribute('opacity', '0.25');
    w.setAttribute('stroke-linecap', 'round');
    svg.appendChild(w);
  }
}