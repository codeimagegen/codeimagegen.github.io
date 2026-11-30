async function render(stage) {
  stage.innerHTML = "";
  stage.style.position = "relative";
  stage.style.overflow = "hidden";
  stage.style.width = "512px";
  stage.style.height = "512px";

  const svgNS = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(svgNS, "svg");
  svg.setAttribute("width", "512");
  svg.setAttribute("height", "512");
  svg.setAttribute("viewBox", "0 0 512 512");
  stage.appendChild(svg);

  svg.innerHTML = `
    <defs>
      <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#8fd3f4"/>
        <stop offset="1" stop-color="#e6f7ff"/>
      </linearGradient>
      <linearGradient id="wall" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#ffe27a"/>
        <stop offset="0.7" stop-color="#f7d354"/>
        <stop offset="1" stop-color="#e0b53c"/>
      </linearGradient>
      <linearGradient id="roof" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#c85a3a"/>
        <stop offset="1" stop-color="#8e3520"/>
      </linearGradient>
      <linearGradient id="grass" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#7cc465"/>
        <stop offset="1" stop-color="#4d9a3e"/>
      </linearGradient>
      <linearGradient id="glass" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#d9f1ff"/>
        <stop offset="1" stop-color="#7fb8df"/>
      </linearGradient>
      <linearGradient id="sweater" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#2fa6a0"/>
        <stop offset="1" stop-color="#1d7d79"/>
      </linearGradient>
      <linearGradient id="sign" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#fffdf5"/>
        <stop offset="1" stop-color="#f1ead6"/>
      </linearGradient>
      <radialGradient id="sun" cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stop-color="#fff7c2"/>
        <stop offset="1" stop-color="#ffd54a" stop-opacity="0"/>
      </radialGradient>
      <filter id="soft" x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur stdDeviation="3"/>
      </filter>
    </defs>

    <!-- Sky -->
    <rect width="512" height="512" fill="url(#sky)"/>
    <circle cx="455" cy="60" r="70" fill="url(#sun)"/>
    <circle cx="455" cy="60" r="28" fill="#ffe36b"/>
    <g fill="#ffffff" opacity="0.9">
      <ellipse cx="90" cy="60" rx="40" ry="14"/>
      <ellipse cx="115" cy="50" rx="28" ry="16"/>
      <ellipse cx="250" cy="35" rx="34" ry="11"/>
      <ellipse cx="270" cy="27" rx="22" ry="12"/>
    </g>

    <!-- Distant trees -->
    <g fill="#5fae5a">
      <circle cx="30" cy="330" r="50"/>
      <circle cx="90" cy="310" r="60"/>
      <circle cx="500" cy="320" r="45"/>
    </g>

    <!-- Ground -->
    <rect x="0" y="425" width="512" height="87" fill="url(#grass)"/>
    <path d="M0 425 Q256 410 512 425 L512 432 Q256 418 0 432 Z" fill="#6cb55c" opacity="0.7"/>

    <!-- Walkway -->
    <path d="M345 512 L372 432 L404 432 L412 512 Z" fill="#e9d9b5"/>
    <path d="M352 512 L376 436 L400 436 L406 512 Z" fill="#f5ebcf"/>

    <!-- House shadow -->
    <ellipse cx="400" cy="432" rx="120" ry="10" fill="#2d5a2a" opacity="0.35" filter="url(#soft)"/>

    <!-- House body -->
    <rect x="312" y="280" width="170" height="150" fill="url(#wall)"/>
    <rect x="312" y="280" width="170" height="150" fill="none" stroke="#c99a2e" stroke-width="2"/>

    <!-- Chimney -->
    <rect x="430" y="200" width="22" height="60" fill="#a64b30"/>
    <rect x="426" y="194" width="30" height="10" fill="#7d3824"/>
    <path d="M438 180 q-6 -10 2 -18 q8 -8 0 -18" stroke="#ffffff" stroke-width="5" fill="none" opacity="0.6" stroke-linecap="round"/>

    <!-- Roof -->
    <path d="M292 292 L397 186 L502 292 Z" fill="url(#roof)"/>
    <path d="M292 292 L397 186 L397 196 L302 292 Z" fill="#000" opacity="0.08"/>
    <g stroke="#6e2a18" stroke-width="1.5" opacity="0.4">
      <line x1="330" y1="270" x2="360" y2="240"/>
      <line x1="350" y1="262" x2="380" y2="232"/>
      <line x1="440" y1="262" x2="410" y2="232"/>
      <line x1="460" y1="270" x2="430" y2="240"/>
    </g>

    <!-- Gable window -->
    <circle cx="397" cy="252" r="10" fill="#fff4c4" stroke="#8a4a2a" stroke-width="3"/>

    <!-- Windows -->
    <g>
      <rect x="333" y="306" width="50" height="50" fill="#7a5a3a"/>
      <rect x="337" y="310" width="42" height="42" fill="url(#glass)"/>
      <line x1="358" y1="310" x2="358" y2="352" stroke="#7a5a3a" stroke-width="4"/>
      <line x1="337" y1="331" x2="379" y2="331" stroke="#7a5a3a" stroke-width="4"/>
      <rect x="328" y="356" width="60" height="6" fill="#c0392b"/>
      <g fill="#e94e77">
        <circle cx="340" cy="354" r="4"/>
        <circle cx="352" cy="352" r="4"/>
        <circle cx="366" cy="354" r="4"/>
        <circle cx="378" cy="352" r="4"/>
      </g>
    </g>
    <g>
      <rect x="425" y="306" width="50" height="50" fill="#7a5a3a"/>
      <rect x="429" y="310" width="42" height="42" fill="url(#glass)"/>
      <line x1="450" y1="310" x2="450" y2="352" stroke="#7a5a3a" stroke-width="4"/>
      <line x1="429" y1="331" x2="471" y2="331" stroke="#7a5a3a" stroke-width="4"/>
    </g>

    <!-- Door -->
    <rect x="360" y="358" width="44" height="72" rx="4" fill="#6b3d22"/>
    <rect x="366" y="366" width="32" height="26" rx="3" fill="#8a5230"/>
    <rect x="366" y="398" width="32" height="26" rx="3" fill="#8a5230"/>
    <circle cx="396" cy="394" r="3" fill="#f5c542"/>
    <rect x="352" y="350" width="60" height="8" rx="3" fill="#b2452a"/>

    <!-- Bushes -->
    <g fill="#3f8f3a">
      <circle cx="330" cy="418" r="18"/>
      <circle cx="348" cy="410" r="16"/>
      <circle cx="455" cy="418" r="20"/>
      <circle cx="476" cy="412" r="15"/>
    </g>
    <g fill="#e8566b">
      <circle cx="338" cy="406" r="3"/>
      <circle cx="462" cy="410" r="3"/>
      <circle cx="470" cy="420" r="3"/>
    </g>

    <!-- Woman: shadow -->
    <ellipse cx="172" cy="446" rx="46" ry="8" fill="#2d5a2a" opacity="0.35" filter="url(#soft)"/>

    <!-- Woman: back hair -->
    <path d="M132 180 Q128 130 172 124 Q216 124 212 180 L218 250 Q196 262 172 258 Q148 262 126 250 Z" fill="#4a2c1a"/>

    <!-- Left arm (raised, holding BUY sign) -->
    <path d="M150 250 Q118 230 110 190" stroke="#2fa6a0" stroke-width="22" fill="none" stroke-linecap="round"/>
    <circle cx="108" cy="186" r="10" fill="#f2c9a0"/>
    <!-- Right arm (raised, holding RENT sign) -->
    <path d="M196 250 Q230 226 240 190" stroke="#2fa6a0" stroke-width="22" fill="none" stroke-linecap="round"/>
    <circle cx="242" cy="186" r="10" fill="#f2c9a0"/>

    <!-- Sign sticks -->
    <line x1="108" y1="186" x2="104" y2="120" stroke="#b07a45" stroke-width="5" stroke-linecap="round"/>
    <line x1="242" y1="186" x2="246" y2="120" stroke="#b07a45" stroke-width="5" stroke-linecap="round"/>

    <!-- BUY sign -->
    <g transform="rotate(-6 104 94)">
      <rect x="58" y="60" width="92" height="66" rx="10" fill="#8a5a2e"/>
      <rect x="64" y="66" width="80" height="54" rx="7" fill="url(#sign)"/>
      <text x="104" y="104" text-anchor="middle" font-family="Arial Black, Arial, sans-serif" font-weight="900" font-size="30" fill="#1e7a3c">BUY</text>
    </g>

    <!-- RENT sign -->
    <g transform="rotate(5 246 94)">
      <rect x="196" y="60" width="100" height="66" rx="10" fill="#8a5a2e"/>
      <rect x="202" y="66" width="88" height="54" rx="7" fill="url(#sign)"/>
      <text x="246" y="104" text-anchor="middle" font-family="Arial Black, Arial, sans-serif" font-weight="900" font-size="26" fill="#c0392b">RENT</text>
    </g>

    <!-- Woman: legs -->
    <path d="M152 350 L150 428 L168 428 L174 352 Z" fill="#2c4f86"/>
    <path d="M176 352 L184 428 L202 428 L196 350 Z" fill="#2c4f86"/>
    <!-- Shoes -->
    <ellipse cx="156" cy="434" rx="14" ry="7" fill="#e8e8e8"/>
    <ellipse cx="192" cy="434" rx="14" ry="7" fill="#e8e8e8"/>
    <rect x="146" y="428" width="22" height="6" rx="2" fill="#c0392b" opacity="0.8"/>

    <!-- Woman: dress/torso -->
    <path d="M142 236 Q172 226 204 236 L212 300 Q214 336 206 356 L138 356 Q130 336 132 300 Z" fill="url(#sweater)"/>
    <!-- Sweater details -->
    <path d="M160 236 Q172 252 184 236" stroke="#17625e" stroke-width="3" fill="none"/>
    <line x1="172" y1="250" x2="172" y2="346" stroke="#17625e" stroke-width="1.5" opacity="0.4"/>
    <!-- Belt -->
    <rect x="136" y="312" width="72" height="8" rx="3" fill="#5b3a1f"/>
    <rect x="165" y="309" width="14" height="14" rx="2" fill="#e0b53c"/>

    <!-- Neck -->
    <rect x="164" y="212" width="16" height="18" fill="#f2c9a0"/>

    <!-- Head -->
    <ellipse cx="172" cy="190" rx="34" ry="38" fill="#f5d0aa"/>

    <!-- Front hair -->
    <path d="M136 186 Q132 150 160 150 Q176 138 196 148 Q216 156 210 186 Q200 166 180 168 Q160 170 150 180 Q142 190 138 200 Z" fill="#4a2c1a"/>
    <path d="M204 176 Q222 200 214 226 Q210 200 200 190 Z" fill="#4a2c1a"/>

    <!-- Ears -->
    <circle cx="139" cy="196" r="6" fill="#f0c49a"/>
    <circle cx="205" cy="196" r="6" fill="#f0c49a"/>

    <!-- Eyes (happy, closed arcs) -->
    <path d="M159 188 Q164 182 169 188" stroke="#3a2415" stroke-width="3" fill="none" stroke-linecap="round"/>
    <path d="M176 188 Q181 182 186 188" stroke="#3a2415" stroke-width="3" fill="none" stroke-linecap="round"/>

    <!-- Eyebrows -->
    <path d="M157 178 Q164 172 170 177" stroke="#4a2c1a" stroke-width="2.5" fill="none" stroke-linecap="round"/>
    <path d="M175 177 Q182 172 189 178" stroke="#4a2c1a" stroke-width="2.5" fill="none" stroke-linecap="round"/>

    <!-- Blush -->
    <ellipse cx="156" cy="202" rx="7" ry="4" fill="#ff8a9b" opacity="0.6"/>
    <ellipse cx="190" cy="202" rx="7" ry="4" fill="#ff8a9b" opacity="0.6"/>

    <!-- Nose -->
    <path d="M172 192 Q170 200 174 202" stroke="#d99a75" stroke-width="1.8" fill="none" stroke-linecap="round"/>

    <!-- Big cheerful smile -->
    <path d="M160 208 Q172 224 186 208 Q172 214 160 208 Z" fill="#8b2e3e"/>
    <path d="M161 209 Q172 222 185 209" stroke="#8b2e3e" stroke-width="2" fill="none" stroke-linecap="round"/>
    <path d="M165 211 Q172 217 180 211 Q172 214 165 211 Z" fill="#ffffff"/>
  `;

  await new Promise(r => requestAnimationFrame(r));
  return stage;
}