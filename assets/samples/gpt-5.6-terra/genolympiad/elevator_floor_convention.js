```javascript
async function render(stage) {
  stage.innerHTML = `
    <svg viewBox="0 0 512 512" width="512" height="512" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="United States elevator button panel with floors 1 through 12 and 14 through 16">
      <defs>
        <linearGradient id="wall" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#d9d8d5"/>
          <stop offset=".32" stop-color="#f3f2ee"/>
          <stop offset=".68" stop-color="#c8c8c5"/>
          <stop offset="1" stop-color="#e6e4df"/>
        </linearGradient>
        <linearGradient id="steel" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stop-color="#4d5357"/>
          <stop offset=".055" stop-color="#bfc5c5"/>
          <stop offset=".13" stop-color="#6e7477"/>
          <stop offset=".21" stop-color="#eef1ef"/>
          <stop offset=".43" stop-color="#81898b"/>
          <stop offset=".53" stop-color="#f9fbf8"/>
          <stop offset=".72" stop-color="#777f81"/>
          <stop offset=".86" stop-color="#d4d9d8"/>
          <stop offset="1" stop-color="#40484c"/>
        </linearGradient>
        <linearGradient id="innerSteel" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#9ca3a4"/>
          <stop offset=".04" stop-color="#dfe3e0"/>
          <stop offset=".13" stop-color="#747c7e"/>
          <stop offset=".5" stop-color="#c7ccca"/>
          <stop offset=".83" stop-color="#71797b"/>
          <stop offset="1" stop-color="#dce0dd"/>
        </linearGradient>
        <radialGradient id="button" cx=".33" cy=".24" r=".8">
          <stop offset="0" stop-color="#ffffff"/>
          <stop offset=".22" stop-color="#f3f3ef"/>
          <stop offset=".58" stop-color="#a9afb0"/>
          <stop offset=".82" stop-color="#646b6e"/>
          <stop offset="1" stop-color="#252b2d"/>
        </radialGradient>
        <radialGradient id="buttonCenter" cx=".38" cy=".26" r=".75">
          <stop offset="0" stop-color="#fbfbf7"/>
          <stop offset=".52" stop-color="#e5e7e3"/>
          <stop offset=".8" stop-color="#a4abad"/>
          <stop offset="1" stop-color="#5d6668"/>
        </radialGradient>
        <filter id="shadow" x="-30%" y="-30%" width="160%" height="170%">
          <feGaussianBlur in="SourceAlpha" stdDeviation="8"/>
          <feOffset dx="5" dy="8" result="o"/>
          <feComponentTransfer><feFuncA type="linear" slope=".42"/></feComponentTransfer>
          <feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
        <filter id="smallShadow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur in="SourceAlpha" stdDeviation="1.8"/>
          <feOffset dx="1.5" dy="2" result="b"/>
          <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
        <pattern id="grain" width="5" height="5" patternUnits="userSpaceOnUse">
          <path d="M0 1h5M0 4h5" stroke="#fff" stroke-opacity=".18" stroke-width=".45"/>
          <path d="M1 0v5M4 0v5" stroke="#263237" stroke-opacity=".12" stroke-width=".35"/>
        </pattern>
      </defs>

      <rect width="512" height="512" fill="url(#wall)"/>
      <path d="M0 25C123 10 381 19 512 0V512H0Z" fill="#fff" opacity=".13"/>
      <path d="M21 0V512M492 0V512" stroke="#787d7d" stroke-opacity=".25" stroke-width="2"/>

      <g filter="url(#shadow)">
        <rect x="126" y="-19" width="260" height="551" rx="12" fill="#252b2d"/>
        <rect x="132" y="-14" width="248" height="540" rx="9" fill="url(#steel)" stroke="#101516" stroke-width="2"/>
        <rect x="141" y="-5" width="230" height="522" rx="5" fill="url(#innerSteel)" stroke="#e6e9e6" stroke-width="1"/>
        <rect x="145" y="-2" width="222" height="516" rx="4" fill="url(#grain)" opacity=".45"/>
        <path d="M148 2V509" stroke="#fff" stroke-opacity=".45" stroke-width="2"/>
        <path d="M363 2V509" stroke="#182123" stroke-opacity=".43" stroke-width="2"/>
      </g>

      <g fill="#555d5e" stroke="#e8ebea" stroke-width="1.2">
        <circle cx="155" cy="23" r="7"/><circle cx="357" cy="23" r="7"/>
        <circle cx="155" cy="488" r="7"/><circle cx="357" cy="488" r="7"/>
      </g>
      <g fill="#202729">
        <path d="M151 20h8v2h-8zM154 17h2v8h-2z"/>
        <path d="M353 20h8v2h-8zM356 17h2v8h-2z"/>
        <path d="M151 485h8v2h-8zM154 482h2v8h-2z"/>
        <path d="M353 485h8v2h-8zM356 482h2v8h-2z"/>
      </g>

      <rect x="171" y="35" width="170" height="33" rx="3" fill="#252c2e" stroke="#f0f1eb" stroke-opacity=".55"/>
      <rect x="175" y="39" width="162" height="25" rx="1.5" fill="#0c1212"/>
      <text x="256" y="56.5" text-anchor="middle" fill="#ecefde" font-family="Arial, Helvetica, sans-serif" font-size="15" font-weight="600" letter-spacing="1.5">UNITED STATES</text>

      <g font-family="Arial, Helvetica, sans-serif" text-anchor="middle" font-weight="700" fill="#151b1d">
        <g transform="translate(256 89)" filter="url(#smallShadow)"><circle r="17.7" fill="url(#button)"/><circle r="13.9" fill="url(#buttonCenter)" stroke="#f9faf6" stroke-opacity=".6"/><text y="5.3" font-size="15">16</text></g>
        <g transform="translate(256 116)" filter="url(#smallShadow)"><circle r="17.7" fill="url(#button)"/><circle r="13.9" fill="url(#buttonCenter)" stroke="#f9faf6" stroke-opacity=".6"/><text y="5.3" font-size="15">15</text></g>
        <g transform="translate(256 143)" filter="url(#smallShadow)"><circle r="17.7" fill="url(#button)"/><circle r="13.9" fill="url(#buttonCenter)" stroke="#f9faf6" stroke-opacity=".6"/><text y="5.3" font-size="15">14</text></g>
        <g transform="translate(256 170)" filter="url(#smallShadow)"><circle r="17.7" fill="url(#button)"/><circle r="13.9" fill="url(#buttonCenter)" stroke="#f9faf6" stroke-opacity=".6"/><text y="5.3" font-size="15">12</text></g>
        <g transform="translate(256 197)" filter="url(#smallShadow)"><circle r="17.7" fill="url(#button)"/><circle r="13.9" fill="url(#buttonCenter)" stroke="#f9faf6" stroke-opacity=".6"/><text y="5.3" font-size="15">11</text></g>
        <g transform="translate(256 224)" filter="url(#smallShadow)"><circle r="17.7" fill="url(#button)"/><circle r="13.9" fill="url(#buttonCenter)" stroke="#f9faf6" stroke-opacity=".6"/><text y="5.3" font-size="15">10</text></g>
        <g transform="translate(256 251)" filter="url(#smallShadow)"><circle r="17.7" fill="url(#button)"/><circle r="13.9" fill="url(#buttonCenter)" stroke="#f9faf6" stroke-opacity=".6"/><text y="5.3" font-size="15">9</text></g>
        <g transform="translate(256 278)" filter="url(#smallShadow)"><circle r="17.7" fill="url(#button)"/><circle r="13.9" fill="url(#buttonCenter)" stroke="#f9faf6" stroke-opacity=".6"/><text y="5.3" font-size="15">8</text></g>
        <g transform="translate(256 305)" filter="url(#smallShadow)"><circle r="17.7" fill="url(#button)"/><circle r="13.9" fill="url(#buttonCenter)" stroke="#f9faf6" stroke-opacity=".6"/><text y="5.3" font-size="15">7</text></g>
        <g transform="translate(256 332)" filter="url(#smallShadow)"><circle r="17.7" fill="url(#button)"/><circle r="13.9" fill="url(#buttonCenter)" stroke="#f9faf6" stroke-opacity=".6"/><text y="5.3" font-size="15">6</text></g>
        <g transform="translate(256 359)" filter="url(#smallShadow)"><circle r="17.7" fill="url(#button)"/><circle r="13.9" fill="url(#buttonCenter)" stroke="#f9faf6" stroke-opacity=".6"/><text y="5.3" font-size="15">5</text></g>
        <g transform="translate(256 386)" filter="url(#smallShadow)"><circle r="17.7" fill="url(#button)"/><circle r="13.9" fill="url(#buttonCenter)" stroke="#f9faf6" stroke-opacity=".6"/><text y="5.3" font-size="15">4</text></g>
        <g transform="translate(256 413)" filter="url(#smallShadow)"><circle r="17.7" fill="url(#button)"/><circle r="13.9" fill="url(#buttonCenter)" stroke="#f9faf6" stroke-opacity=".6"/><text y="5.3" font-size="15">3</text></g>
        <g transform="translate(256 440)" filter="url(#smallShadow)"><circle r="17.7" fill="url(#button)"/><circle r="13.9" fill="url(#buttonCenter)" stroke="#f9faf6" stroke-opacity=".6"/><text y="5.3" font-size="15">2</text></g>
        <g transform="translate(256 467)" filter="url(#smallShadow)"><circle r="17.7" fill="url(#button)"/><circle r="13.9" fill="url(#buttonCenter)" stroke="#f9faf6" stroke-opacity=".6"/><text y="5.3" font-size="15">1</text></g>
      </g>

      <path d="M181 77H331" stroke="#fff" stroke-opacity=".35"/>
      <path d="M177 480H335" stroke="#202829" stroke-opacity=".45"/>
    </svg>
  `;
}
```