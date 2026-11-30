async function render(stage) {
  stage.innerHTML = "";
  stage.style.cssText = "width:512px;height:512px;overflow:hidden;background:#bfe7f2;";
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", "0 0 512 512");
  svg.setAttribute("width", "512");
  svg.setAttribute("height", "512");
  svg.setAttribute("role", "img");
  svg.innerHTML = `
    <defs>
      <linearGradient id="sky" x2="0" y2="1">
        <stop stop-color="#a7dff0"/><stop offset="1" stop-color="#e6f5ec"/>
      </linearGradient>
      <linearGradient id="wall" x2="0" y2="1">
        <stop stop-color="#f7d675"/><stop offset="1" stop-color="#e5ae4f"/>
      </linearGradient>
      <linearGradient id="roof" x2="0" y2="1">
        <stop stop-color="#9b4d3c"/><stop offset="1" stop-color="#66352f"/>
      </linearGradient>
      <linearGradient id="dress" x2="0" y2="1">
        <stop stop-color="#ed7584"/><stop offset="1" stop-color="#b9325c"/>
      </linearGradient>
      <linearGradient id="skin" x2="0" y2="1">
        <stop stop-color="#ffd2ae"/><stop offset="1" stop-color="#d99068"/>
      </linearGradient>
      <filter id="shadow" x="-30%" y="-30%" width="160%" height="170%">
        <feDropShadow dx="0" dy="5" stdDeviation="5" flood-color="#542f35" flood-opacity=".27"/>
      </filter>
      <filter id="soft"><feGaussianBlur stdDeviation="8"/></filter>
      <pattern id="brick" width="42" height="18" patternUnits="userSpaceOnUse">
        <path d="M0 17H42M21 0v8M0 0v8" stroke="#bd713e" stroke-width="1.3" opacity=".28"/>
      </pattern>
    </defs>

    <rect width="512" height="512" fill="url(#sky)"/>
    <circle cx="431" cy="76" r="39" fill="#fff5bd" opacity=".75"/>
    <g fill="#fff" opacity=".65">
      <ellipse cx="86" cy="80" rx="38" ry="13"/><ellipse cx="115" cy="76" rx="25" ry="17"/>
      <ellipse cx="157" cy="88" rx="38" ry="11"/>
      <ellipse cx="364" cy="128" rx="41" ry="12"/><ellipse cx="393" cy="122" rx="25" ry="17"/>
    </g>
    <path d="M0 326 Q88 286 169 323T338 314T512 287V512H0Z" fill="#8abf72"/>
    <path d="M0 371 Q98 342 184 367t165-6t163-7v158H0Z" fill="#5d9e5e"/>
    
    <g filter="url(#shadow)">
      <path d="M74 202L253 75l185 128v191H74Z" fill="url(#wall)"/>
      <path d="M52 211L250 64l201 148-17 27L251 101 69 238Z" fill="url(#roof)"/>
      <path d="M69 238L251 101l183 137" fill="none" stroke="#c96c4c" stroke-width="8" opacity=".7"/>
      <path d="M74 300h365v94H74z" fill="url(#brick)" opacity=".55"/>
      <path d="M100 238h88v90h-88z" fill="#bb673e" stroke="#71382f" stroke-width="5"/>
      <path d="M108 247h72v72h-72z" fill="#81c5d0"/>
      <path d="M144 247v72M108 283h72" stroke="#f3dc9e" stroke-width="5"/>
      <path d="M285 210h108v99H285z" fill="#6a3933" stroke="#572f2d" stroke-width="6"/>
      <path d="M296 220h86v86H296z" fill="#9bd2d3"/>
      <path d="M339 220v86M296 263h86" stroke="#f5d895" stroke-width="5"/>
      <path d="M204 267h103v127H204z" fill="#75423a" stroke="#57332f" stroke-width="6"/>
      <path d="M214 278h83v116h-83z" fill="#bb7046"/>
      <circle cx="281" cy="338" r="5" fill="#f7d269"/>
      <path d="M188 394h132" stroke="#754332" stroke-width="8"/>
      <path d="M58 394h401" stroke="#a96b46" stroke-width="10"/>
    </g>
    
    <g opacity=".9">
      <path d="M23 393q14-67 30-94 16 31 11 94M40 393q26-66 45-76-3 46-27 76" fill="#397d49"/>
      <path d="M443 395q-2-76 18-105 19 46 12 105M465 395q17-63 38-74-5 47-28 74" fill="#397d49"/>
      <g fill="#e86e69"><circle cx="40" cy="332" r="5"/><circle cx="58" cy="350" r="5"/><circle cx="463" cy="332" r="5"/><circle cx="490" cy="351" r="5"/></g>
    </g>

    <ellipse cx="258" cy="482" rx="121" ry="18" fill="#365a48" opacity=".27" filter="url(#soft)"/>
    
    <!-- woman -->
    <g filter="url(#shadow)">
      <!-- legs -->
      <path d="M228 413l-13 65h29l15-62z" fill="#d99768"/>
      <path d="M277 414l10 64h28l-10-70z" fill="#d99768"/>
      <path d="M211 473q18-7 37 3l2 13h-52q1-11 13-16z" fill="#3e4056"/>
      <path d="M285 474q18-5 30 5l18 10h-57q-1-11 9-15z" fill="#3e4056"/>
      <!-- dress -->
      <path d="M221 268q32-22 61 2l17 145q-38 27-96 0z" fill="url(#dress)"/>
      <path d="M230 278q23 13 45 0l11 92q-36 13-66 0z" fill="#e45772" opacity=".65"/>
      <path d="M225 411q36 13 74 1l4 24q-39 18-83 0z" fill="#a92c55"/>
      <!-- neck -->
      <path d="M246 253v27q13 14 27 0v-29z" fill="url(#skin)"/>
      <!-- hair back -->
      <path d="M217 150q8-39 45-42 48-3 57 39 6 32-12 83-8 26-35 27-42 0-52-31-12-41-3-76z" fill="#5b302d"/>
      <path d="M220 167q-8-48 33-59 47-11 65 28 11 25-3 57l-15-20-6-39q-29 24-68 14z" fill="#6f3930"/>
      <!-- face -->
      <path d="M231 164q1-34 31-39 34-1 43 28l-4 54q-16 31-43 25-27-8-29-40z" fill="url(#skin)"/>
      <path d="M235 153q15-5 32-23 18 16 37 13l-5-22-57-6-19 26z" fill="#63322d"/>
      <!-- ears -->
      <ellipse cx="229" cy="181" rx="7" ry="11" fill="#df986e"/><ellipse cx="306" cy="181" rx="7" ry="11" fill="#df986e"/>
      <!-- eyes -->
      <path d="M246 175q7-6 14 0M278 175q7-6 14 0" fill="none" stroke="#543331" stroke-width="3" stroke-linecap="round"/>
      <circle cx="254" cy="176" r="2.5" fill="#30303a"/><circle cx="286" cy="176" r="2.5" fill="#30303a"/>
      <path d="M266 181q-4 11 2 13" fill="none" stroke="#bc725b" stroke-width="2"/>
      <path d="M252 204q16 14 32-1" fill="none" stroke="#a63f55" stroke-width="3" stroke-linecap="round"/>
      <path d="M253 203q15 8 29 0" fill="none" stroke="#fff1dd" stroke-width="4"/>
      <circle cx="238" cy="195" r="7" fill="#ef8e8b" opacity=".45"/><circle cx="299" cy="195" r="7" fill="#ef8e8b" opacity=".45"/>
      <!-- arms -->
      <path d="M226 286q-16 3-27 25l-27 36q-7 10 2 17 9 5 17-5l37-39z" fill="url(#skin)"/>
      <path d="M278 287q20 2 29 24l22 36q6 11-4 17-10 4-17-7l-31-41z" fill="url(#skin)"/>
      <path d="M174 343q-6 10-1 18 5 7 15 1l12-12-11-13zM325 346q6 9 1 17-6 7-15 0l-11-13 10-12z" fill="url(#skin)"/>
      <!-- collar -->
      <path d="M245 268l16 16 17-16 10 17-27 20-27-20z" fill="#fff1d3"/>
    </g>
    
    <!-- signs -->
    <g filter="url(#shadow)">
      <path d="M184 354V255" stroke="#704b38" stroke-width="6"/>
      <rect x="126" y="224" width="119" height="70" rx="5" fill="#fffdf0" stroke="#704b38" stroke-width="5" transform="rotate(-4 185 259)"/>
      <text x="185" y="270" text-anchor="middle" font-family="Arial,sans-serif" font-size="35" font-weight="900" fill="#d84945" transform="rotate(-4 185 259)">BUY</text>
      <path d="M333 355V255" stroke="#704b38" stroke-width="6"/>
      <rect x="330" y="224" width="122" height="70" rx="5" fill="#fffdf0" stroke="#704b38" stroke-width="5" transform="rotate(5 391 259)"/>
      <text x="391" y="270" text-anchor="middle" font-family="Arial,sans-serif" font-size="34" font-weight="900" fill="#327e9c" transform="rotate(5 391 259)">RENT</text>
    </g>
    
    <g fill="#f5cc56" opacity=".9">
      <circle cx="96" cy="423" r="4"/><circle cx="116" cy="443" r="3"/><circle cx="414" cy="431" r="4"/>
      <circle cx="431" cy="412" r="3"/><circle cx="72" cy="456" r="3"/>
    </g>
  `;
  stage.appendChild(svg);
}