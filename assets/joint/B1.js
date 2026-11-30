async function render(stage) {
  stage.innerHTML = "";
  stage.style.cssText = "width:512px;height:512px;overflow:hidden;background:#d9eef2;";
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", "0 0 512 512");
  svg.setAttribute("width", "512");
  svg.setAttribute("height", "512");
  svg.innerHTML = `
  <defs>
    <linearGradient id="bg" x2="0" y2="1">
      <stop stop-color="#b9dfe7"/><stop offset=".55" stop-color="#f0d9b4"/><stop offset="1" stop-color="#c29b6e"/>
    </linearGradient>
    <linearGradient id="grass" x2="0" y2="1">
      <stop stop-color="#8eaa68"/><stop offset="1" stop-color="#4c704b"/>
    </linearGradient>
    <linearGradient id="cream" x2="0" y2="1">
      <stop stop-color="#fffdf0"/><stop offset=".75" stop-color="#e8e4cf"/><stop offset="1" stop-color="#c8c4ae"/>
    </linearGradient>
    <linearGradient id="gold" x2="0" y2="1">
      <stop stop-color="#fff09a"/><stop offset=".22" stop-color="#e6b53b"/><stop offset=".6" stop-color="#a86d18"/><stop offset=".8" stop-color="#f4d45a"/><stop offset="1" stop-color="#7d4b12"/>
    </linearGradient>
    <linearGradient id="goldHi" x2="0" y2="1">
      <stop stop-color="#fff8bd"/><stop offset=".5" stop-color="#d99d24"/><stop offset="1" stop-color="#77470e"/>
    </linearGradient>
    <linearGradient id="bear" x2="0" y2="1">
      <stop stop-color="#a96d43"/><stop offset=".7" stop-color="#704127"/><stop offset="1" stop-color="#4e2c20"/>
    </linearGradient>
    <filter id="shadow" x="-30%" y="-30%" width="160%" height="180%">
      <feGaussianBlur stdDeviation="4"/>
    </filter>
    <filter id="soft" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="1.3"/>
    </filter>

    <g id="sheep">
      <ellipse cx="0" cy="30" rx="47" ry="12" fill="#3d493a" opacity=".25" filter="url(#shadow)"/>
      <path d="M-41 20 Q-53 4-41-7 Q-36-23-18-20 Q-6-36 10-25 Q27-32 35-16 Q52-12 47 5 Q55 22 39 30 L-28 32 Q-42 30-41 20Z" fill="url(#cream)" stroke="#b7b39d" stroke-width="2"/>
      <path d="M-30-17 Q-22-29-11-20 M-8-24 Q3-35 13-21 M20-20 Q30-29 39-13" fill="none" stroke="#fff" stroke-width="4" opacity=".75" stroke-linecap="round"/>
      <path d="M31-2 Q48-17 58-5 Q65 7 53 18 Q45 27 32 19Z" fill="#b9b5a1" stroke="#8f8d7d" stroke-width="2"/>
      <path d="M47-12 Q57-17 60-8 M55 2 Q63 1 63 8" fill="none" stroke="#817f70" stroke-width="3" stroke-linecap="round"/>
      <circle cx="52" cy="-3" r="2.5" fill="#26241e"/>
      <circle cx="42" cy="9" r="3" fill="#8b4e43"/>
      <path d="M-25 29v13 M-8 30v14 M20 29v13 M34 26v14" stroke="#493d35" stroke-width="5" stroke-linecap="round"/>
      <path d="M-28 43h7 M-11 44h7 M17 42h7 M31 40h7" stroke="#282721" stroke-width="3" stroke-linecap="round"/>
    </g>

    <g id="bear">
      <ellipse cx="0" cy="42" rx="43" ry="10" fill="#34322a" opacity=".3" filter="url(#shadow)"/>
      <circle cx="-23" cy="-28" r="14" fill="#674028"/><circle cx="23" cy="-28" r="14" fill="#674028"/>
      <circle cx="-23" cy="-28" r="8" fill="#b67c55"/><circle cx="23" cy="-28" r="8" fill="#b67c55"/>
      <path d="M-32-12 Q-37 13-31 32 Q-25 51 0 53 Q25 51 32 32 Q38 8 31-12 Q19-31 0-31 Q-20-31-32-12Z" fill="url(#bear)" stroke="#4b2e22" stroke-width="2"/>
      <ellipse cx="0" cy="16" rx="22" ry="26" fill="#b77d50" opacity=".82"/>
      <ellipse cx="-13" cy="-13" rx="5" ry="7" fill="#211b17"/><ellipse cx="13" cy="-13" rx="5" ry="7" fill="#211b17"/>
      <circle cx="-11" cy="-15" r="1.8" fill="#fff"/><circle cx="15" cy="-15" r="1.8" fill="#fff"/>
      <ellipse cx="0" cy="4" rx="14" ry="11" fill="#d29a69"/>
      <path d="M-6 0 Q0-5 6 0 Q5 7 0 8 Q-5 7-6 0Z" fill="#211915"/>
      <path d="M0 8v6 M-8 16 Q0 22 8 16" fill="none" stroke="#43251d" stroke-width="2.5" stroke-linecap="round"/>
      <path d="M-29 12 Q-47 20-43 38 M29 12 Q47 20 43 38" fill="none" stroke="#704127" stroke-width="12" stroke-linecap="round"/>
      <path d="M-20 45v15 M20 45v15" stroke="#5a3525" stroke-width="12" stroke-linecap="round"/>
      <path d="M-27 60h14 M13 60h14" stroke="#33231d" stroke-width="4" stroke-linecap="round"/>
    </g>

    <g id="trumpet">
      <ellipse cx="16" cy="8" rx="55" ry="8" fill="#49341b" opacity=".28" filter="url(#shadow)"/>
      <path d="M-67 0 L-9-2 L17 2 L25-5 L64-23 Q70-27 74-20 L61 8 L74 20 Q70 27 64 23 L25 7 L17 2 L-8 6 L-67 8Z" fill="url(#gold)" stroke="#825014" stroke-width="2"/>
      <path d="M-67 0 L-67 8" stroke="#704511" stroke-width="3"/>
      <path d="M13-3 Q31-4 46-18 M13 4 Q31 5 46 18" fill="none" stroke="#f6d86c" stroke-width="2" opacity=".8"/>
      <path d="M4-4v15 M14-3v16 M24 0v13" stroke="#6c4312" stroke-width="3"/>
      <ellipse cx="67" cy="0" rx="8" ry="25" fill="url(#goldHi)" stroke="#7b4b11" stroke-width="2"/>
      <path d="M-58-1 L-14-1" stroke="#fff1a0" stroke-width="3" opacity=".75"/>
      <circle cx="3" cy="0" r="4" fill="#fff2a0"/><circle cx="14" cy="1" r="4" fill="#fff2a0"/><circle cx="25" cy="2" r="4" fill="#fff2a0"/>
    </g>
  </defs>

  <rect width="512" height="512" fill="url(#bg)"/>
  <circle cx="418" cy="72" r="35" fill="#fff4c4" opacity=".55"/>
  <path d="M0 225 Q90 186 180 222 T360 211 T512 205 V350 H0Z" fill="#9eb19a" opacity=".72"/>
  <path d="M0 292 Q110 258 224 288 T512 270 V512 H0Z" fill="url(#grass)"/>
  <path d="M0 370 Q140 337 270 371 T512 350 V512 H0Z" fill="#66885a"/>
  <g opacity=".35" stroke="#345d42" stroke-width="2">
    <path d="M20 420l5-18M35 435l2-23M92 405l4-19M145 447l-2-23M195 399l5-18M310 431l4-20M472 414l-2-21"/>
  </g>

  <!-- four plastic sheep -->
  <g transform="translate(68 280) scale(.72)"><use href="#sheep"/></g>
  <g transform="translate(139 271) scale(.78)"><use href="#sheep"/></g>
  <g transform="translate(214 282) scale(.7)"><use href="#sheep"/></g>
  <g transform="translate(282 268) scale(.78)"><use href="#sheep"/></g>

  <!-- five bears to the right -->
  <g transform="translate(377 278) scale(.62)"><use href="#bear"/></g>
  <g transform="translate(437 267) scale(.68)"><use href="#bear"/></g>
  <g transform="translate(483 292) scale(.56)"><use href="#bear"/></g>
  <g transform="translate(350 322) scale(.55)"><use href="#bear"/></g>
  <g transform="translate(426 337) scale(.58)"><use href="#bear"/></g>

  <!-- three trumpets in front -->
  <g transform="translate(107 416) rotate(-13) scale(.82)"><use href="#trumpet"/></g>
  <g transform="translate(264 429) rotate(7) scale(.88)"><use href="#trumpet"/></g>
  <g transform="translate(411 406) rotate(-8) scale(.82)"><use href="#trumpet"/></g>

  <path d="M0 484 Q120 465 235 486 T512 477 V512 H0Z" fill="#3e6145" opacity=".72"/>
  <g fill="#c9d58c" opacity=".75">
    <ellipse cx="28" cy="472" rx="4" ry="12"/><ellipse cx="53" cy="467" rx="3" ry="10"/><ellipse cx="180" cy="474" rx="4" ry="13"/><ellipse cx="493" cy="470" rx="4" ry="14"/>
  </g>
  </svg>`;
  stage.appendChild(svg);
}