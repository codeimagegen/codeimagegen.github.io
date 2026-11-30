async function render(stage) {
  stage.innerHTML = "";
  stage.style.cssText = "width:512px;height:512px;overflow:hidden;background:#dbe8ed;";
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", "0 0 512 512");
  svg.setAttribute("width", "512");
  svg.setAttribute("height", "512");
  svg.innerHTML = `
  <defs>
    <linearGradient id="sky" x2="0" y2="1">
      <stop stop-color="#a9d8ee"/><stop offset=".72" stop-color="#e8f2ec"/>
    </linearGradient>
    <linearGradient id="ground" x2="0" y2="1">
      <stop stop-color="#93ad70"/><stop offset="1" stop-color="#4e704b"/>
    </linearGradient>
    <linearGradient id="truck" x2="0" y2="1">
      <stop stop-color="#9b5b31"/><stop offset=".55" stop-color="#704027"/><stop offset="1" stop-color="#42281e"/>
    </linearGradient>
    <linearGradient id="hood" x2="0" y2="1">
      <stop stop-color="#b87542"/><stop offset="1" stop-color="#713d27"/>
    </linearGradient>
    <radialGradient id="koala" cx=".38" cy=".25">
      <stop stop-color="#c7c6c0"/><stop offset=".65" stop-color="#858b87"/><stop offset="1" stop-color="#4f5958"/>
    </radialGradient>
    <radialGradient id="ear">
      <stop stop-color="#d9d7cf"/><stop offset=".7" stop-color="#777e7c"/><stop offset="1" stop-color="#454d4c"/>
    </radialGradient>
    <filter id="shadow"><feGaussianBlur stdDeviation="5"/></filter>
    <filter id="soft"><feGaussianBlur stdDeviation="1.4"/></filter>
    <filter id="clockShadow"><feDropShadow dx="2" dy="5" stdDeviation="4" flood-opacity=".3"/></filter>

    <g id="koala">
      <ellipse cx="0" cy="78" rx="40" ry="10" fill="#26352c" opacity=".35" filter="url(#shadow)"/>
      <path d="M-28 30 Q-43 48-35 76 Q-25 91 0 87 Q25 91 35 76 Q43 48 28 30Z" fill="url(#koala)"/>
      <path d="M-29 50 Q-43 62-31 77 Q-23 82-15 72 L-12 51Z" fill="#69716f"/>
      <path d="M29 50 Q43 62 31 77 Q23 82 15 72 L12 51Z" fill="#69716f"/>
      <circle cx="-27" cy="-1" r="22" fill="url(#ear)"/>
      <circle cx="27" cy="-1" r="22" fill="url(#ear)"/>
      <circle cx="-27" cy="-1" r="13" fill="#b9b7ad" opacity=".6"/>
      <circle cx="27" cy="-1" r="13" fill="#b9b7ad" opacity=".6"/>
      <ellipse cx="0" cy="22" rx="34" ry="38" fill="url(#koala)"/>
      <ellipse cx="-13" cy="18" rx="5.2" ry="6" fill="#202827"/>
      <ellipse cx="13" cy="18" rx="5.2" ry="6" fill="#202827"/>
      <circle cx="-11.5" cy="16.5" r="1.6" fill="#fff"/>
      <circle cx="14.5" cy="16.5" r="1.6" fill="#fff"/>
      <ellipse cx="0" cy="31" rx="10" ry="13" fill="#252d2d"/>
      <ellipse cx="-3" cy="28" rx="3" ry="4" fill="#59615f" opacity=".7"/>
      <path d="M-8 45 Q0 51 8 45" fill="none" stroke="#414846" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M-22 62 Q-30 70-27 77 M22 62 Q30 70 27 77" fill="none" stroke="#d0cec5" stroke-width="5" stroke-linecap="round" opacity=".7"/>
      <path d="M-17 73 Q-27 87-17 89 M17 73 Q27 87 17 89" fill="none" stroke="#555f5d" stroke-width="7" stroke-linecap="round"/>
      <path d="M-20 2 Q-13-8-7-5 M20 2 Q13-8 7-5" fill="none" stroke="#e0ddd1" stroke-width="3" opacity=".55"/>
    </g>
  </defs>

  <rect width="512" height="512" fill="url(#sky)"/>
  <path d="M0 185 Q88 145 175 181 T350 175 T512 160 V285 H0Z" fill="#b8c9b8" opacity=".55"/>
  <path d="M0 245 Q110 214 220 244 T512 222 V512 H0Z" fill="url(#ground)"/>
  <path d="M0 334 Q120 300 245 330 T512 315" fill="none" stroke="#c1c89b" stroke-width="12" opacity=".5"/>
  <g opacity=".65" stroke="#496b48" stroke-width="2">
    <path d="M28 367q-4-34 8-62 M35 367q14-29 29-42 M84 373q-4-39-18-59 M101 371q14-31 28-46 M456 365q-2-35-18-61 M470 367q14-29 28-44"/>
  </g>

  <g transform="translate(256 65)" filter="url(#clockShadow)">
    <circle r="52" fill="#463b36"/>
    <circle r="46" fill="#f3e8c9" stroke="#b58f65" stroke-width="4"/>
    <circle r="40" fill="#fff9e9" stroke="#d7c6a0"/>
    <g stroke="#50473e" stroke-width="3">
      <path d="M0-34v7 M0 27v7 M-34 0h7 M27 0h7"/>
      <path d="M-24-24l4 5 M20-28l2 7 M28 20l-7 2 M-20 28l-2-7"/>
    </g>
    <path d="M0 0 L-3-21 M0 0 L18 11" stroke="#332d2b" stroke-width="4" stroke-linecap="round"/>
    <circle r="4" fill="#b46b46"/>
    <text y="39" text-anchor="middle" font-family="Georgia" font-size="7" fill="#716253" letter-spacing="1">EUCALYPTUS</text>
  </g>

  <ellipse cx="256" cy="409" rx="207" ry="27" fill="#26352b" opacity=".38" filter="url(#shadow)"/>

  <g transform="translate(30 276)">
    <rect x="0" y="0" width="240" height="103" rx="7" fill="url(#truck)" stroke="#3a251c" stroke-width="4"/>
    <path d="M240 25 L282 45 Q292 50 292 65 V103 H240Z" fill="url(#hood)" stroke="#3a251c" stroke-width="4"/>
    <path d="M252 31 L278 46 L278 61 H252Z" fill="#9bb2b5" stroke="#3b3d39" stroke-width="3"/>
    <path d="M0 15 H240" stroke="#d08b50" stroke-width="4" opacity=".55"/>
    <rect x="16" y="18" width="208" height="67" rx="3" fill="#573321" opacity=".35"/>
    <path d="M15 87 H283" stroke="#321f19" stroke-width="6"/>
    <rect x="20" y="99" width="26" height="15" rx="2" fill="#28221e"/>
    <rect x="261" y="96" width="23" height="16" rx="2" fill="#28221e"/>
    <circle cx="70" cy="111" r="24" fill="#272726" stroke="#171817" stroke-width="5"/>
    <circle cx="70" cy="111" r="10" fill="#a5a29a"/>
    <circle cx="242" cy="111" r="24" fill="#272726" stroke="#171817" stroke-width="5"/>
    <circle cx="242" cy="111" r="10" fill="#a5a29a"/>
    <path d="M34 38h45 M105 38h75 M196 38h24" stroke="#b87843" stroke-width="3" opacity=".45"/>
    <circle cx="279" cy="72" r="5" fill="#e8c36b"/>
    <rect x="286" y="76" width="5" height="13" rx="2" fill="#d5a84b"/>
  </g>

  <g transform="translate(67 191) scale(.88)"><use href="#koala"/></g>
  <g transform="translate(161 183) scale(.94)"><use href="#koala"/></g>
  <g transform="translate(255 194) scale(.86)"><use href="#koala"/></g>
  <g transform="translate(348 184) scale(.96)"><use href="#koala"/></g>

  <path d="M407 404q10-39 4-75 M410 378q-25-14-33-32 M410 365q24-17 36-35 M410 395q28-10 44-30" fill="none" stroke="#31583e" stroke-width="5"/>
  <g fill="#568351">
    <ellipse cx="378" cy="342" rx="13" ry="5" transform="rotate(25 378 342)"/>
    <ellipse cx="448" cy="332" rx="14" ry="5" transform="rotate(-24 448 332)"/>
    <ellipse cx="457" cy="365" rx="13" ry="5" transform="rotate(20 457 365)"/>
  </g>
  <g fill="#d9c995" opacity=".75">
    <circle cx="21" cy="245" r="3"/><circle cx="479" cy="270" r="2.5"/><circle cx="145" cy="220" r="2"/>
  </g>
  `;
  stage.appendChild(svg);
}