async function render(stage) {
  stage.innerHTML = `
  <svg viewBox="0 0 512 512" width="512" height="512" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Two clock towers reading London 3 o'clock and Tokyo 12 o'clock">
    <defs>
      <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#eaf4f4"/>
        <stop offset=".62" stop-color="#dce8e5"/>
        <stop offset="1" stop-color="#c8d7d3"/>
      </linearGradient>
      <linearGradient id="stone" x1="0" y1="0" x2="1" y2="1">
        <stop stop-color="#fffdf6"/>
        <stop offset=".55" stop-color="#f4eee1"/>
        <stop offset="1" stop-color="#d7cec0"/>
      </linearGradient>
      <linearGradient id="darkStone" x1="0" y1="0" x2="0" y2="1">
        <stop stop-color="#516367"/>
        <stop offset="1" stop-color="#26383e"/>
      </linearGradient>
      <radialGradient id="face" cx=".42" cy=".35" r=".7">
        <stop stop-color="#fffef9"/>
        <stop offset=".75" stop-color="#f5f0e4"/>
        <stop offset="1" stop-color="#d9d3c5"/>
      </radialGradient>
      <filter id="shadow" x="-30%" y="-30%" width="160%" height="170%">
        <feDropShadow dx="2.5" dy="3.5" stdDeviation="2.2" flood-color="#46514f" flood-opacity=".28"/>
      </filter>
      <filter id="soft" x="-20%" y="-20%" width="140%" height="150%">
        <feDropShadow dx="0" dy="2" stdDeviation="1.6" flood-color="#50615f" flood-opacity=".22"/>
      </filter>
      <pattern id="brick" width="36" height="17" patternUnits="userSpaceOnUse">
        <rect width="36" height="17" fill="transparent"/>
        <path d="M0 16.5H36M3.5 0V8.5M17.5 0V8.5M31.5 0V8.5" stroke="#c8bfb1" stroke-opacity=".19" stroke-width=".65"/>
      </pattern>
    </defs>

    <rect width="512" height="512" fill="url(#bg)"/>
    <circle cx="57" cy="80" r="70" fill="#fff" opacity=".20"/>
    <circle cx="463" cy="100" r="83" fill="#f8fbf7" opacity=".35"/>
    <path d="M0 370 Q92 338 184 368 T364 361 T512 373 V512H0Z" fill="#c7d4d0" opacity=".62"/>
    <path d="M0 404 Q95 381 190 404 T382 399 T512 407" fill="none" stroke="#a9bdba" stroke-width="2" opacity=".38"/>
    <path d="M0 430 Q100 412 203 431 T405 426 T512 434" fill="none" stroke="#a9bdba" stroke-width="1" opacity=".35"/>

    <!-- London tower -->
    <g filter="url(#shadow)">
      <path d="M42 254H173L168 414H48Z" fill="url(#stone)" stroke="#6d746f" stroke-width="1.2"/>
      <path d="M42 254H173V273H42Z" fill="url(#darkStone)"/>
      <path d="M42 254H173" stroke="#eff7f2" stroke-width="3"/>
      <path d="M42 275H173V414H48Z" fill="url(#brick)" opacity=".82"/>
      <path d="M48 289H48V407H48M167 289H167V407H167" stroke="#a69e92" stroke-width="1"/>
      <path d="M57 285L160 285" stroke="#fff" stroke-opacity=".56"/>
      <path d="M56 407H162" stroke="#b3aa9d"/>
      <path d="M38 257H177L167 230H48Z" fill="url(#stone)" stroke="#6d746f" stroke-width="1.2"/>
      <path d="M42 231H173L164 215H51Z" fill="url(#darkStone)"/>
      <path d="M51 214H164L158 195H57Z" fill="url(#stone)" stroke="#6d746f" stroke-width="1.1"/>
      <path d="M62 194L62 153M144 194L144 153" stroke="#7c8580" stroke-width="3"/>
      <path d="M54 152H152V141H54Z" fill="url(#darkStone)"/>
      <path d="M61 142L61 121H145V142Z" fill="url(#stone)" stroke="#6d746f" stroke-width="1.2"/>
      <path d="M70 121L70 105H136V121Z" fill="url(#darkStone)"/>
      <path d="M93 105V91" stroke="#6d746f" stroke-width="3"/>
      <path d="M83 92L93 99L103 92" fill="url(#stone)"/>
      <path d="M67 111H129" stroke="#fff" stroke-opacity=".52" stroke-width="2"/>
      <path d="M65 161H141M65 178H141" stroke="#c8c0b4" stroke-width="1" opacity=".55"/>
      <rect x="98" y="203" width="13" height="62" rx="6.5" fill="#fffaf0" opacity=".72"/>
      <text x="104.5" y="226" text-anchor="middle" font-family="Georgia, serif" font-size="8" fill="#65706b">LONDON</text>
    </g>

    <!-- London clock -->
    <g transform="translate(107 238)" filter="url(#soft)">
      <circle r="62" fill="#6f7a77" opacity=".4"/>
      <circle r="60" fill="url(#stone)" stroke="#5f6966" stroke-width="2"/>
      <circle r="53.5" fill="url(#face)" stroke="#b8b3a9" stroke-width="1.5"/>
      <circle r="47.5" fill="none" stroke="#d5cfc1" stroke-width="1"/>
      <text font-family="Georgia, 'Times New Roman', serif" font-size="10.5" text-anchor="middle" fill="#394545">
        <tspan x="0" y="-42">12</tspan>
        <tspan x="26" y="-24" text-anchor="start">1</tspan>
        <tspan x="46" y="0" text-anchor="middle">2</tspan>
        <tspan x="26" y="23" text-anchor="start">4</tspan>
        <tspan x="0" y="42">6</tspan>
        <tspan x="-26" y="23" text-anchor="end">8</tspan>
        <tspan x="-46" y="0" text-anchor="middle">10</tspan>
        <tspan x="-26" y="-24" text-anchor="end">11</tspan>
      </text>
      <g font-family="Georgia, serif" font-size="5.5" text-anchor="middle">
        <path d="M0-56V-45M-49-41H-38M49-41H38M-49 41H-38M49 41H38M-49 45H-38M49 45H38"/>
        <path d="M-36-30L-29-28M29-28H36M-29 28L-36 30M29 30H36"/>
      </g>
      <line x1="0" y1="0" x2="1" y2="-26.5" stroke="#263536" stroke-width="4" stroke-linecap="round"/>
      <line x1="0" y1="0" x2="27" y2="0" stroke="#263536" stroke-width="5.2" stroke-linecap="round"/>
      <line x1="0" y1="0" x2="27" y2="0" stroke="#d85042" stroke-width="1" stroke-linecap="round"/>
      <circle r="4.7" fill="#4b5552" stroke="#f7f4ea" stroke-width="1"/>
      <path d="M-48-18A54 54 0 0 1-38 24" fill="none" stroke="#fff" stroke-width="3" opacity=".3"/>
    </g>

    <!-- Tokyo tower -->
    <g filter="url(#shadow)">
      <path d="M187 256H330L325 424H193Z" fill="url(#stone)" stroke="#6d746f" stroke-width="1.2"/>
      <path d="M187 256H330V275H187Z" fill="url(#darkStone)"/>
      <path d="M187 256H330" stroke="#eff7f2" stroke-width="3"/>
      <path d="M193 275H325V424H193Z" fill="url(#brick)" opacity=".82"/>
      <path d="M193 289H325V423H193Z" fill="none" stroke="#a79f93" stroke-width="1"/>
      <path d="M199 289H199V416H199M319 289H319V416H319" stroke="#a59d90"/>
      <path d="M199 416H319" stroke="#b3aa9d"/>
      <path d="M184 257H333L323 230H194Z" fill="url(#stone)" stroke="#6d746f" stroke-width="1.2"/>
      <path d="M191 230H326L318 214H200Z" fill="url(#darkStone)"/>
      <path d="M201 214H316L309 195H209Z" fill="url(#stone)" stroke="#6d746f" stroke-width="1.1"/>
      <path d="M211 194L211 153M294 194L294 153" stroke="#7c8580" stroke-width="3"/>
      <path d="M203 152H302V141H203Z" fill="url(#darkStone)"/>
      <path d="M210 142H305V121H210Z" fill="url(#stone)" stroke="#6d746f" stroke-width="1.2"/>
      <path d="M220 121L220 105H285V121Z" fill="url(#darkStone)"/>
      <path d="M242.5 105V91" stroke="#6d746f" stroke-width="3"/>
      <path d="M232 92L242.5 99L253 92" fill="url(#stone)"/>
      <path d="M213 111H287" stroke="#fff" stroke-opacity=".52" stroke-width="2"/>
      <path d="M212 161H288M212 178H288" stroke="#c8c0b4" stroke-width="1" opacity=".55"/>
      <rect x="247" y="203" width="13" height="62" rx="6.5" fill="#fffaf0" opacity=".72"/>
      <text x="253.5" y="226" text-anchor="middle" font-family="Georgia, serif" font-size="8" fill="#65706b">TOKYO</text>
    </g>

    <!-- Tokyo clock -->
    <g transform="translate(258 238)" filter="url(#soft)">
      <circle r="62" fill="#6f7a77" opacity=".4"/>
      <circle r="60" fill="url(#stone)" stroke="#5f6966" stroke-width="2"/>
      <circle r="53.5" fill="url(#face)" stroke="#b8b3a9" stroke-width="1.5"/>
      <circle r="47.5" fill="none" stroke="#d5cfc1" stroke-width="1"/>
      <text font-family="Georgia, 'Times New Roman', serif" font-size="10.5" text-anchor="middle" fill="#394545">
        <tspan x="0" y="-42">12</tspan>
        <tspan x="26" y="-24" text-anchor="start">1</tspan>
        <tspan x="46" y="0" text-anchor="middle">2</tspan>
        <tspan x="26" y="23" text-anchor="start">4</tspan>
        <tspan x="0" y="42">6</tspan>
        <tspan x="-26" y="23" text-anchor="end">8</tspan>
        <tspan x="-46" y="0" text-anchor="middle">10</tspan>
        <tspan x="-26" y="-24" text-anchor="end">11</tspan>
      </text>
      <g font-family="Georgia, serif" font-size="5.5" text-anchor="middle">
        <path d="M0-56V-45M-49-41H-38M49-41H38M-49 41H-38M49 41H38M-49 45H-38M49 45H38"/>
        <path d="M-36-30L-29-28M29-28H36M-29 28L-36 30M29 30H36"/>
      </g>
      <line x1="0" y1="0" x2="-27" y2="0" stroke="#263536" stroke-width="5.2" stroke-linecap="round"/>
      <line x1="0" y1="0" x2="-1" y2="-26.5" stroke="#263536" stroke-width="4" stroke-linecap="round"/>
      <line x1="0" y1="0" x2="-27" y2="0" stroke="#d85042" stroke-width="1" stroke-linecap="round"/>
      <circle r="4.7" fill="#4b5552" stroke="#f7f4ea" stroke-width="1"/>
      <path d="M-48-18A54 54 0 0 1-38 24" fill="none" stroke="#fff" stroke-width="3" opacity=".3"/>
    </g>

    <g fill="#687470" opacity=".8">
      <path d="M11 468H163V484H11Z"/>
      <path d="M349 468H497V484H349Z"/>
      <text x="86" y="480" text-anchor="middle" font-family="Arial, sans-serif" font-size="11" font-weight="700" letter-spacing="3">LONDON</text>
      <text x="423" y="480" text-anchor="middle" font-family="Arial, sans-serif" font-size="11" font-weight="700" letter-spacing="3">TOKYO</text>
    </g>
    <path d="M0 493H512" stroke="#768481" stroke-width="1" opacity=".35"/>
    <text x="256" y="509" text-anchor="middle" font-family="Arial, sans-serif" font-size="9" letter-spacing="2.4" fill="#64726f" opacity=".7">WORLD TIME • THE SAME MOMENT</text>
  </svg>`;
}