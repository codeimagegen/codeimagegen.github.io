async function render(stage) {
  await new Promise(r => requestAnimationFrame(r));
  stage.innerHTML = `
<svg width="512" height="512" viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg" style="display:block">
  <defs>
    <radialGradient id="bg" cx="50%" cy="32%" r="78%">
      <stop offset="0" stop-color="#ffffff"/>
      <stop offset=".55" stop-color="#ececf1"/>
      <stop offset="1" stop-color="#c7c7d0"/>
    </radialGradient>
    <linearGradient id="floor" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#dcdce2"/>
      <stop offset="1" stop-color="#b8b8c2"/>
    </linearGradient>
    <radialGradient id="vig" cx="50%" cy="45%" r="72%">
      <stop offset="0" stop-color="#000" stop-opacity="0"/>
      <stop offset=".72" stop-color="#000" stop-opacity="0"/>
      <stop offset="1" stop-color="#000" stop-opacity=".22"/>
    </radialGradient>
    <linearGradient id="boxFront" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#ffffff"/>
      <stop offset=".55" stop-color="#e9e9ee"/>
      <stop offset="1" stop-color="#cfcfd7"/>
    </linearGradient>
    <linearGradient id="boxSide" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#c9c9d1"/>
      <stop offset="1" stop-color="#a2a2ad"/>
    </linearGradient>
    <linearGradient id="blackBody" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#54545b"/>
      <stop offset=".42" stop-color="#17171b"/>
      <stop offset="1" stop-color="#000000"/>
    </linearGradient>
    <linearGradient id="blackHead" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#5b5b63"/>
      <stop offset=".45" stop-color="#141418"/>
      <stop offset="1" stop-color="#000000"/>
    </linearGradient>
    <filter id="blur6" x="-50%" y="-50%" width="200%" height="200%">
      <feGaussianBlur stdDeviation="6"/>
    </filter>
  </defs>

  <rect width="512" height="512" fill="url(#bg)"/>
  <rect y="360" width="512" height="152" fill="url(#floor)" opacity=".85"/>

  <ellipse cx="172" cy="439" rx="96" ry="18" fill="#000" opacity=".28" filter="url(#blur6)"/>
  <ellipse cx="379" cy="441" rx="112" ry="20" fill="#000" opacity=".25" filter="url(#blur6)"/>
  <ellipse cx="172" cy="435" rx="62" ry="7" fill="#fff" opacity=".12"/>
  <ellipse cx="379" cy="436" rx="78" ry="8" fill="#fff" opacity=".16"/>

  <g stroke-linejoin="round">
    <polygon points="450,100 478,82 478,407 450,425" fill="url(#boxSide)" stroke="#8f8f99" stroke-width="1.5"/>
    <polygon points="280,100 308,82 478,82 450,100" fill="#f4f4f7" stroke="#9a9aa4" stroke-width="1.5"/>
    <rect x="280" y="100" width="170" height="325" rx="4" fill="url(#boxFront)" stroke="#1d1d22" stroke-width="2"/>
    <rect x="288" y="108" width="154" height="309" fill="none" stroke="#111" stroke-width="1" opacity=".22"/>

    <text x="365" y="130" text-anchor="middle" font-family="Arial Black, Arial, sans-serif" font-size="21" font-weight="900" letter-spacing="1" fill="#111" textLength="150" lengthAdjust="spacingAndGlyphs">BE@RBRICK™</text>
    <text x="365" y="149" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="10.5" font-weight="700" letter-spacing="1.4" fill="#222" textLength="132" lengthAdjust="spacingAndGlyphs">15th Anniversary</text>

    <g fill="none" stroke="#111" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">
      <circle cx="337" cy="176" r="14"/>
      <circle cx="393" cy="176" r="14"/>
      <rect x="327" y="185" width="76" height="58" rx="10"/>
      <rect x="318" y="250" width="94" height="80" rx="8"/>
      <rect x="294" y="256" width="20" height="62" rx="9"/>
      <rect x="416" y="256" width="20" height="62" rx="9"/>
      <rect x="333" y="335" width="28" height="45" rx="8"/>
      <rect x="369" y="335" width="28" height="45" rx="8"/>
    </g>

    <text x="365" y="398" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="6.8" fill="#222" textLength="158" lengthAdjust="spacingAndGlyphs">Puckele Odes Buicking • Mealibs</text>
    <text x="365" y="412" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="6.8" fill="#222" textLength="158" lengthAdjust="spacingAndGlyphs">Cimenes de Baimares • Choff Morissy.</text>
  </g>

  <g stroke="#000" stroke-width="2">
    <rect x="132" y="348" width="34" height="82" rx="10" fill="url(#blackBody)"/>
    <rect x="174" y="348" width="34" height="82" rx="10" fill="url(#blackBody)"/>
    <rect x="90" y="248" width="30" height="94" rx="13" fill="url(#blackBody)"/>
    <rect x="220" y="248" width="30" height="94" rx="13" fill="url(#blackBody)"/>
    <rect x="150" y="218" width="40" height="28" fill="#050506"/>
    <rect x="118" y="238" width="104" height="118" rx="16" fill="url(#blackBody)"/>
    <circle cx="126" cy="132" r="21" fill="url(#blackHead)"/>
    <circle cx="214" cy="132" r="21" fill="url(#blackHead)"/>
    <rect x="112" y="126" width="116" height="102" rx="18" fill="url(#blackHead)"/>
  </g>

  <g fill="none" stroke="#fff" stroke-linecap="round">
    <path d="M124 141 q34 -20 82 -8" stroke-width="7" opacity=".34"/>
    <path d="M122 252 q-6 48 2 96" stroke-width="5" opacity=".18"/>
    <path d="M96 256 q-4 42 1 82" stroke-width="4" opacity=".14"/>
    <path d="M226 256 q4 42 -1 82" stroke-width="4" opacity=".14"/>
    <path d="M138 356 q-3 36 1 68" stroke-width="4" opacity=".12"/>
    <path d="M188 356 q3 36 -1 68" stroke-width="4" opacity=".12"/>
  </g>

  <g text-anchor="middle" fill="#f6f6f8" font-family="Arial, Helvetica, sans-serif">
    <text x="170" y="278" font-size="13" font-weight="900" letter-spacing=".5" textLength="92" lengthAdjust="spacingAndGlyphs">BE@RBRICK™</text>
    <text x="170" y="294" font-size="8.5" font-weight="700" textLength="88" lengthAdjust="spacingAndGlyphs">15th Anniversary</text>
    <text x="170" y="313" font-size="4.7" opacity=".78" textLength="98" lengthAdjust="spacingAndGlyphs">Puckele Odes Buicking • Mealibs</text>
    <text x="170" y="326" font-size="4.7" opacity=".78" textLength="98" lengthAdjust="spacingAndGlyphs">Cimenes de Baimares • Choff Morissy.</text>
  </g>

  <rect width="512" height="512" fill="url(#vig)" pointer-events="none"/>
</svg>`;
}