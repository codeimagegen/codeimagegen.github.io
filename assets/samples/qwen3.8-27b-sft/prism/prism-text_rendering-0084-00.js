async function render(stage) {
  stage.innerHTML = "";
  stage.style.margin = "0";
  stage.style.overflow = "hidden";
  stage.style.background = "#cfe9ef";

  const svg = `
  <svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512">
    <defs>
      <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#9dd9e9"/>
        <stop offset="1" stop-color="#e7f3dc"/>
      </linearGradient>
      <linearGradient id="wall" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#ffe273"/>
        <stop offset="1" stop-color="#f5bf3d"/>
      </linearGradient>
      <linearGradient id="roof" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#926039"/>
        <stop offset="1" stop-color="#573722"/>
      </linearGradient>
      <linearGradient id="shirt" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#42aeb6"/>
        <stop offset="1" stop-color="#176c80"/>
      </linearGradient>
      <linearGradient id="skin" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#ffd7b0"/>
        <stop offset="1" stop-color="#e9a577"/>
      </linearGradient>
      <filter id="shadow" x="-30%" y="-30%" width="160%" height="160%">
        <feDropShadow dx="0" dy="4" stdDeviation="4" flood-color="#423522" flood-opacity=".25"/>
      </filter>
      <filter id="soft">
        <feGaussianBlur stdDeviation="2"/>
      </filter>
    </defs>

    <!-- sky -->
    <rect width="512" height="512" fill="url(#sky)"/>
    <circle cx="80" cy="72" r="35" fill="#fff7c9" opacity=".7"/>
    <g fill="#fff" opacity=".72">
      <path d="M48 110c9-18 30-18 39-3 15-8 33 1 33 15H37c0-6 4-10 11-12z"/>
      <path d="M368 81c8-16 27-16 35-2 12-6 28 1 28 14h-78c1-5 6-10 15-12z"/>
    </g>

    <!-- distant greenery -->
    <path d="M0 306 Q40 278 77 303 T152 293 T229 305 T312 287 T385 302 T512 276V397H0Z" fill="#77b55c"/>
    <path d="M0 332 Q47 307 95 326 T194 319 T290 327 T389 311 T512 326V407H0Z" fill="#549b50"/>

    <!-- house -->
    <g filter="url(#shadow)">
      <path d="M52 285 L52 168 L257 62 L474 177 L474 363 L52 363Z" fill="url(#wall)"/>
      <path d="M26 174 L252 43 Q258 40 265 45 L497 170 L478 196 L253 80 L46 197Z" fill="url(#roof)"/>
      <path d="M51 174 L252 65 L473 181" fill="none" stroke="#d99d37" stroke-width="7" opacity=".7"/>
      <path d="M76 160 L250 70" stroke="#c4872f" stroke-width="3" opacity=".55"/>
      <path d="M103 153 L407 168" stroke="#f9d862" stroke-width="3" opacity=".5"/>

      <!-- chimney -->
      <path d="M377 103 L377 50 L422 50 L422 126Z" fill="#a95d3f"/>
      <path d="M369 48h61v12h-61z" fill="#75432d"/>

      <!-- siding -->
      <g stroke="#d99b32" stroke-width="2" opacity=".45">
        <path d="M54 203h190M54 220h190M54 237h190M54 254h190M54 271h190M54 288h190M54 305h190M54 322h190M54 339h190"/>
        <path d="M346 201h126M346 218h126M346 235h126M346 252h126M346 269h126M346 286h126M346 303h126M346 320h126M346 337h126"/>
      </g>

      <!-- left windows -->
      <g>
        <rect x="91" y="207" width="94" height="84" rx="3" fill="#fff8c9" stroke="#81562e" stroke-width="7"/>
        <rect x="99" y="215" width="78" height="68" fill="#7db6c2"/>
        <path d="M138 215v68M99 249h78" stroke="#fff4c2" stroke-width="6"/>
        <path d="M104 220h68v25h-68z" fill="#b9e4e5" opacity=".55"/>
        <rect x="82" y="293" width="112" height="10" fill="#8e5d31"/>
      </g>

      <!-- right windows -->
      <g>
        <rect x="361" y="207" width="88" height="84" rx="3" fill="#fff8c9" stroke="#81562e" stroke-width="7"/>
        <rect x="369" y="215" width="72" height="68" fill="#78b4c1"/>
        <path d="M405 215v68M369 249h72" stroke="#fff4c2" stroke-width="6"/>
        <rect x="352" y="293" width="106" height="10" fill="#8e5d31"/>
      </g>

      <!-- door -->
      <rect x="231" y="190" width="99" height="173" rx="3" fill="#75472b" stroke="#5b3424" stroke-width="7"/>
      <rect x="241" y="203" width="79" height="160" fill="#9c6035"/>
      <path d="M250 215h61v49h-61zM250 277h61v48h-61z" fill="#74432c" stroke="#b87941" stroke-width="3"/>
      <circle cx="307" cy="272" r="5" fill="#f5ca4c"/>
      <path d="M217 188h127" stroke="#774527" stroke-width="10"/>
      <path d="M222 181q49-31 117 0" fill="#f8d65b" opacity=".75"/>
    </g>

    <!-- porch and yard -->
    <path d="M0 359 Q110 347 222 365 T512 357V512H0Z" fill="#65ae55"/>
    <path d="M0 384 Q91 365 184 382 T367 378 T512 373V512H0Z" fill="#82c95c"/>
    <path d="M0 425q105-31 205 2t185-1q69-19 122-1v101H0z" fill="#69b350"/>
    <path d="M0 465 Q107 439 215 466 T512 456V512H0Z" fill="#549f4b"/>

    <!-- path -->
    <path d="M209 512 Q233 443 270 361 Q293 354 323 364 Q305 446 348 512Z" fill="#e6c174"/>
    <path d="M224 500q30-25 51-18t48-13M239 461q25-17 48-10t43-12" fill="none" stroke="#d7a956" stroke-width="3" opacity=".6"/>

    <!-- flowers -->
    <g stroke="#3f873d" stroke-width="2">
      <path d="M33 435q5-23 4-37M54 443q-1-24 7-38M449 433q3-25-4-39M469 445q2-26 11-40"/>
    </g>
    <g>
      <circle cx="37" cy="396" r="6" fill="#e95b59"/><circle cx="61" cy="404" r="6" fill="#f7df55"/>
      <circle cx="445" cy="394" r="6" fill="#ef7090"/><circle cx="480" cy="405" r="6" fill="#ffd45a"/>
      <circle cx="35" cy="397" r="2" fill="#fff2b0"/><circle cx="480" cy="405" r="2" fill="#fff2b0"/>
    </g>

    <!-- sign sticks -->
    <g stroke="#875a31" stroke-width="7" stroke-linecap="round">
      <path d="M121 315 L92 469"/>
      <path d="M397 315 L429 469"/>
    </g>

    <!-- signs -->
    <g filter="url(#shadow)">
      <g transform="rotate(-7 109 279)">
        <rect x="36" y="246" width="145" height="67" rx="7" fill="#e84d3f" stroke="#fff5cf" stroke-width="6"/>
        <text x="108" y="291" text-anchor="middle" font-family="Arial, sans-serif" font-size="40" font-weight="900" fill="#fff8d5" letter-spacing="1">BUY</text>
      </g>
      <g transform="rotate(7 400 279)">
        <rect x="331" y="246" width="145" height="67" rx="7" fill="#2a91bd" stroke="#fff5cf" stroke-width="6"/>
        <text x="403" y="291" text-anchor="middle" font-family="Arial, sans-serif" font-size="38" font-weight="900" fill="#fff8d5" letter-spacing="1">RENT</text>
      </g>
    </g>

    <!-- woman -->
    <g filter="url(#shadow)">
      <!-- legs -->
      <path d="M230 414 L232 475 Q234 489 247 489 L255 489 L260 416Z" fill="#33485c"/>
      <path d="M274 414 L282 476 Q284 490 297 489 L304 488 L297 411Z" fill="#263c4d"/>
      <path d="M224 483q12-8 31 1l3 8h-40q-2-5 6-9zM280 484q12-8 25 1l7 7h-39q-3-5 7-8z" fill="#62412f"/>

      <!-- arms behind sign -->
      <path d="M224 322 Q188 327 154 309 Q146 304 141 310 Q137 316 146 323 Q182 350 220 349Z" fill="url(#shirt)"/>
      <path d="M296 322 Q328 332 363 310 Q370 305 375 312 Q378 318 369 324 Q334 350 298 348Z" fill="url(#shirt)"/>
      <path d="M145 307q-12 3-10 13 2 10 13 5l14-10z" fill="url(#skin)"/>
      <path d="M367 307q12 3 10 13-2 10-13 5l-14-10z" fill="url(#skin)"/>

      <!-- torso -->
      <path d="M211 303 Q255 283 300 303 Q315 340 311 420 Q286 435 257 434 Q223 435 200 419 Q197 344 211 303Z" fill="url(#shirt)"/>
      <path d="M251 304q10 12 20 0l12 10q-21 19-44 0z" fill="#186377"/>
      <path d="M209 330q43 18 101 0" fill="none" stroke="#72d2d2" stroke-width="3" opacity=".55"/>
      <path d="M207 408q50 14 104 0l4 15q-58 22-112 0z" fill="#176276"/>

      <!-- neck -->
      <path d="M237 280 L239 306 Q254 319 272 305 L273 280Z" fill="url(#skin)"/>

      <!-- hair back -->
      <path d="M214 246 Q209 206 234 188 Q260 168 288 188 Q312 207 301 257 L290 292 Q272 304 253 294 Q227 302 213 279Z" fill="#5d3424"/>
      <!-- face -->
      <path d="M222 220 Q226 188 256 185 Q286 187 293 216 L288 256 Q280 280 257 283 Q231 278 222 255Z" fill="url(#skin)"/>
      <!-- hair fringe -->
      <path d="M217 222 Q216 188 250 178 Q285 173 300 206 Q292 203 285 214 Q278 199 269 215 Q261 194 249 214 Q241 201 231 223Z" fill="#5d3424"/>
      <path d="M220 221q-5 26 5 47M292 218q5 29-4 53" fill="none" stroke="#5d3424" stroke-width="10" stroke-linecap="round"/>

      <!-- ears -->
      <circle cx="222" cy="237" r="7" fill="#e7a176"/>
      <circle cx="292" cy="237" r="7" fill="#e7a176"/>

      <!-- brows and eyes -->
      <path d="M233 226q8-6 16 0M266 226q8-6 16 0" fill="none" stroke="#613524" stroke-width="3" stroke-linecap="round"/>
      <ellipse cx="242" cy="236" rx="3.3" ry="4.3" fill="#3b2a22"/>
      <ellipse cx="274" cy="236" rx="3.3" ry="4.3" fill="#3b2a22"/>
      <circle cx="243" cy="234.5" r="1" fill="white"/><circle cx="275" cy="234.5" r="1" fill="white"/>
      <path d="M257 239l-3 10 5 1" fill="none" stroke="#c98264" stroke-width="2" stroke-linecap="round"/>
      <path d="M244 261q13 12 27 0" fill="none" stroke="#bd4e52" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M248 264q9 4 19-1" fill="none" stroke="#fff0e6" stroke-width="1.5"/>

      <!-- earrings -->
      <circle cx="221" cy="248" r="3.5" fill="#f6c849"/>
      <circle cx="293" cy="248" r="3.5" fill="#f6c849"/>

      <!-- front hands over poles -->
      <path d="M148 310q7-6 14 1l10 10q4 7-2 12l-17-4q-8-5-5-19z" fill="url(#skin)"/>
      <path d="M363 310q-7-6-14 1l-10 10q-4 7 2 12l17-4q8-5 5-19z" fill="url(#skin)"/>
      <path d="M157 316l10 9M354 316l-10 9" stroke="#cb8668" stroke-width="1.5"/>
    </g>

    <!-- foreground grass -->
    <g stroke="#3f9144" stroke-width="3" stroke-linecap="round" opacity=".9">
      <path d="M12 512l4-18m1 18l8-15m-3 15l-2-20M385 512l-3-19m4 19l10-17m-4 17l1-21M490 512l-3-20m4 20l10-18"/>
    </g>
  </svg>`;

  stage.innerHTML = svg;
}