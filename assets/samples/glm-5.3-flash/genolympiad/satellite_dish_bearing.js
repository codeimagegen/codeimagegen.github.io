async function render(stage) {
  stage.style.width = '512px';
  stage.style.height = '512px';
  stage.innerHTML = `
  <svg width="512" height="512" viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#8fb8d8"/>
        <stop offset="70%" stop-color="#cfe3ef"/>
        <stop offset="100%" stop-color="#e8f1f6"/>
      </linearGradient>
      <linearGradient id="dishGrad" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#f4f6f8"/>
        <stop offset="55%" stop-color="#d9dde1"/>
        <stop offset="100%" stop-color="#aeb6bd"/>
      </linearGradient>
      <radialGradient id="sun" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#fff7d6"/>
        <stop offset="100%" stop-color="#fff7d6" stop-opacity="0"/>
      </radialGradient>
    </defs>

    <rect width="512" height="512" fill="url(#sky)"/>
    <circle cx="90" cy="80" r="55" fill="url(#sun)"/>
    <circle cx="90" cy="80" r="22" fill="#fff3c0"/>

    <!-- clouds -->
    <g fill="#ffffff" opacity="0.85">
      <ellipse cx="380" cy="90" rx="60" ry="16"/>
      <ellipse cx="420" cy="78" rx="40" ry="13"/>
      <ellipse cx="150" cy="150" rx="50" ry="12" opacity="0.7"/>
    </g>

    <!-- Berlin skyline -->
    <g fill="#9aa7b2">
      <rect x="40" y="300" width="34" height="70"/>
      <rect x="86" y="280" width="26" height="90"/>
      <rect x="140" y="310" width="40" height="60"/>
      <rect x="330" y="295" width="30" height="75"/>
      <rect x="372" y="315" width="46" height="55"/>
      <rect x="440" y="300" width="30" height="70"/>
    </g>
    <!-- TV tower -->
    <g>
      <path d="M250 180 L246 370 L258 370 Z" fill="#7d8892"/>
      <circle cx="252" cy="230" r="14" fill="#c9d2d8"/>
      <circle cx="252" cy="252" r="10" fill="#b3bdc4"/>
      <rect x="250" y="165" width="4" height="18" fill="#7d8892"/>
    </g>

    <!-- rooftop floor -->
    <rect x="0" y="370" width="512" height="142" fill="#6f6a63"/>
    <rect x="0" y="370" width="512" height="10" fill="#8a857c"/>
    <g stroke="#5f5a53" stroke-width="2" opacity="0.6">
      <line x1="0" y1="410" x2="512" y2="410"/>
      <line x1="0" y1="455" x2="512" y2="455"/>
      <line x1="120" y1="380" x2="110" y2="512"/>
      <line x1="300" y1="380" x2="310" y2="512"/>
      <line x1="430" y1="380" x2="440" y2="512"/>
    </g>

    <!-- dish assembly -->
    <g transform="translate(160,330)">
      <!-- mast -->
      <rect x="-5" y="-10" width="10" height="60" fill="#4a4f55"/>
      <rect x="-18" y="46" width="36" height="8" rx="3" fill="#3d4247"/>
      <!-- arm -->
      <line x1="0" y1="0" x2="38" y2="26" stroke="#4a4f55" stroke-width="7" stroke-linecap="round"/>
      <!-- LNB -->
      <g transform="translate(44,30) rotate(34)">
        <rect x="-6" y="-6" width="16" height="12" rx="3" fill="#2f3438"/>
      </g>
      <!-- dish face pointing south (down-right) -->
      <g transform="rotate(34)">
        <ellipse cx="0" cy="0" rx="20" ry="62" fill="url(#dishGrad)" stroke="#8d959c" stroke-width="3"/>
        <ellipse cx="-4" cy="0" rx="8" ry="52" fill="#eef1f3" opacity="0.7"/>
      </g>
      <!-- aim arrow: toward S -->
      <g transform="rotate(34)">
        <line x1="30" y1="0" x2="95" y2="0" stroke="#c0392b" stroke-width="7" stroke-linecap="round"/>
        <path d="M95 -11 L118 0 L95 11 Z" fill="#c0392b"/>
      </g>
    </g>

    <!-- compass rose -->
    <g transform="translate(400,430)">
      <circle r="62" fill="#f6f3ec" stroke="#5b4a3a" stroke-width="4"/>
      <circle r="52" fill="none" stroke="#5b4a3a" stroke-width="1.5"/>
      <!-- 8-point star -->
      <g stroke="#5b4a3a" stroke-width="1">
        <line x1="-52" y1="0" x2="52" y2="0"/>
        <line x1="0" y1="-52" x2="0" y2="52"/>
        <line x1="-37" y1="-37" x2="37" y2="37"/>
        <line x1="-37" y1="37" x2="37" y2="-37"/>
      </g>
      <g>
        <path d="M0,-50 L7,-8 L0,0 Z" fill="#c0392b"/>
        <path d="M0,-50 L-7,-8 L0,0 Z" fill="#8e2b20"/>
        <path d="M0,50 L7,8 L0,0 Z" fill="#3b3b3b"/>
        <path d="M0,50 L-7,8 L0,0 Z" fill="#222"/>
        <path d="M50,0 L8,7 L0,0 Z" fill="#3b3b3b"/>
        <path d="M50,0 L8,-7 L0,0 Z" fill="#222"/>
        <path d="M-50,0 L-8,7 L0,0 Z" fill="#3b3b3b"/>
        <path d="M-50,0 L-8,-7 L0,0 Z" fill="#222"/>
      </g>
      <g font-family="Georgia, serif" font-size="13" font-weight="bold" fill="#33302c" text-anchor="middle">
        <text x="0" y="-56" fill="#c0392b">N</text>
        <text x="44" y="-40" font-size="11">NE</text>
        <text x="60" y="5">E</text>
        <text x="44" y="48" font-size="11">SE</text>
        <text x="0" y="63">S</text>
        <text x="-44" y="48" font-size="11">SW</text>
        <text x="-60" y="5">W</text>
        <text x="-44" y="-40" font-size="11">NW</text>
      </g>
    </g>
  </svg>`;
}