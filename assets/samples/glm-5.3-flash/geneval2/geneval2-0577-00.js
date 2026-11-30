async function render(stage) {
  stage.style.width = '512px';
  stage.style.height = '512px';
  stage.style.position = 'relative';
  stage.style.overflow = 'hidden';
  stage.style.borderRadius = '8px';
  stage.style.background = 'linear-gradient(180deg,#2b2340 0%,#4a3a66 55%,#6b5a8a 100%)';

  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('width', '512');
  svg.setAttribute('height', '512');
  svg.setAttribute('viewBox', '0 0 512 512');
  svg.innerHTML = `
  <defs>
    <radialGradient id="glow" cx="50%" cy="45%" r="60%">
      <stop offset="0%" stop-color="#fff" stop-opacity=".12"/>
      <stop offset="100%" stop-color="#fff" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="stone" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#9a9aa2"/>
      <stop offset="60%" stop-color="#6f6f78"/>
      <stop offset="100%" stop-color="#4c4c55"/>
    </linearGradient>
    <linearGradient id="purpleFur" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#9a6fd8"/>
      <stop offset="100%" stop-color="#5f3fa0"/>
    </linearGradient>
    <radialGradient id="earIn" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#e8a7c8"/>
      <stop offset="100%" stop-color="#a96aa0"/>
    </radialGradient>
    <linearGradient id="candleWax" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#f4ecdd"/>
      <stop offset="100%" stop-color="#d8c9ae"/>
    </linearGradient>
    <radialGradient id="flameG" cx="50%" cy="65%" r="60%">
      <stop offset="0%" stop-color="#fffbe0"/>
      <stop offset="45%" stop-color="#ffc63e"/>
      <stop offset="100%" stop-color="#f26a1b" stop-opacity=".1"/>
    </radialGradient>
    <linearGradient id="tableTop" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#7a6350"/>
      <stop offset="100%" stop-color="#4a3a2d"/>
    </linearGradient>
    <filter id="soft"><feGaussianBlur stdDeviation="6"/></filter>
    <filter id="soft2"><feGaussianBlur stdDeviation="2"/></filter>
  </defs>
  <rect width="512" height="512" fill="url(#glow)"/>

  <!-- floor / table -->
  <ellipse cx="256" cy="452" rx="220" ry="34" fill="#2a2033" opacity=".7" filter="url(#soft)"/>
  <rect x="60" y="408" width="392" height="60" rx="10" fill="url(#tableTop)"/>
  <rect x="60" y="404" width="392" height="14" rx="6" fill="#8d745c"/>
  <ellipse cx="256" cy="418" rx="180" ry="18" fill="#241b2e" opacity=".45" filter="url(#soft)"/>

  <!-- ================= FIVE CLOCKS (behind) ================= -->
  <g id="clocks">
    <!-- clock helper shapes drawn manually -->
    <!-- clock 1: round gold, left far -->
    <g transform="translate(120,300)">
      <ellipse cx="4" cy="86" rx="34" ry="7" fill="#241b2e" opacity=".5" filter="url(#soft2)"/>
      <circle r="56" fill="#c9a24a"/>
      <circle r="50" fill="#f4ead2"/>
      <circle r="50" fill="none" stroke="#8a6b2a" stroke-width="4"/>
      <circle r="42" fill="#fffdf4"/>
      <g stroke="#5a4a22" stroke-width="2">
        <line y1="-40" y2="-34"/><line x1="-40" x2="-34"/><line x1="40" x2="34"/><line y1="40" y2="34"/>
      </g>
      <line y2="-26" stroke="#333" stroke-width="3"/>
      <line x1="0" y1="0" x2="20" y2="12" stroke="#333" stroke-width="2.5"/>
      <circle r="3.5" fill="#333"/>
    </g>
    <!-- clock 2: tall grandfather, left -->
    <g transform="translate(196,232)">
      <ellipse cx="0" cy="182" rx="34" ry="7" fill="#241b2e" opacity=".5" filter="url(#soft2)"/>
      <rect x="-30" y="-30" width="60" height="210" rx="12" fill="#6b4a2a"/>
      <rect x="-24" y="-24" width="48" height="60" rx="6" fill="#2e2418"/>
      <circle cy="6" r="22" fill="#f2e8cf"/>
      <circle cy="6" r="22" fill="none" stroke="#8a6b2a" stroke-width="3"/>
      <line y1="6" x2="14" stroke="#333" stroke-width="2.5"/>
      <line x1="0" y1="6" x2="0" y2="-8" stroke="#333" stroke-width="2"/>
      <circle cy="6" r="2.5" fill="#333"/>
      <rect x="-20" y="60" width="40" height="110" rx="4" fill="#3b2d1c"/>
      <line x1="0" y1="70" x2="-6" y2="150" stroke="#d9c37a" stroke-width="3"/>
      <circle cx="-6" cy="152" r="6" fill="#d9c37a"/>
    </g>
    <!-- clock 3: big round wall clock, center back -->
    <g transform="translate(276,210)">
      <circle r="66" fill="#8a4a3a"/>
      <circle r="58" fill="#f5eddb"/>
      <circle r="58" fill="none" stroke="#5f3327" stroke-width="6"/>
      <g stroke="#3a2a1a" stroke-width="2.5">
        <line y1="-50" y2="-42"/><line y1="50" y2="42"/>
        <line x1="-50" x2="-42"/><line x1="50" x2="42"/>
        <line x1="-35" y1="-35" x2="-30" y2="-30"/><line x1="35" y1="35" x2="30" y2="30"/>
        <line x1="-35" y1="35" x2="-30" y2="30"/><line x1="35" y1="-35" x2="30" y2="-30"/>
      </g>
      <line x2="-30" y2="20" stroke="#3a2a1a" stroke-width="3.5"/>
      <line y1="0" x2="10" y2="-40" stroke="#3a2a1a" stroke-width="2.5"/>
      <circle r="4" fill="#3a2a1a"/>
      <circle cy="-72" r="6" fill="#c9a24a"/>
    </g>
    <!-- clock 4: square mantel clock, right -->
    <g transform="translate(360,300)">
      <ellipse cx="0" cy="86" rx="36" ry="7" fill="#241b2e" opacity=".5" filter="url(#soft2)"/>
      <rect x="-38" y="-42" width="76" height="128" rx="8" fill="#4a5a6e"/>
      <rect x="-30" y="-34" width="60" height="80" rx="4" fill="#f2ead6"/>
      <rect x="-30" y="-34" width="60" height="80" rx="4" fill="none" stroke="#2c3744" stroke-width="4"/>
      <g stroke="#3a4450" stroke-width="2">
        <line y1="-26" y2="-20"/><line y1="26" y2="20"/><line x1="-26" x2="-20"/><line x1="26" x2="20"/>
      </g>
      <line y2="-18" stroke="#222" stroke-width="3"/>
      <line x1="0" y1="0" x2="-14" y2="10" stroke="#222" stroke-width="2.5"/>
      <circle r="3" fill="#222"/>
      <circle cy="58" r="10" fill="#2c3744"/>
      <circle cy="58" r="6" fill="#c9a24a"/>
    </g>
    <!-- clock 5: small round red clock, right far -->
    <g transform="translate(428,316)">
      <ellipse cx="0" cy="66" rx="30" ry="6" fill="#241b2e" opacity=".5" filter="url(#soft2)"/>
      <circle r="44" fill="#b23a4a"/>
      <circle r="37" fill="#fbf4e4"/>
      <circle r="37" fill="none" stroke="#7a2634" stroke-width="4"/>
      <g stroke="#443" stroke-width="2">
        <line y1="-30" y2="-25"/><line y1="30" y2="25"/><line x1="-30" x2="-25"/><line x1="30" x2="25"/>
      </g>
      <line x1="0" y1="0" x2="16" y2="-10" stroke="#333" stroke-width="3"/>
      <line y2="20" stroke="#333" stroke-width="2.5"/>
      <circle r="3" fill="#333"/>
    </g>
  </g>

  <!-- ================= KOALA (purple) ================= -->
  <g id="koala">
    <!-- shadow -->
    <ellipse cx="256" cy="412" rx="105" ry="20" fill="#1c1428" opacity=".55" filter="url(#soft)"/>
    <!-- ears -->
    <g>
      <circle cx="170" cy="268" r="46" fill="url(#purpleFur)"/>
      <circle cx="342" cy="268" r="46" fill="url(#purpleFur)"/>
      <circle cx="172" cy="270" r="28" fill="url(#earIn)"/>
      <circle cx="340" cy="270" r="28" fill="url(#earIn)"/>
      <!-- ear fluff -->
      <g stroke="#4a2f80" stroke-width="3" stroke-linecap="round" fill="none" opacity=".7">
        <path d="M140 240 q-10 8 -6 20"/><path d="M148 230 q-14 10 -12 24"/>
        <path d="M372 240 q10 8 6 20"/><path d="M364 230 q14 10 12 24"/>
      </g>
    </g>
    <!-- head -->
    <ellipse cx="256" cy="296" rx="92" ry="84" fill="url(#purpleFur)"/>
    <!-- fuzz on top -->
    <g stroke="#7a55c0" stroke-width="4" stroke-linecap="round" fill="none">
      <path d="M232 216 q-4 -14 4 -20"/><path d="M256 212 q0 -14 8 -18"/><path d="M282 216 q6 -12 2 -20"/>
    </g>
    <!-- nose -->
    <ellipse cx="256" cy="316" rx="26" ry="30" fill="#2e2035"/>
    <ellipse cx="248" cy="304" rx="7" ry="9" fill="#4b3855" opacity=".9"/>
    <!-- eyes -->
    <g>
      <ellipse cx="212" cy="288" rx="15" ry="17" fill="#fdfbf4"/>
      <ellipse cx="300" cy="288" rx="15" ry="17" fill="#fdfbf4"/>
      <circle cx="215" cy="290" r="7.5" fill="#241a2e"/>
      <circle cx="303" cy="290" r="7.5" fill="#241a2e"/>
      <circle cx="218" cy="286" r="2.5" fill="#fff"/>
      <circle cx="306" cy="286" r="2.5" fill="#fff"/>
      <path d="M198 272 q14 -8 26 -2" stroke="#3d2a5e" stroke-width="4" fill="none" stroke-linecap="round"/>
      <path d="M288 270 q12 -6 26 2" stroke="#3d2a5e" stroke-width="4" fill="none" stroke-linecap="round"/>
    </g>
    <!-- cheeks -->
    <ellipse cx="196" cy="326" rx="14" ry="9" fill="#c77ab0" opacity=".55"/>
    <ellipse cx="316" cy="326" rx="14" ry="9" fill="#c77ab0" opacity=".55"/>
    <!-- smile -->
    <path d="M238 352 q18 12 36 0" stroke="#2e2035" stroke-width="4" fill="none" stroke-linecap="round"/>
    <!-- body -->
    <ellipse cx="256" cy="416" rx="80" ry="62" fill="url(#purpleFur)"/>
    <!-- belly -->
    <ellipse cx="256" cy="424" rx="52" ry="44" fill="#b996e6" opacity=".8"/>
    <!-- arms -->
    <ellipse cx="184" cy="408" rx="24" ry="38" transform="rotate(18 184 408)" fill="url(#purpleFur)"/>
    <ellipse cx="328" cy="408" rx="24" ry="38" transform="rotate(-18 328 408)" fill="url(#purpleFur)"/>
    <!-- paws -->
    <ellipse cx="176" cy="438" rx="16" ry="12" fill="#8a63cc"/>
    <ellipse cx="336" cy="438" rx="16" ry="12" fill="#8a63cc"/>
    <!-- feet -->
    <ellipse cx="228" cy="470" rx="22" ry="12" fill="#8a63cc"/>
    <ellipse cx="284" cy="470" rx="22" ry="12" fill="#8a63cc"/>
    <!-- claws -->
    <g fill="#e8dff5">
      <circle cx="212" cy="466" r="2.5"/><circle cx="220" cy="464" r="2.5"/><circle cx="228" cy="463" r="2.5"/>
      <circle cx="272" cy="464" r="2.5"/><circle cx="280" cy="463" r="2.5"/><circle cx="288" cy="466" r="2.5"/>
    </g>
  </g>

  <!-- ================= STONE CANDLE (on koala head) ================= -->
  <g id="candleGroup">
    <!-- candle glow on scene -->
    <ellipse cx="256" cy="150" rx="90" ry="70" fill="#ffb84d" opacity=".14" filter="url(#soft)"/>
    <!-- stone base -->
    <g>
      <rect x="226" y="176" width="60" height="30" rx="6" fill="url(#stone)"/>
      <rect x="222" y="166" width="68" height="16" rx="6" fill="#8b8b94"/>
      <!-- carved details -->
      <g stroke="#55555e" stroke-width="2" opacity=".7" fill="none">
        <path d="M232 196 h48"/><path d="M236 186 h40"/>
      </g>
      <!-- mossy speck -->
      <ellipse cx="238" cy="172" rx="6" ry="3" fill="#5e7a4a" opacity=".7"/>
      <ellipse cx="278" cy="178" rx="5" ry="2.5" fill="#5e7a4a" opacity=".5"/>
    </g>
    <!-- stone candle body -->
    <path d="M238 170 L242 96 q14 -12 28 0 L274 170 Z" fill="url(#stone)"/>
    <path d="M242 96 q14 -12 28 0 l1 8 q-15 -10 -30 0 Z" fill="#7d7d88"/>
    <!-- stone texture -->
    <g stroke="#5c5c66" stroke-width="1.5" opacity=".5" fill="none">
      <path d="M244 110 q12 6 24 0"/>
      <path d="M241 130 q14 8 30 0"/>
      <path d="M240 150 q16 7 32 0"/>
      <circle cx="250" cy="120" r="1.6" fill="#5c5c66"/>
      <circle cx="266" cy="140" r="1.6" fill="#5c5c66"/>
      <circle cx="254" cy="160" r="1.6" fill="#5c5c66"/>
    </g>
    <!-- highlight -->
    <path d="M246 165 L249 100 q6 -5 8 -2 L252 165 Z" fill="#b9b9c2" opacity=".5"/>
    <!-- melted drips -->
    <path d="M240 150 q-4 12 -1 20 q4 4 6 -2 q1 -10 -1 -18 Z" fill="#c8c8d0"/>
    <path d="M270 158 q5 10 2 18 q-3 5 -6 0 q-2 -9 0 -18 Z" fill="#b5b5bf"/>
    <!-- wick -->
    <line x1="256" y1="96" x2="256" y2="84" stroke="#3a2a1a" stroke-width="3" stroke-linecap="round"/>
    <!-- flame -->
    <g id="flame">
      <path d="M256 46 q14 16 12 30 q-2 14 -12 14 q-10 0 -12 -14 q-2 -14 12 -30 Z" fill="url(#flameG)"/>
      <path d="M256 58 q7 10 6 19 q-1 8 -6 8 q-5 0 -6 -8 q-1 -9 6 -19 Z" fill="#fff3c0"/>
      <ellipse cx="256" cy="88" rx="10" ry="4" fill="#ffcf7a" opacity=".35"/>
    </g>
  </g>
`;
  stage.appendChild(svg);

  // animate flame flicker
  const flame = svg.querySelector('#flame');
  let t = 0;
  function tick() {
    t += 0.08;
    const s = 1 + Math.sin(t * 2.3) * 0.06 + Math.sin(t * 5.1) * 0.03;
    flame.setAttribute('transform', `translate(0,${Math.sin(t * 3.7) * 1.5}) scale(${1 + Math.sin(t * 4) * 0.03} ${s})`);
    flame.setAttribute('transform-origin', '256 96');
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}