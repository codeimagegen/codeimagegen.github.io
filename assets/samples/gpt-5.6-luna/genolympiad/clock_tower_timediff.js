async function render(stage) {
  stage.innerHTML = `
  <svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512" role="img" aria-label="Travel poster showing London and Tokyo clock towers">
    <defs>
      <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#dcecf0"/>
        <stop offset=".58" stop-color="#f5d9b7"/>
        <stop offset="1" stop-color="#eab18f"/>
      </linearGradient>
      <linearGradient id="stone" x1="0" y1="0" x2="1" y2="0">
        <stop stop-color="#7d4b39"/>
        <stop offset=".22" stop-color="#b87350"/>
        <stop offset=".5" stop-color="#d18b61"/>
        <stop offset=".78" stop-color="#a86047"/>
        <stop offset="1" stop-color="#704031"/>
      </linearGradient>
      <linearGradient id="stoneLight" x1="0" y1="0" x2="0" y2="1">
        <stop stop-color="#e3a06f"/>
        <stop offset="1" stop-color="#9d5945"/>
      </linearGradient>
      <radialGradient id="dial">
        <stop offset="0" stop-color="#fffdf2"/>
        <stop offset=".78" stop-color="#faf0d4"/>
        <stop offset="1" stop-color="#d2a77d"/>
      </radialGradient>
      <linearGradient id="roof" x1="0" y1="0" x2="0" y2="1">
        <stop stop-color="#314b51"/>
        <stop offset="1" stop-color="#172d34"/>
      </linearGradient>
      <filter id="shadow" x="-30%" y="-30%" width="160%" height="170%">
        <feDropShadow dx="0" dy="7" stdDeviation="6" flood-color="#532f32" flood-opacity=".3"/>
      </filter>
      <filter id="soft">
        <feGaussianBlur stdDeviation="1.8"/>
      </filter>
      <pattern id="grain" width="31" height="31" patternUnits="userSpaceOnUse">
        <circle cx="3" cy="5" r=".7" fill="#70433b" opacity=".13"/>
        <circle cx="19" cy="12" r=".55" fill="#70433b" opacity=".1"/>
        <circle cx="27" cy="27" r=".8" fill="#fff" opacity=".12"/>
        <path d="M5 23l3-1M14 3l2 1M24 16l2-1" stroke="#70433b" stroke-width=".5" opacity=".1"/>
      </pattern>
      <g id="clockTicks">
        <line x1="0" y1="-64" x2="0" y2="-55" stroke="#3c3a37" stroke-width="2.8" stroke-linecap="round"/>
        <line x1="32" y1="-55.4" x2="27.4" y2="-47.4" stroke="#3c3a37" stroke-width="2.2"/>
        <line x1="55.4" y1="-32" x2="47.4" y2="-27.4" stroke="#3c3a37" stroke-width="2.2"/>
        <line x1="64" y1="0" x2="55" y2="0" stroke="#3c3a37" stroke-width="2.8"/>
        <line x1="55.4" y1="32" x2="47.4" y2="27.4" stroke="#3c3a37" stroke-width="2.2"/>
        <line x1="32" y1="55.4" x2="27.4" y2="47.4" stroke="#3c3a37" stroke-width="2.2"/>
        <line x1="0" y1="64" x2="0" y2="55" stroke="#3c3a37" stroke-width="2.8"/>
        <line x1="-32" y1="55.4" x2="-27.4" y2="47.4" stroke="#3c3a37" stroke-width="2.2"/>
        <line x1="-55.4" y1="32" x2="-47.4" y2="27.4" stroke="#3c3a37" stroke-width="2.2"/>
        <line x1="-64" y1="0" x2="-55" y2="0" stroke="#3c3a37" stroke-width="2.8"/>
        <line x1="-55.4" y1="-32" x2="-47.4" y2="-27.4" stroke="#3c3a37" stroke-width="2.2"/>
        <line x1="-32" y1="-55.4" x2="-27.4" y2="-47.4" stroke="#3c3a37" stroke-width="2.2"/>
      </g>
      <g id="towerBody">
        <rect x="-61" y="0" width="122" height="257" rx="3" fill="url(#stone)" stroke="#643b35" stroke-width="2"/>
        <path d="M-61 22h122M-61 78h122M-61 134h122M-61 190h122" stroke="#693e38" stroke-width="2" opacity=".7"/>
        <path d="M-48 0v257M-20 0v257M20 0v257M48 0v257" stroke="#f0b17c" stroke-width="2" opacity=".2"/>
        <rect x="-55" y="0" width="110" height="257" fill="url(#grain)" opacity=".7"/>
        <path d="M-72 257h144l-8 14H-64z" fill="#6c4036"/>
        <path d="M-77 271h154v9H-77z" fill="#3c3332"/>
        <g fill="#513b3b" stroke="#edb07e" stroke-width="2">
          <path d="M-42 37h26v34h-26z"/><path d="M16 37h26v34H16z"/>
          <path d="M-42 92h26v34h-26z"/><path d="M16 92h26v34H16z"/>
          <path d="M-42 148h26v34h-26z"/><path d="M16 148h26v34H16z"/>
          <path d="M-42 204h26v34h-26z"/><path d="M16 204h26v34H16z"/>
        </g>
        <path d="M-7 0h14v257H-7z" fill="#f0b07d" opacity=".16"/>
      </g>
    </defs>

    <rect width="512" height="512" fill="url(#sky)"/>
    <circle cx="253" cy="119" r="84" fill="#fff4d0" opacity=".28" filter="url(#soft)"/>
    <path d="M0 356 Q90 330 166 355T320 348T512 350V512H0Z" fill="#c27861" opacity=".22"/>
    <path d="M0 405 Q100 375 210 407T400 394T512 401V512H0Z" fill="#8b5660" opacity=".3"/>

    <g transform="translate(145 145)" filter="url(#shadow)">
      <use href="#towerBody"/>
      <path d="M-73 8L0-58 73 8Z" fill="url(#roof)" stroke="#23383c" stroke-width="3"/>
      <path d="M-58 7L0-41 58 7" fill="none" stroke="#729093" stroke-width="3" opacity=".65"/>
      <path d="M-4-54h8v-25h-8z" fill="#263e43"/>
      <path d="M0-83l-8 12h16z" fill="#263e43"/>
      <circle cx="0" cy="-84" r="3" fill="#e8b36f"/>
      <g transform="translate(0 95)">
        <circle r="82" fill="#54372f" opacity=".5"/>
        <circle r="77" fill="url(#dial)" stroke="#f7d5a5" stroke-width="5"/>
        <circle r="70" fill="none" stroke="#8d5b49" stroke-width="2"/>
        <use href="#clockTicks"/>
        <g fill="#383432" font-family="Georgia,serif" font-size="14" text-anchor="middle" dominant-baseline="middle" font-weight="bold">
          <text x="0" y="-47">12</text><text x="24" y="-41">1</text><text x="42" y="-23">2</text>
          <text x="48" y="0">3</text><text x="42" y="24">4</text><text x="24" y="42">5</text>
          <text x="0" y="48">6</text><text x="-24" y="42">7</text><text x="-42" y="24">8</text>
          <text x="-48" y="0">9</text><text x="-42" y="-23">10</text><text x="-24" y="-41">11</text>
        </g>
        <path d="M0 5V-39" stroke="#292c2e" stroke-width="5" stroke-linecap="round"/>
        <path d="M0 2L40 0" stroke="#292c2e" stroke-width="3.5" stroke-linecap="round"/>
        <circle r="6" fill="#bd724e" stroke="#392e2d" stroke-width="2"/>
        <circle r="2" fill="#f6d7a6"/>
      </g>
      <rect x="-60" y="281" width="120" height="8" fill="#db9368"/>
    </g>

    <g transform="translate(367 145)" filter="url(#shadow)">
      <use href="#towerBody"/>
      <path d="M-73 8L0-58 73 8Z" fill="url(#roof)" stroke="#23383c" stroke-width="3"/>
      <path d="M-58 7L0-41 58 7" fill="none" stroke="#729093" stroke-width="3" opacity=".65"/>
      <path d="M-4-54h8v-25h-8z" fill="#263e43"/>
      <path d="M0-83l-8 12h16z" fill="#263e43"/>
      <circle cx="0" cy="-84" r="3" fill="#e8b36f"/>
      <g transform="translate(0 95)">
        <circle r="82" fill="#54372f" opacity=".5"/>
        <circle r="77" fill="url(#dial)" stroke="#f7d5a5" stroke-width="5"/>
        <circle r="70" fill="none" stroke="#8d5b49" stroke-width="2"/>
        <use href="#clockTicks"/>
        <g fill="#383432" font-family="Georgia,serif" font-size="14" text-anchor="middle" dominant-baseline="middle" font-weight="bold">
          <text x="0" y="-47">12</text><text x="24" y="-41">1</text><text x="42" y="-23">2</text>
          <text x="48" y="0">3</text><text x="42" y="24">4</text><text x="24" y="42">5</text>
          <text x="0" y="48">6</text><text x="-24" y="42">7</text><text x="-42" y="24">8</text>
          <text x="-48" y="0">9</text><text x="-42" y="-23">10</text><text x="-24" y="-41">11</text>
        </g>
        <path d="M0 0V-40" stroke="#292c2e" stroke-width="5" stroke-linecap="round"/>
        <path d="M0 0V-51" stroke="#292c2e" stroke-width="3.5" stroke-linecap="round"/>
        <circle r="6" fill="#bd724e" stroke="#392e2d" stroke-width="2"/>
        <circle r="2" fill="#f6d7a6"/>
      </g>
      <rect x="-60" y="281" width="120" height="8" fill="#db9368"/>
    </g>

    <g text-anchor="middle" font-family="Arial,Helvetica,sans-serif" fill="#263d43">
      <text x="145" y="454" font-size="25" font-weight="800" letter-spacing="5">LONDON</text>
      <text x="367" y="454" font-size="25" font-weight="800" letter-spacing="4">TOKYO</text>
      <path d="M77 467h136M299 467h136" stroke="#c16c55" stroke-width="3"/>
      <text x="256" y="492" font-size="10" letter-spacing="3" fill="#704b4a">TWO CITIES · ONE MOMENT</text>
    </g>
    <rect width="512" height="512" fill="url(#grain)" opacity=".38" pointer-events="none"/>
  </svg>`;
}