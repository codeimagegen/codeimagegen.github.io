async function render(stage) {
  stage.replaceChildren();

  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", "0 0 512 512");
  svg.setAttribute("width", "512");
  svg.setAttribute("height", "512");
  svg.setAttribute("role", "img");
  svg.setAttribute("aria-label", "Five green bears gathered beneath a silver bicycle surrounded by seven guitars");

  svg.innerHTML = `
  <defs>
    <linearGradient id="sky" x2="0" y2="1">
      <stop stop-color="#dce8ed"/>
      <stop offset=".72" stop-color="#edf0e8"/>
      <stop offset="1" stop-color="#cdd0c5"/>
    </linearGradient>
    <linearGradient id="floor" x2="0" y2="1">
      <stop stop-color="#b7b5aa"/>
      <stop offset="1" stop-color="#77786e"/>
    </linearGradient>
    <linearGradient id="metal" x2="0" y2="1">
      <stop stop-color="#f7fbfd"/>
      <stop offset=".23" stop-color="#9ca9ae"/>
      <stop offset=".46" stop-color="#eaf1f2"/>
      <stop offset=".75" stop-color="#667278"/>
      <stop offset="1" stop-color="#d9e0e1"/>
    </linearGradient>
    <linearGradient id="darkmetal" x2="0" y2="1">
      <stop stop-color="#263136"/>
      <stop offset=".45" stop-color="#78878b"/>
      <stop offset=".7" stop-color="#253035"/>
      <stop offset="1" stop-color="#a9b5b8"/>
    </linearGradient>
    <radialGradient id="fur">
      <stop stop-color="#8eaf68"/>
      <stop offset=".55" stop-color="#4f7445"/>
      <stop offset="1" stop-color="#29472f"/>
    </radialGradient>
    <radialGradient id="furLight">
      <stop stop-color="#b4c986"/>
      <stop offset=".65" stop-color="#648953"/>
      <stop offset="1" stop-color="#36543a"/>
    </radialGradient>
    <linearGradient id="wood1" x2="0" y2="1">
      <stop stop-color="#d49a55"/>
      <stop offset=".5" stop-color="#8b4c28"/>
      <stop offset="1" stop-color="#4a271b"/>
    </linearGradient>
    <linearGradient id="wood2" x2="0" y2="1">
      <stop stop-color="#e4b875"/>
      <stop offset=".5" stop-color="#a65c32"/>
      <stop offset="1" stop-color="#552c20"/>
    </linearGradient>
    <linearGradient id="blueguitar" x2="0" y2="1">
      <stop stop-color="#6da4b1"/>
      <stop offset=".5" stop-color="#315b6d"/>
      <stop offset="1" stop-color="#182d3b"/>
    </linearGradient>
    <linearGradient id="redguitar" x2="0" y2="1">
      <stop stop-color="#d46b43"/>
      <stop offset=".5" stop-color="#7d3029"/>
      <stop offset="1" stop-color="#321b20"/>
    </linearGradient>
    <filter id="shadow" x="-30%" y="-30%" width="160%" height="180%">
      <feGaussianBlur stdDeviation="5"/>
    </filter>
    <filter id="soft" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="1.5"/>
    </filter>
    <pattern id="grain" width="18" height="12" patternUnits="userSpaceOnUse">
      <path d="M1 4c5-3 10 2 16-1M2 10c4-2 8 1 14-1" fill="none" stroke="#fff" opacity=".1" stroke-width="1"/>
    </pattern>

    <g id="guitar">
      <path d="M0 2C-14 4-17 15-10 22c-4 5-4 15 4 18 6 2 10-1 12-7 5 8 12 10 19 5 9-6 5-18-2-21 8-8 5-19-4-22C8-4 4-3 0 2z" fill="url(#wood1)" stroke="#35221b" stroke-width="2"/>
      <ellipse cx="5" cy="16" rx="5.5" ry="6" fill="#241a17" opacity=".9"/>
      <ellipse cx="5" cy="16" rx="2.5" ry="3" fill="#9c693d" opacity=".7"/>
      <path d="M1 2V-72H8V2" fill="#382a24" stroke="#181615" stroke-width="1.5"/>
      <rect x="1" y="-77" width="7" height="7" rx="1.5" fill="#1b1a18"/>
      <path d="M2-68V7M4-68V7M6-68V7" stroke="#e6d7b6" stroke-width=".65" opacity=".8"/>
      <circle cx="4" cy="-71" r="1.3" fill="#b8c0bd"/><circle cx="7" cy="-71" r="1.3" fill="#b8c0bd"/>
      <path d="M1 3h7" stroke="#f0d6a3" stroke-width="1"/>
    </g>

    <g id="bear">
      <ellipse cx="0" cy="50" rx="27" ry="31" fill="url(#fur)" stroke="#263f2c" stroke-width="2"/>
      <ellipse cx="-17" cy="42" rx="9" ry="17" fill="#496b43" transform="rotate(18 -17 42)"/>
      <ellipse cx="17" cy="42" rx="9" ry="17" fill="#496b43" transform="rotate(-18 17 42)"/>
      <ellipse cx="-15" cy="76" rx="10" ry="6" fill="#34553b"/>
      <ellipse cx="15" cy="76" rx="10" ry="6" fill="#34553b"/>
      <circle cx="0" cy="0" r="25" fill="url(#furLight)" stroke="#263f2c" stroke-width="2"/>
      <circle cx="-18" cy="-18" r="10" fill="#456b43" stroke="#29482f" stroke-width="2"/>
      <circle cx="18" cy="-18" r="10" fill="#456b43" stroke="#29482f" stroke-width="2"/>
      <circle cx="-18" cy="-18" r="4" fill="#88a56d" opacity=".7"/>
      <circle cx="18" cy="-18" r="4" fill="#88a56d" opacity=".7"/>
      <ellipse cx="0" cy="7" rx="14" ry="11" fill="#adc18a" opacity=".75"/>
      <circle cx="-9" cy="-3" r="3.1" fill="#18251d"/>
      <circle cx="9" cy="-3" r="3.1" fill="#18251d"/>
      <circle cx="-10" cy="-4" r="1" fill="#fff"/>
      <circle cx="8" cy="-4" r="1" fill="#fff"/>
      <ellipse cx="0" cy="6" rx="5" ry="4" fill="#27382c"/>
      <path d="M-5 12q5 5 10 0" fill="none" stroke="#29402e" stroke-width="2" stroke-linecap="round"/>
      <path d="M-17 32q-5 7-9 10M17 32q5 7 9 10" fill="none" stroke="#314f37" stroke-width="6" stroke-linecap="round"/>
    </g>
  </defs>

  <rect width="512" height="512" fill="url(#sky)"/>
  <path d="M0 378Q110 349 232 376T512 365V512H0Z" fill="url(#floor)"/>
  <path d="M0 399Q126 372 256 396T512 386" fill="none" stroke="#eef0e8" stroke-width="3" opacity=".3"/>
  <ellipse cx="264" cy="426" rx="210" ry="34" fill="#26332d" opacity=".28" filter="url(#shadow)"/>

  <g opacity=".95">
    <use href="#guitar" transform="translate(35 142) rotate(-17) scale(.8)"/>
    <use href="#guitar" transform="translate(82 139) rotate(7) scale(.78)"/>
    <use href="#guitar" transform="translate(410 142) rotate(-8) scale(.8)"/>
    <use href="#guitar" transform="translate(459 145) rotate(16) scale(.76)"/>
    <use href="#guitar" transform="translate(106 438) rotate(17) scale(.95)"/>
    <use href="#guitar" transform="translate(247 449) rotate(-4) scale(.92)"/>
    <use href="#guitar" transform="translate(397 440) rotate(-16) scale(.95)"/>
  </g>

  <g>
    <ellipse cx="256" cy="250" rx="161" ry="18" fill="#263338" opacity=".22" filter="url(#soft)"/>
    <circle cx="155" cy="220" r="68" fill="none" stroke="url(#darkmetal)" stroke-width="8"/>
    <circle cx="357" cy="220" r="68" fill="none" stroke="url(#darkmetal)" stroke-width="8"/>
    <circle cx="155" cy="220" r="63" fill="none" stroke="#edf3f2" stroke-width="1.4" opacity=".7"/>
    <circle cx="357" cy="220" r="63" fill="none" stroke="#edf3f2" stroke-width="1.4" opacity=".7"/>
    <path d="M155 220L207 126L252 220L155 220L207 126L318 220L252 220M207 126L230 126L252 220" fill="none" stroke="url(#metal)" stroke-width="8" stroke-linejoin="round"/>
    <path d="M318 220l26-69M304 151l28 0M321 151l-14-18M307 133h28" fill="none" stroke="url(#darkmetal)" stroke-width="6" stroke-linecap="round"/>
    <path d="M201 126l21 0" stroke="#252d30" stroke-width="7" stroke-linecap="round"/>
    <path d="M199 123h26" stroke="#d8e0de" stroke-width="2" stroke-linecap="round"/>
    <circle cx="252" cy="220" r="10" fill="#263237" stroke="url(#metal)" stroke-width="3"/>
    <circle cx="252" cy="220" r="3" fill="#c7d0cf"/>
    <path d="M252 220l-14 15M252 220l15 14" stroke="#313d41" stroke-width="3"/>
    <path d="M141 220h28M343 220h28" stroke="#e9f0ee" stroke-width="2" opacity=".7"/>
    <path d="M155 152v136M357 152v136M104 194h102M306 194h102" stroke="#fff" opacity=".17" stroke-width="2"/>
  </g>

  <g>
    <use href="#bear" transform="translate(112 342) scale(.9)"/>
    <use href="#bear" transform="translate(184 349) scale(.82)"/>
    <use href="#bear" transform="translate(256 340) scale(.94)"/>
    <use href="#bear" transform="translate(329 350) scale(.83)"/>
    <use href="#bear" transform="translate(401 340) scale(.9)"/>
  </g>

  <g opacity=".22" filter="url(#soft)">
    <ellipse cx="112" cy="421" rx="27" ry="7" fill="#26332d"/>
    <ellipse cx="184" cy="425" rx="25" ry="7" fill="#26332d"/>
    <ellipse cx="256" cy="419" rx="29" ry="7" fill="#26332d"/>
    <ellipse cx="329" cy="425" rx="25" ry="7" fill="#26332d"/>
    <ellipse cx="401" cy="419" rx="27" ry="7" fill="#26332d"/>
  </g>

  <path d="M0 0h512v512H0z" fill="url(#grain)" opacity=".28"/>
  <rect x="8" y="8" width="496" height="496" rx="18" fill="none" stroke="#fff" stroke-opacity=".32" stroke-width="2"/>
  `;

  stage.appendChild(svg);
}