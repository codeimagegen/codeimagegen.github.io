async function render(stage) {
  stage.innerHTML = `
  <svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512" role="img" aria-label="Two yellow kangaroos in front of a yellow pig and a brown koala">
    <defs>
      <linearGradient id="sky" x2="0" y2="1">
        <stop stop-color="#9ed7e4"/>
        <stop offset=".68" stop-color="#dcebd0"/>
        <stop offset="1" stop-color="#9fbe70"/>
      </linearGradient>
      <linearGradient id="pigYellow" x2=".8" y2="1">
        <stop stop-color="#fff19b"/>
        <stop offset=".45" stop-color="#e9c83f"/>
        <stop offset="1" stop-color="#b88916"/>
      </linearGradient>
      <linearGradient id="koalaBrown" x2=".7" y2="1">
        <stop stop-color="#a77a59"/>
        <stop offset=".5" stop-color="#76523f"/>
        <stop offset="1" stop-color="#49352f"/>
      </linearGradient>
      <linearGradient id="rooGold" x2=".7" y2="1">
        <stop stop-color="#ffe77a"/>
        <stop offset=".5" stop-color="#dcb52e"/>
        <stop offset="1" stop-color="#9a6d16"/>
      </linearGradient>
      <radialGradient id="belly">
        <stop stop-color="#fff5b5"/>
        <stop offset="1" stop-color="#e5c249"/>
      </radialGradient>
      <filter id="shadow" x="-30%" y="-30%" width="160%" height="170%">
        <feGaussianBlur stdDeviation="5"/>
      </filter>
      <filter id="soft" x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur stdDeviation="1.2"/>
      </filter>
    </defs>

    <rect width="512" height="512" fill="url(#sky)"/>
    <path d="M0 300 Q70 250 135 292 T270 280 T400 290 T512 265 V390 H0Z" fill="#a8c98c" opacity=".65"/>
    <path d="M0 354 Q110 330 205 359 T390 345 T512 355 V512 H0Z" fill="#719652"/>
    <path d="M0 412 Q110 386 215 414 T512 402 V512 H0Z" fill="#577744"/>
    <g opacity=".35" stroke="#466b3c" stroke-width="2">
      <path d="M18 420l-5-22m12 21l10-27m39 45l-3-25m13 24l11-27m40 29l-5-28m31 29l8-25m48 34l-5-30m26 28l11-27m34 34l-5-25m27 24l11-31m46 30l-5-26m27 26l12-27m43 28l-5-28m28 26l12-28"/>
    </g>

    <ellipse cx="272" cy="453" rx="211" ry="25" fill="#29462d" opacity=".34" filter="url(#shadow)"/>

    <!-- yellow pig behind the kangaroos -->
    <g transform="translate(28 138)">
      <ellipse cx="108" cy="167" rx="91" ry="76" fill="#9a741a" opacity=".25" filter="url(#soft)"/>
      <path d="M45 115 Q39 62 92 39 Q147 18 191 58 Q215 80 201 137 Q185 181 112 181 Q54 176 45 115Z" fill="url(#pigYellow)" stroke="#936d16" stroke-width="3"/>
      <path d="M53 80 Q35 53 48 27 Q67 41 86 53" fill="#e7c341" stroke="#936d16" stroke-width="3"/>
      <path d="M158 57 Q181 28 201 34 Q204 65 181 84" fill="#e7c341" stroke="#936d16" stroke-width="3"/>
      <ellipse cx="111" cy="115" rx="63" ry="50" fill="url(#belly)" opacity=".72"/>
      <path d="M62 130 Q78 148 99 143" fill="none" stroke="#b28a20" stroke-width="5" stroke-linecap="round"/>
      <ellipse cx="73" cy="94" rx="8" ry="11" fill="#4b3925"/>
      <ellipse cx="147" cy="91" rx="8" ry="11" fill="#4b3925"/>
      <circle cx="71" cy="91" r="2.7" fill="#fff"/>
      <circle cx="145" cy="88" r="2.7" fill="#fff"/>
      <ellipse cx="111" cy="121" rx="39" ry="28" fill="#d9a72d" stroke="#936d16" stroke-width="3"/>
      <ellipse cx="96" cy="121" rx="8" ry="11" fill="#704b1e"/>
      <ellipse cx="126" cy="121" rx="8" ry="11" fill="#704b1e"/>
      <path d="M72 174v48q0 12 14 12t15-13l-3-43M154 174v48q0 12 14 12t15-13l-3-44" fill="url(#pigYellow)" stroke="#936d16" stroke-width="3"/>
      <path d="M72 227q11 7 23 0M153 227q11 7 23 0" fill="none" stroke="#805d16" stroke-width="3"/>
      <path d="M193 109q29-19 26-45" fill="none" stroke="#936d16" stroke-width="6" stroke-linecap="round"/>
      <path d="M218 65q14-10 10-24" fill="none" stroke="#936d16" stroke-width="5" stroke-linecap="round"/>
    </g>

    <!-- brown koala to the right -->
    <g transform="translate(350 116)">
      <ellipse cx="71" cy="285" rx="74" ry="15" fill="#344a31" opacity=".32" filter="url(#soft)"/>
      <circle cx="70" cy="79" r="61" fill="url(#koalaBrown)" stroke="#49352f" stroke-width="4"/>
      <circle cx="20" cy="52" r="31" fill="#855e49" stroke="#49352f" stroke-width="4"/>
      <circle cx="120" cy="52" r="31" fill="#855e49" stroke="#49352f" stroke-width="4"/>
      <circle cx="20" cy="52" r="17" fill="#c39679"/>
      <circle cx="120" cy="52" r="17" fill="#c39679"/>
      <path d="M36 109 Q70 88 104 109 L119 179 Q106 226 70 229 Q32 223 20 179Z" fill="url(#koalaBrown)" stroke="#49352f" stroke-width="4"/>
      <ellipse cx="70" cy="143" rx="34" ry="27" fill="#c09778"/>
      <path d="M56 132 Q70 119 84 132 Q86 150 70 156 Q54 150 56 132Z" fill="#332b2a"/>
      <circle cx="49" cy="92" r="8" fill="#211f20"/>
      <circle cx="93" cy="92" r="8" fill="#211f20"/>
      <circle cx="47" cy="89" r="2.7" fill="#fff"/>
      <circle cx="91" cy="89" r="2.7" fill="#fff"/>
      <path d="M59 165q12 12 25 0" fill="none" stroke="#4b332d" stroke-width="4" stroke-linecap="round"/>
      <path d="M30 151 Q3 170 17 196 Q27 207 44 188M111 151q26 19 12 45q-10 11-27-8" fill="none" stroke="#563d34" stroke-width="17" stroke-linecap="round"/>
      <path d="M44 219v54M95 219v54" stroke="#554037" stroke-width="20" stroke-linecap="round"/>
      <path d="M30 274q14 12 28 0M82 274q14 12 28 0" fill="none" stroke="#3e302c" stroke-width="5" stroke-linecap="round"/>
      <path d="M31 200q-13 25 2 38M109 200q13 25-2 38" fill="none" stroke="#b08366" stroke-width="6" opacity=".55"/>
    </g>

    <!-- rear kangaroo -->
    <g transform="translate(112 184)">
      <path d="M85 157 Q35 186 18 254 Q-2 322 42 355 Q78 380 105 327 Q125 285 115 225Z" fill="url(#rooGold)" stroke="#856014" stroke-width="4"/>
      <path d="M51 245 Q17 295 25 350 Q30 389 57 398 Q82 397 92 353 L101 283Z" fill="url(#rooGold)" stroke="#856014" stroke-width="4"/>
      <path d="M57 345 Q31 369 17 415 Q14 431 33 434 Q65 417 82 384" fill="url(#rooGold)" stroke="#856014" stroke-width="4"/>
      <path d="M84 344 Q109 375 122 414 Q126 429 107 432 Q78 415 63 378" fill="url(#rooGold)" stroke="#856014" stroke-width="4"/>
      <path d="M45 397l-25 29M76 395l29 30" stroke="#795713" stroke-width="7" stroke-linecap="round"/>
      <path d="M45 225 Q34 180 48 137 Q58 102 91 96 Q124 93 143 119 Q161 146 144 184 Q129 216 94 228Z" fill="url(#rooGold)" stroke="#856014" stroke-width="4"/>
      <path d="M73 108 L66 49 Q65 30 82 38 L103 72" fill="#e4c13e" stroke="#856014" stroke-width="4"/>
      <path d="M107 77 L128 29 Q137 14 146 30 L143 112" fill="#e4c13e" stroke="#856014" stroke-width="4"/>
      <path d="M71 155 Q98 139 129 158 L139 187 Q112 214 79 196Z" fill="url(#belly)"/>
      <ellipse cx="83" cy="128" rx="7" ry="9" fill="#29251d"/>
      <ellipse cx="119" cy="126" rx="7" ry="9" fill="#29251d"/>
      <circle cx="81" cy="125" r="2.5" fill="#fff"/>
      <circle cx="117" cy="123" r="2.5" fill="#fff"/>
      <path d="M83 169q18 11 34 0" fill="none" stroke="#805d16" stroke-width="4" stroke-linecap="round"/>
      <path d="M137 171q40 10 46 43" fill="none" stroke="#856014" stroke-width="14" stroke-linecap="round"/>
      <path d="M179 213q12 9 5 22" fill="none" stroke="#856014" stroke-width="10" stroke-linecap="round"/>
    </g>

    <!-- front kangaroo -->
    <g transform="translate(193 190)">
      <path d="M92 156 Q31 183 14 248 Q-3 308 33 343 Q63 367 91 326 Q113 288 108 228Z" fill="url(#rooGold)" stroke="#805d14" stroke-width="4"/>
      <path d="M51 238 Q19 289 24 346 Q29 385 54 396 Q78 391 88 350 L96 283Z" fill="url(#rooGold)" stroke="#805d14" stroke-width="4"/>
      <path d="M54 343 Q25 374 10 420 Q8 437 27 438 Q58 416 75 378" fill="url(#rooGold)" stroke="#805d14" stroke-width="4"/>
      <path d="M81 343 Q108 375 121 418 Q124 435 105 437 Q77 413 63 378" fill="url(#rooGold)" stroke="#805d14" stroke-width="4"/>
      <path d="M17 424q-14 14-4 22 28 8 54-22M91 424q13 14 3 22-27 8-51-21" fill="none" stroke="#725213" stroke-width="6" stroke-linecap="round"/>
      <path d="M48 225 Q34 174 48 133 Q58 96 91 91 Q125 89 146 117 Q164 145 147 184 Q129 216 94 228Z" fill="url(#rooGold)" stroke="#805d14" stroke-width="4"/>
      <path d="M73 106 L67 47 Q67 27 84 37 L104 70" fill="#e8c543" stroke="#805d14" stroke-width="4"/>
      <path d="M108 73 L130 25 Q140 9 149 28 L145 108" fill="#e8c543" stroke="#805d14" stroke-width="4"/>
      <path d="M72 153 Q100 137 131 157 L140 187 Q111 215 78 195Z" fill="url(#belly)"/>
      <ellipse cx="83" cy="124" rx="7" ry="9" fill="#29251d"/>
      <ellipse cx="119" cy="123" rx="7" ry="9" fill="#29251d"/>
      <circle cx="81" cy="121" r="2.5" fill="#fff"/>
      <circle cx="117" cy="120" r="2.5" fill="#fff"/>
      <path d="M82 167q19 12 36 0" fill="none" stroke="#805d16" stroke-width="4" stroke-linecap="round"/>
      <path d="M137 166q40 12 48 45" fill="none" stroke="#805d14" stroke-width="14" stroke-linecap="round"/>
      <path d="M182 210q12 11 3 24" fill="none" stroke="#805d14" stroke-width="10" stroke-linecap="round"/>
    </g>

    <g opacity=".7" stroke="#f4d95a" stroke-width="2">
      <path d="M90 454q8-12 16 0M272 461q8-14 16 0M420 454q8-12 16 0"/>
    </g>
  </svg>`;
}