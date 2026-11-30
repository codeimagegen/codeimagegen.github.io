async function render(stage) {
  stage.innerHTML = "";
  stage.style.position = "relative";
  stage.style.overflow = "hidden";
  stage.style.width = "512px";
  stage.style.height = "512px";

  const svg = `
<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512">
  <defs>
    <linearGradient id="wall" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#fbfbfa"/>
      <stop offset="0.7" stop-color="#f1efeb"/>
      <stop offset="1" stop-color="#e6e3dd"/>
    </linearGradient>
    <linearGradient id="sideWall" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#e9e7e2"/>
      <stop offset="1" stop-color="#f7f6f3"/>
    </linearGradient>
    <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#dfeaf2"/>
      <stop offset="1" stop-color="#f7fbff"/>
    </linearGradient>
    <linearGradient id="chrome" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#6d7174"/>
      <stop offset="0.25" stop-color="#f4f6f7"/>
      <stop offset="0.45" stop-color="#9aa0a4"/>
      <stop offset="0.7" stop-color="#ffffff"/>
      <stop offset="1" stop-color="#5b6063"/>
    </linearGradient>
    <linearGradient id="chromeV" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#ffffff"/>
      <stop offset="0.4" stop-color="#b9bec2"/>
      <stop offset="1" stop-color="#7d8386"/>
    </linearGradient>
    <linearGradient id="porcelain" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#d9dadb"/>
      <stop offset="0.2" stop-color="#ffffff"/>
      <stop offset="0.6" stop-color="#f6f6f5"/>
      <stop offset="1" stop-color="#cfd1d2"/>
    </linearGradient>
    <linearGradient id="tubRim" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#ffffff"/>
      <stop offset="1" stop-color="#e4e6e7"/>
    </linearGradient>
    <radialGradient id="water" cx="0.5" cy="0.4" r="0.6">
      <stop offset="0" stop-color="#ffffff"/>
      <stop offset="0.6" stop-color="#eef2f4"/>
      <stop offset="1" stop-color="#d4dbe0"/>
    </radialGradient>
    <linearGradient id="mirror" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#ffffff"/>
      <stop offset="0.5" stop-color="#d9e2e8"/>
      <stop offset="1" stop-color="#bfcbd3"/>
    </linearGradient>
    <linearGradient id="beam" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#ffffff" stop-opacity="0.75"/>
      <stop offset="1" stop-color="#ffffff" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="floorShade" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#000" stop-opacity="0.08"/>
      <stop offset="1" stop-color="#000" stop-opacity="0"/>
    </linearGradient>
    <pattern id="tiles" width="46" height="46" patternUnits="userSpaceOnUse">
      <rect width="46" height="46" fill="#c9ccce"/>
      <rect x="1" y="1" width="44" height="44" fill="#d8dadb"/>
      <rect x="1" y="1" width="21" height="21" fill="#cfd2d3"/>
      <rect x="24" y="24" width="21" height="21" fill="#cfd2d3"/>
    </pattern>
    <filter id="blur8" x="-50%" y="-50%" width="200%" height="200%">
      <feGaussianBlur stdDeviation="8"/>
    </filter>
    <filter id="blur3" x="-50%" y="-50%" width="200%" height="200%">
      <feGaussianBlur stdDeviation="3"/>
    </filter>
    <filter id="blur14" x="-50%" y="-50%" width="200%" height="200%">
      <feGaussianBlur stdDeviation="14"/>
    </filter>
  </defs>

  <!-- Back wall -->
  <rect x="0" y="0" width="512" height="330" fill="url(#wall)"/>
  <!-- Left side wall in perspective -->
  <polygon points="0,0 40,40 40,330 0,512 0,0" fill="url(#sideWall)" opacity="0.9"/>
  <!-- Ceiling hint -->
  <polygon points="0,0 512,0 472,40 40,40" fill="#ffffff" opacity="0.6"/>

  <!-- Window -->
  <rect x="58" y="62" width="150" height="140" fill="#ffffff" rx="2"/>
  <rect x="66" y="70" width="134" height="124" fill="url(#sky)"/>
  <line x1="133" y1="70" x2="133" y2="194" stroke="#ffffff" stroke-width="5"/>
  <line x1="66" y1="132" x2="200" y2="132" stroke="#ffffff" stroke-width="5"/>
  <ellipse cx="110" cy="105" rx="18" ry="9" fill="#ffffff" opacity="0.8" filter="url(#blur3)"/>
  <ellipse cx="165" cy="95" rx="22" ry="8" fill="#ffffff" opacity="0.7" filter="url(#blur3)"/>

  <!-- Sunlight beams -->
  <polygon points="66,194 200,194 300,330 60,330" fill="url(#beam)" opacity="0.55" filter="url(#blur8)"/>
  <polygon points="200,70 208,70 330,330 250,330" fill="#ffffff" opacity="0.12" filter="url(#blur8)"/>

  <!-- Minimalist wall art -->
  <rect x="236" y="110" width="66" height="84" fill="#ffffff" stroke="#d7d4cf" stroke-width="1"/>
  <rect x="246" y="120" width="46" height="64" fill="#efe9e1"/>
  <circle cx="269" cy="146" r="13" fill="#d8c9b6" opacity="0.85"/>
  <line x1="246" y1="176" x2="292" y2="176" stroke="#b9ab98" stroke-width="2"/>

  <!-- Mirror above sink -->
  <rect x="346" y="72" width="112" height="136" rx="56" fill="#ffffff" stroke="#e2e2e0" stroke-width="2"/>
  <rect x="354" y="80" width="96" height="120" rx="48" fill="url(#mirror)"/>
  <polygon points="372,80 396,80 340,200 320,200" fill="#ffffff" opacity="0.35"/>

  <!-- Baseboard -->
  <rect x="0" y="326" width="512" height="10" fill="#f8f8f7"/>
  <rect x="0" y="335" width="512" height="3" fill="#d9d8d5"/>

  <!-- Floor -->
  <rect x="0" y="338" width="512" height="174" fill="url(#tiles)"/>
  <rect x="0" y="338" width="512" height="174" fill="url(#floorShade)"/>

  <!-- Sunlight patch on floor -->
  <polygon points="120,338 330,338 360,420 60,430" fill="#ffffff" opacity="0.28" filter="url(#blur14)"/>

  <!-- Tub shadow -->
  <ellipse cx="170" cy="438" rx="150" ry="20" fill="#000" opacity="0.18" filter="url(#blur8)"/>

  <!-- Freestanding tub -->
  <path d="M 42 338 Q 42 418 110 428 L 230 428 Q 292 418 292 338 Z" fill="url(#porcelain)"/>
  <ellipse cx="167" cy="338" rx="125" ry="30" fill="url(#tubRim)" stroke="#d6d8d9" stroke-width="1"/>
  <ellipse cx="167" cy="340" rx="112" ry="23" fill="url(#water)"/>
  <ellipse cx="167" cy="342" rx="104" ry="18" fill="#dde6ea" opacity="0.6"/>
  <path d="M 60 350 Q 60 410 120 418" fill="none" stroke="#ffffff" stroke-width="5" opacity="0.7" filter="url(#blur3)"/>
  <!-- Tub feet -->
  <rect x="78" y="422" width="10" height="14" rx="2" fill="url(#chromeV)"/>
  <rect x="244" y="422" width="10" height="14" rx="2" fill="url(#chromeV)"/>
  <!-- Freestanding tub faucet -->
  <rect x="164" y="262" width="7" height="34" rx="3" fill="url(#chrome)"/>
  <path d="M 167 264 Q 167 248 152 252 L 150 256" fill="none" stroke="url(#chromeV)" stroke-width="6" stroke-linecap="round"/>
  <ellipse cx="167" cy="296" rx="7" ry="3" fill="url(#chromeV)"/>

  <!-- Pedestal sink shadow -->
  <ellipse cx="402" cy="438" rx="70" ry="12" fill="#000" opacity="0.15" filter="url(#blur8)"/>

  <!-- Pedestal sink -->
  <path d="M 384 330 L 378 430 Q 402 440 426 430 L 420 330 Z" fill="url(#porcelain)"/>
  <ellipse cx="402" cy="430" rx="30" ry="6" fill="#e6e7e8"/>
  <ellipse cx="402" cy="296" rx="62" ry="20" fill="url(#tubRim)" stroke="#d6d8d9" stroke-width="1"/>
  <ellipse cx="402" cy="298" rx="50" ry="13" fill="url(#water)"/>
  <ellipse cx="402" cy="300" rx="40" ry="8" fill="#e3e9ec" opacity="0.7"/>

  <!-- Sink faucet -->
  <rect x="398" y="246" width="8" height="26" rx="3" fill="url(#chrome)"/>
  <path d="M 402 248 Q 402 232 418 236" fill="none" stroke="url(#chromeV)" stroke-width="6" stroke-linecap="round"/>
  <rect x="384" y="268" width="4" height="10" rx="2" fill="url(#chromeV)"/>
  <rect x="416" y="268" width="4" height="10" rx="2" fill="url(#chromeV)"/>
  <circle cx="402" cy="248" r="5" fill="url(#chrome)"/>

  <!-- Subtle reflections of chrome highlights -->
  <ellipse cx="402" cy="290" rx="18" ry="3" fill="#ffffff" opacity="0.8" filter="url(#blur3)"/>

  <!-- Soft ambient vignette -->
  <rect x="0" y="0" width="512" height="512" fill="none" stroke="#000" stroke-opacity="0.05" stroke-width="20" filter="url(#blur8)"/>
</svg>`;

  stage.insertAdjacentHTML("beforeend", svg);
  return stage;
}