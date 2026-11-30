async function render(stage) {
  stage.style.position = "relative";
  stage.style.width = "512px";
  stage.style.height = "512px";
  stage.style.overflow = "hidden";

  stage.innerHTML = `
  <svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512">
    <defs>
      <linearGradient id="wallLight" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#b96d48"/>
        <stop offset=".48" stop-color="#98513a"/>
        <stop offset="1" stop-color="#67392d"/>
      </linearGradient>
      <linearGradient id="brick" x1="0" y1="0" x2="0" y2="1">
        <stop stop-color="#bc7651"/>
        <stop offset=".55" stop-color="#a65e42"/>
        <stop offset="1" stop-color="#874934"/>
      </linearGradient>
      <linearGradient id="brick2" x1="0" y1="0" x2="1" y2="1">
        <stop stop-color="#c27c56"/>
        <stop offset="1" stop-color="#8f4b36"/>
      </linearGradient>
      <pattern id="brickwork" width="128" height="68" patternUnits="userSpaceOnUse">
        <rect width="128" height="68" fill="#d2b29a"/>
        <g stroke="#d5b59a" stroke-width="4">
          <path d="M0 2H128M0 34H128M0 66H128"/>
          <path d="M34 0V34M96 0V34M0 34V68M64 34V68M128 34V68"/>
        </g>
        <g stroke="#63392e" stroke-opacity=".2" stroke-width="1">
          <path d="M2 4H126M2 36H126"/>
          <path d="M36 2V32M98 2V32M2 36V65M66 36V65"/>
        </g>
        <g>
          <rect x="2" y="4" width="30" height="27" rx="1" fill="url(#brick)"/>
          <rect x="36" y="4" width="59" height="27" rx="1" fill="url(#brick2)"/>
          <rect x="99" y="4" width="27" height="27" rx="1" fill="#a85c40"/>
          <rect x="2" y="37" width="59" height="27" rx="1" fill="#a35a40"/>
          <rect x="66" y="37" width="60" height="27" rx="1" fill="url(#brick)"/>
          <path d="M4 7h25M39 7h49M102 7h20M5 40h48M69 40h50" stroke="#e3a17a" stroke-opacity=".24" stroke-width="2"/>
        </g>
      </pattern>
      <radialGradient id="face" cx=".35" cy=".28" r=".82">
        <stop stop-color="#3f7750"/>
        <stop offset=".55" stop-color="#245538"/>
        <stop offset="1" stop-color="#102e24"/>
      </radialGradient>
      <linearGradient id="gold" x1="0" y1="0" x2="1" y2="1">
        <stop stop-color="#fff0b2"/>
        <stop offset=".25" stop-color="#d8b766"/>
        <stop offset=".55" stop-color="#9d7432"/>
        <stop offset=".78" stop-color="#f4d98a"/>
        <stop offset="1" stop-color="#8e672c"/>
      </linearGradient>
      <radialGradient id="glass" cx=".5" cy=".24" r=".85">
        <stop stop-color="#34473b"/>
        <stop offset=".55" stop-color="#182921"/>
        <stop offset="1" stop-color="#080f0d"/>
      </radialGradient>
      <filter id="shadow" x="-40%" y="-40%" width="180%" height="180%">
        <feGaussianBlur in="SourceAlpha" stdDeviation="5"/>
        <feOffset dx="3" dy="6" result="off"/>
        <feColorMatrix in="off" type="matrix" values="0 0 0 0 0.12 0 0 0 0 0.07 0 0 0 0 0.04 0 0 0 .62 0"/>
        <feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge>
      </filter>
      <filter id="grain">
        <feTurbulence type="fractalNoise" baseFrequency=".72" numOctaves="2" seed="8"/>
        <feColorMatrix type="saturate" values="0"/>
        <feComponentTransfer>
          <feFuncA type="table" tableValues="0 .13"/>
        </feComponentTransfer>
        <feBlend in="SourceGraphic" mode="multiply"/>
      </filter>
      <clipPath id="windowClip">
        <path d="M365 425V232a48 48 0 0 1 96 0v193z"/>
      </clipPath>
    </defs>

    <rect width="512" height="512" fill="url(#wallLight)"/>
    <rect width="512" height="512" fill="url(#brickwork)"/>
    <rect width="512" height="512" fill="#6d3829" opacity=".12"/>
    <rect width="512" height="512" fill="transparent" filter="url(#grain)" opacity=".28"/>

    <g opacity=".18" fill="#f4c298">
      <path d="M16 18h44v2H16zM286 83h37v2h-37zM15 444h53v2H15zM287 472h40v2h-40z"/>
    </g>

    <!-- Arched window -->
    <g filter="url(#shadow)">
      <path d="M358 430V232a55 55 0 0 1 110 0v198z" fill="#4b2b22" stroke="#d5b28a" stroke-width="7"/>
      <path d="M365 425V232a48 48 0 0 1 96 0v193z" fill="url(#glass)"/>
      <g clip-path="url(#windowClip)">
        <path d="M365 232a48 48 0 0 1 96 0" fill="#68806a" opacity=".12"/>
        <path d="M369 357L443 189M379 404L461 221M357 297L437 166M382 181L458 354M367 219L459 400M356 262L437 425" stroke="#b99055" stroke-width="4" opacity=".88"/>
        <path d="M365 274H461M365 322H461M365 370H461M365 414H461" stroke="#b99055" stroke-width="4"/>
        <path d="M413 184V425" stroke="#d3b373" stroke-width="5"/>
        <path d="M369 355L443 190M378 402L460 224" stroke="#e5cb91" stroke-width="1.2" opacity=".7"/>
        <path d="M374 217Q385 184 411 179" fill="none" stroke="#e4eee0" stroke-width="5" opacity=".13"/>
      </g>
      <path d="M365 425V232a48 48 0 0 1 96 0v193" fill="none" stroke="#e3c99e" stroke-width="3"/>
      <path d="M372 426V232a41 41 0 0 1 82 0v194" fill="none" stroke="#69402e" stroke-width="2" opacity=".8"/>
      <rect x="358" y="425" width="110" height="8" rx="2" fill="#d5b18a"/>
    </g>

    <!-- Clock shadow and mounting plate -->
    <g filter="url(#shadow)">
      <circle cx="196" cy="226" r="132" fill="#493027" opacity=".42"/>
      <circle cx="193" cy="220" r="128" fill="#43352b" stroke="#dbc18a" stroke-width="4"/>
      <circle cx="193" cy="220" r="123" fill="url(#gold)" stroke="#5e4629" stroke-width="2"/>
      <circle cx="193" cy="220" r="116" fill="#153c2c" stroke="#e4cc8d" stroke-width="2"/>
      <circle cx="193" cy="220" r="109" fill="url(#face)" stroke="#98773f" stroke-width="1.5"/>
      <circle cx="193" cy="220" r="103" fill="none" stroke="#d4b86d" stroke-width="1" opacity=".65"/>
      <circle cx="193" cy="220" r="96" fill="none" stroke="#a88b50" stroke-width=".8" opacity=".45"/>

      <g stroke="url(#gold)" stroke-linecap="round">
        <path d="M193 118v9" stroke-width="2.5"/>
        <path d="M244 132l-4 7M281 169l-7 4M295 220h-9M281 271l-7-4M244 308l-4-7M193 322v-9M142 308l4-7M105 271l7-4M91 220h9M105 169l7 4M142 132l4 7" stroke-width="2"/>
        <path d="M219 121l-2 5M268 145l-4 4M292 194l-5 2M292 246l-5-2M268 295l-4-4M219 319l-2-5M167 319l2-5M118 295l4-4M94 246l5-2M94 194l5 2M118 145l4 4M167 121l2 5" stroke-width="1"/>
      </g>

      <g fill="url(#gold)" stroke="#705329" stroke-width=".65" text-anchor="middle" dominant-baseline="middle" font-family="Georgia, 'Times New Roman', serif" font-size="22" font-weight="600">
        <text x="193" y="143">XII</text>
        <text x="231" y="153">I</text>
        <text x="259" y="181">II</text>
        <text x="270" y="224">III</text>
        <text x="259" y="266">IV</text>
        <text x="231" y="294">V</text>
        <text x="193" y="304">VI</text>
        <text x="155" y="294">VII</text>
        <text x="127" y="266">VIII</text>
        <text x="116" y="224">IX</text>
        <text x="127" y="181">X</text>
        <text x="155" y="153">XI</text>
      </g>

      <!-- Hands set to 10:10 -->
      <path d="M193 220L159 178" stroke="#d4b76e" stroke-width="6" stroke-linecap="round"/>
      <path d="M193 220L238 194" stroke="#e4c87d" stroke-width="4.5" stroke-linecap="round"/>
      <path d="M193 220L221 202" stroke="#f2dda0" stroke-width="1.5" stroke-linecap="round" opacity=".8"/>
      <circle cx="193" cy="220" r="7" fill="url(#gold)" stroke="#6c512c" stroke-width="1.5"/>
      <circle cx="193" cy="220" r="2.2" fill="#24462e"/>

      <!-- small ornamental details on bezel -->
      <g fill="url(#gold)" stroke="#7b5e31" stroke-width=".7">
        <circle cx="193" cy="104" r="2.5"/>
        <circle cx="309" cy="220" r="2.5"/>
        <circle cx="193" cy="336" r="2.5"/>
        <circle cx="77" cy="220" r="2.5"/>
        <path d="M193 92l3 5-3 5-3-5z"/>
        <path d="M321 220l-5 3-5-3 5-3z"/>
        <path d="M193 348l3-5-3-5-3 5z"/>
        <path d="M65 220l5-3 5 3-5 3z"/>
      </g>
    </g>

    <rect x="0" y="0" width="512" height="512" fill="url(#wallLight)" opacity=".05"/>
  </svg>`;
}