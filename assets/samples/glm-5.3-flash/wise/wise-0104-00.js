async function render(stage) {
  stage.style.width = '512px';
  stage.style.height = '512px';
  stage.style.position = 'relative';
  stage.style.overflow = 'hidden';

  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('width', '512');
  svg.setAttribute('height', '512');
  svg.setAttribute('viewBox', '0 0 512 512');
  svg.innerHTML = `
    <defs>
      <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#0b1030"/>
        <stop offset="45%" stop-color="#1d2b5e"/>
        <stop offset="75%" stop-color="#4a3a6e"/>
        <stop offset="100%" stop-color="#8a5a4a"/>
      </linearGradient>
      <linearGradient id="copper" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="#4e5d43"/>
        <stop offset="30%" stop-color="#7a8a5a"/>
        <stop offset="50%" stop-color="#9db07a"/>
        <stop offset="70%" stop-color="#7a8a5a"/>
        <stop offset="100%" stop-color="#3d4a36"/>
      </linearGradient>
      <linearGradient id="pedestal" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#8a7f72"/>
        <stop offset="50%" stop-color="#6b6157"/>
        <stop offset="100%" stop-color="#3a3530"/>
      </linearGradient>
      <radialGradient id="torchGlow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#fff3b0" stop-opacity="1"/>
        <stop offset="35%" stop-color="#ffcf5c" stop-opacity="0.85"/>
        <stop offset="70%" stop-color="#ff9d2e" stop-opacity="0.35"/>
        <stop offset="100%" stop-color="#ff9d2e" stop-opacity="0"/>
      </radialGradient>
      <radialGradient id="halo" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#ffd98a" stop-opacity="0.5"/>
        <stop offset="100%" stop-color="#ffd98a" stop-opacity="0"/>
      </radialGradient>
      <linearGradient id="water" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#1a2440"/>
        <stop offset="100%" stop-color="#0a0f20"/>
      </linearGradient>
      <filter id="blur1"><feGaussianBlur stdDeviation="1.2"/></filter>
      <filter id="blur3"><feGaussianBlur stdDeviation="3"/></filter>
    </defs>

    <!-- sky -->
    <rect width="512" height="512" fill="url(#sky)"/>
    <g id="stars" fill="#fff"></g>
    <!-- clouds -->
    <g fill="#ffffff" opacity="0.07">
      <ellipse cx="110" cy="90" rx="90" ry="16"/>
      <ellipse cx="400" cy="140" rx="110" ry="18"/>
      <ellipse cx="250" cy="60" rx="80" ry="12"/>
    </g>

    <!-- distant skyline -->
    <g fill="#141a35">
      <rect x="0" y="352" width="512" height="60"/>
      <rect x="30" y="330" width="16" height="30"/>
      <rect x="60" y="318" width="22" height="42"/>
      <rect x="90" y="336" width="14" height="24"/>
      <rect x="395" y="322" width="20" height="38"/>
      <rect x="425" y="334" width="15" height="26"/>
      <rect x="455" y="326" width="24" height="34"/>
      <rect x="350" y="340" width="18" height="20"/>
    </g>
    <g fill="#ffdf9e" opacity="0.8">
      <rect x="64" y="324" width="3" height="4"/><rect x="72" y="332" width="3" height="4"/>
      <rect x="400" y="328" width="3" height="4"/><rect x="410" y="336" width="3" height="4"/>
      <rect x="462" y="332" width="3" height="4"/><rect x="35" y="336" width="3" height="4"/>
    </g>

    <!-- glow behind statue -->
    <ellipse cx="256" cy="250" rx="180" ry="230" fill="url(#halo)"/>

    <!-- pedestal -->
    <g>
      <rect x="196" y="330" width="120" height="14" fill="url(#pedestal)"/>
      <rect x="206" y="292" width="100" height="40" fill="#6b6157"/>
      <rect x="214" y="252" width="84" height="42" fill="#5c534a"/>
      <rect x="206" y="244" width="100" height="10" fill="#7d7266"/>
      <rect x="222" y="238" width="68" height="8" fill="#7d7266"/>
      <!-- star base (Fort Wood) -->
      <polygon points="256,352 320,362 340,386 320,398 300,382 212,382 192,398 172,386 192,362"
        fill="#544c44"/>
      <polygon points="256,352 320,362 340,386 172,386 192,362" fill="#615849"/>
    </g>

    <!-- statue -->
    <g>
      <!-- robe -->
      <path d="M256,238 C240,240 236,250 230,270 C222,300 214,320 226,332 L286,332 C298,320 290,300 282,270 C276,250 272,240 256,238 Z" fill="url(#copper)"/>
      <!-- robe folds -->
      <path d="M246,250 C242,290 238,315 240,330" stroke="#4e5c42" stroke-width="2" fill="none"/>
      <path d="M266,250 C270,290 274,315 272,330" stroke="#4e5c42" stroke-width="2" fill="none"/>
      <path d="M256,244 L256,332" stroke="#aabc86" stroke-width="1.5" opacity="0.7" fill="none"/>
      <!-- left arm holding tablet -->
      <path d="M236,262 C226,268 218,280 216,296 C215,306 220,312 228,310 C236,306 240,290 244,276 Z" fill="#8a9a66"/>
      <!-- tablet -->
      <rect x="208" y="292" width="26" height="34" rx="2" fill="#96a86c" stroke="#4e5c42" stroke-width="1.5" transform="rotate(-8 221 309)"/>
      <g stroke="#5c6a44" stroke-width="1.2" transform="rotate(-8 221 309)">
        <line x1="212" y1="300" x2="230" y2="300"/>
        <line x1="212" y1="306" x2="230" y2="306"/>
        <line x1="212" y1="312" x2="230" y2="312"/>
        <line x1="212" y1="318" x2="226" y2="318"/>
      </g>
      <!-- right arm raised with torch -->
      <path d="M276,262 C288,252 296,238 300,222 L292,218 C286,232 278,246 270,256 Z" fill="#8a9a66"/>
      <rect x="292" y="196" width="10" height="24" rx="2" fill="#9db07a" transform="rotate(-12 297 208)"/>
      <!-- torch flame -->
      <circle cx="304" cy="182" r="42" fill="url(#torchGlow)" filter="url(#blur3)"/>
      <path d="M304,196 C296,188 296,178 300,170 C302,166 303,162 304,158 C305,162 306,166 308,170 C312,178 312,188 304,196 Z" fill="#ffd257" filter="url(#blur1)"/>
      <path d="M304,192 C299,186 299,180 302,174 C303,171 304,168 304,166 C305,168 306,171 307,174 C310,180 310,186 304,192 Z" fill="#fff2b8"/>
      <!-- head -->
      <path d="M256,240 C249,240 245,234 245,227 C245,219 250,213 256,213 C262,213 267,219 267,227 C267,234 263,240 256,240 Z" fill="#9db07a"/>
      <path d="M248,222 C252,216 260,216 264,222" stroke="#5c6a44" stroke-width="1" fill="none"/>
      <!-- crown -->
      <path d="M244,219 C246,210 250,204 256,203 C262,204 266,210 268,219" fill="none" stroke="#7a8a5a" stroke-width="3"/>
      <g stroke="#8a9a66" stroke-width="2.5" fill="none">
        <line x1="246" y1="214" x2="238" y2="196"/>
        <line x1="251" y1="208" x2="247" y2="188"/>
        <line x1="256" y1="205" x2="256" y2="184"/>
        <line x1="261" y1="208" x2="265" y2="188"/>
        <line x1="266" y1="214" x2="274" y2="196"/>
      </g>
      <circle cx="256" cy="183" r="2.5" fill="#c9d6a0"/>
      <circle cx="247" cy="188" r="2.5" fill="#c9d6a0"/>
      <circle cx="265" cy="188" r="2.5" fill="#c9d6a0"/>
      <circle cx="238" cy="196" r="2.5" fill="#c9d6a0"/>
      <circle cx="274" cy="196" r="2.5" fill="#c9d6a0"/>
    </g>

    <!-- water -->
    <rect x="0" y="384" width="512" height="128" fill="url(#water)"/>
    <!-- reflection -->
    <g opacity="0.28" filter="url(#blur3)">
      <path d="M236,384 L276,384 L286,420 L226,420 Z" fill="#8a9a66"/>
      <rect x="236" y="420" width="40" height="50" fill="#6b6157"/>
      <circle cx="310" cy="400" r="18" fill="#ffcf5c"/>
      <path d="M238,196 L274,196 L280,380 L232,380 Z" fill="none"/>
    </g>
    <!-- ripples -->
    <g stroke="#3d5a8a" stroke-width="1" opacity="0.5">
      <line x1="40" y1="402" x2="150" y2="402"/><line x1="330" y1="410" x2="480" y2="410"/>
      <line x1="20" y1="424" x2="120" y2="424"/><line x1="300" y1="430" x2="470" y2="430"/>
      <line x1="80" y1="452" x2="220" y2="452"/><line x1="280" y1="460" x2="490" y2="460"/>
      <line x1="140" y1="482" x2="400" y2="482"/>
    </g>
    <g stroke="#ffd98a" stroke-width="1.2" opacity="0.35">
      <line x1="290" y1="408" x2="350" y2="408"/>
      <line x1="296" y1="422" x2="344" y2="422"/>
      <line x1="300" y1="436" x2="340" y2="436"/>
    </g>

    <!-- birds -->
    <g stroke="#0a0e20" stroke-width="1.5" fill="none" opacity="0.6">
      <path d="M120,150 q6,-6 12,0 q6,-6 12,0"/>
      <path d="M155,172 q5,-5 10,0 q5,-5 10,0"/>
      <path d="M95,185 q4,-4 8,0 q4,-4 8,0"/>
    </g>
  `;
  stage.appendChild(svg);

  // stars
  const stars = svg.querySelector('#stars');
  for (let i = 0; i < 120; i++) {
    const x = Math.random() * 512, y = Math.random() * 300;
    const c = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    c.setAttribute('cx', x.toFixed(1));
    c.setAttribute('cy', y.toFixed(1));
    c.setAttribute('r', (Math.random() * 1.1 + 0.3).toFixed(2));
    c.setAttribute('opacity', (Math.random() * 0.7 + 0.25).toFixed(2));
    stars.appendChild(c);
  }

  // subtle torch flicker animation
  const glow = svg.querySelectorAll('ellipse[url], circle[url], path[fill]');
  const halo = svg.querySelector('ellipse[cx="256"]') || svg.querySelectorAll('ellipse')[2];
  let t = 0;
  const flames = [...svg.querySelectorAll('path')].filter(p => p.getAttribute('fill') === '#ffd257');
  function flicker() {
    t += 0.1;
    const s = 1 + 0.06 * Math.sin(t) + 0.03 * Math.sin(t * 2.7);
    flames.forEach(f => { f.style.transformOrigin = '304px 196px'; f.style.transform = `scale(${s})`; });
    requestAnimationFrame(flicker);
  }
  flicker();
}