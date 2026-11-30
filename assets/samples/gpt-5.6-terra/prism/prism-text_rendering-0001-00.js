async function render(stage) {
  stage.innerHTML = "";
  stage.style.cssText = "width:512px;height:512px;position:relative;overflow:hidden;background:#171413;";

  const svgNS = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(svgNS, "svg");
  svg.setAttribute("viewBox", "0 0 512 512");
  svg.setAttribute("width", "512");
  svg.setAttribute("height", "512");
  svg.style.display = "block";

  svg.innerHTML = `
    <defs>
      <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#29231f"/>
        <stop offset=".5" stop-color="#181515"/>
        <stop offset="1" stop-color="#0b0c0d"/>
      </linearGradient>
      <radialGradient id="glow" cx="50%" cy="35%" r="70%">
        <stop offset="0" stop-color="#746046" stop-opacity=".25"/>
        <stop offset=".52" stop-color="#332a24" stop-opacity=".10"/>
        <stop offset="1" stop-color="#000" stop-opacity="0"/>
      </radialGradient>
      <linearGradient id="table" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#392920"/>
        <stop offset=".18" stop-color="#1b1513"/>
        <stop offset="1" stop-color="#080909"/>
      </linearGradient>
      <linearGradient id="glassBottle" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#1c211e"/>
        <stop offset=".10" stop-color="#79847b"/>
        <stop offset=".17" stop-color="#252b29"/>
        <stop offset=".48" stop-color="#141a18"/>
        <stop offset=".75" stop-color="#313b34"/>
        <stop offset=".91" stop-color="#0d1110"/>
        <stop offset="1" stop-color="#5b645c"/>
      </linearGradient>
      <linearGradient id="whiskeyBottle" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#61290f"/>
        <stop offset=".12" stop-color="#b9611c"/>
        <stop offset=".31" stop-color="#e69632"/>
        <stop offset=".50" stop-color="#c4651e"/>
        <stop offset=".72" stop-color="#7f350e"/>
        <stop offset=".88" stop-color="#e18429"/>
        <stop offset="1" stop-color="#4b1d0b"/>
      </linearGradient>
      <linearGradient id="neckWhiskey" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#5a250d"/>
        <stop offset=".25" stop-color="#d67a25"/>
        <stop offset=".55" stop-color="#ef9a35"/>
        <stop offset=".8" stop-color="#8f410f"/>
        <stop offset="1" stop-color="#3d1a0a"/>
      </linearGradient>
      <linearGradient id="label" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#f8f1dc"/>
        <stop offset=".5" stop-color="#ddd0ae"/>
        <stop offset="1" stop-color="#f7eed8"/>
      </linearGradient>
      <linearGradient id="liquid" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#d88228"/>
        <stop offset=".18" stop-color="#a64b14"/>
        <stop offset=".78" stop-color="#6e280b"/>
        <stop offset="1" stop-color="#3c1609"/>
      </linearGradient>
      <linearGradient id="glassEdge" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#ffffff" stop-opacity=".85"/>
        <stop offset=".2" stop-color="#b5d5dc" stop-opacity=".16"/>
        <stop offset=".52" stop-color="#ffffff" stop-opacity=".05"/>
        <stop offset=".8" stop-color="#d9fbff" stop-opacity=".58"/>
        <stop offset="1" stop-color="#fff" stop-opacity=".12"/>
      </linearGradient>
      <radialGradient id="drink" cx="35%" cy="12%" r="100%">
        <stop offset="0" stop-color="#f0a145"/>
        <stop offset=".22" stop-color="#c66d1c"/>
        <stop offset=".68" stop-color="#81320d"/>
        <stop offset="1" stop-color="#3c160b"/>
      </radialGradient>
      <filter id="blur"><feGaussianBlur stdDeviation="10"/></filter>
      <filter id="shadow"><feGaussianBlur stdDeviation="5"/></filter>
      <filter id="fineShadow"><feGaussianBlur stdDeviation="2"/></filter>
    </defs>

    <rect width="512" height="512" fill="url(#bg)"/>
    <rect width="512" height="512" fill="url(#glow)"/>
    <path d="M0 346 C108 333 182 349 274 340 C361 333 431 344 512 325 L512 512 L0 512Z" fill="url(#table)"/>
    <path d="M0 363 C130 347 262 364 512 340" fill="none" stroke="#74513a" stroke-opacity=".25" stroke-width="2"/>
    <ellipse cx="252" cy="451" rx="184" ry="27" fill="#020303" opacity=".75" filter="url(#blur)"/>
    <ellipse cx="412" cy="451" rx="112" ry="20" fill="#020303" opacity=".72" filter="url(#blur)"/>

    <!-- bottle shadow -->
    <path d="M126 442 L133 190 Q136 171 154 166 L154 120 L181 120 L181 166 Q200 173 203 192 L213 440 Q211 456 195 461 L143 461 Q127 455 126 442Z"
      fill="#000" opacity=".65" transform="translate(7 7)" filter="url(#shadow)"/>

    <!-- bottle body -->
    <path d="M119 433 L127 199 Q128 177 149 168 L149 119 L186 119 L186 168 Q207 178 208 199 L218 433 Q219 455 199 461 L138 461 Q118 455 119 433Z"
      fill="url(#glassBottle)" stroke="#8a9587" stroke-opacity=".45" stroke-width="1.4"/>
    <path d="M124 426 L132 203 Q133 184 149 178 L149 131 L185 131 L185 178 Q200 185 202 204 L211 426 Q212 442 198 447 L140 447 Q123 441 124 426Z"
      fill="url(#whiskeyBottle)" opacity=".96"/>

    <!-- bottle reflective highlights -->
    <path d="M137 206 Q141 183 151 181 L151 429 Q149 441 141 441 Q134 435 136 409Z" fill="#ffca6d" opacity=".20"/>
    <path d="M147 128 L154 128 L154 173 Q148 180 145 190 L145 147Z" fill="#f6eed0" opacity=".34"/>
    <path d="M190 185 Q198 192 199 210 L207 420 Q205 434 199 437 L192 213Z" fill="#fff1b9" opacity=".11"/>
    <path d="M130 382 Q170 391 210 380 L212 418 Q174 430 125 416Z" fill="#421807" opacity=".25"/>

    <!-- neck -->
    <path d="M149 119 L149 74 Q149 68 155 65 L180 65 Q186 68 186 74 L186 119Z" fill="url(#neckWhiskey)" stroke="#89928a" stroke-opacity=".35"/>
    <path d="M153 72 L159 72 L159 118 L153 118Z" fill="#ffd06d" opacity=".22"/>
    <rect x="145" y="55" width="45" height="17" rx="3" fill="#202826" stroke="#a5a391" stroke-opacity=".55"/>
    <rect x="147" y="58" width="41" height="3" fill="#c4b37e" opacity=".9"/>
    <rect x="147" y="64" width="41" height="2" fill="#816d42" opacity=".8"/>
    <path d="M151 53 Q152 41 167 39 Q184 41 185 53Z" fill="#161b1b" stroke="#918f78" stroke-width="1"/>
    <path d="M157 47 L179 47" stroke="#c9b98b" stroke-width="1" opacity=".55"/>

    <!-- label -->
    <path d="M130 230 Q130 224 137 222 Q169 217 201 223 Q207 225 207 231 L209 365 Q209 372 202 374 Q168 380 132 373 Q126 371 127 364Z"
      fill="url(#label)" stroke="#967c55" stroke-width="1.4"/>
    <path d="M132 240 Q168 248 205 240" fill="none" stroke="#9c8356" stroke-width="1"/>
    <path d="M129 351 Q168 358 208 350" fill="none" stroke="#9c8356" stroke-width="1"/>
    <path d="M136 226 L137 370 M200 225 L201 371" stroke="#fffdf0" stroke-opacity=".7" stroke-width="1"/>
    <text x="168" y="246" text-anchor="middle" fill="#39352a" font-size="7" font-family="Georgia,serif" letter-spacing="2">THE BOSS HOG</text>
    <text x="168" y="277" text-anchor="middle" fill="#22251f" font-size="20" font-weight="bold" font-family="Georgia,serif" letter-spacing="1.2">WHISTLEPIG</text>
    <path d="M143 284 Q168 294 194 284" fill="none" stroke="#75613b" stroke-width="1"/>
    <text x="168" y="302" text-anchor="middle" fill="#56432b" font-size="8" font-family="Arial,sans-serif" font-weight="bold" letter-spacing="1.3">SMOKED BARREL-AGED</text>
    <text x="168" y="316" text-anchor="middle" fill="#242820" font-size="14" font-family="Georgia,serif" font-weight="bold" letter-spacing="3">RYE</text>
    <path d="M143 325 L193 325" stroke="#9b8053" stroke-width="1"/>
    <text x="168" y="340" text-anchor="middle" fill="#675335" font-size="6.5" font-family="Arial,sans-serif" letter-spacing="1">STRAIGHT RYE WHISKEY</text>
    <text x="168" y="359" text-anchor="middle" fill="#4b412d" font-size="7" font-family="Georgia,serif">ALC. 43% BY VOL.  •  750 ML</text>

    <!-- small crest -->
    <path d="M158 208 L168 198 L178 208 L175 219 L161 219Z" fill="#ad9460" stroke="#52462b" stroke-width="1"/>
    <path d="M163 207 Q168 201 173 207 L172 214 L164 214Z" fill="#3a3f31"/>
    <circle cx="168" cy="207" r="2" fill="#e0d1a0"/>

    <!-- rear empty glass -->
    <ellipse cx="350" cy="285" rx="50" ry="10" fill="#000" opacity=".2" filter="url(#fineShadow)"/>
    <path d="M306 277 L315 394 Q317 412 351 416 Q385 412 388 394 L397 277Z" fill="#9cc8d3" fill-opacity=".08" stroke="url(#glassEdge)" stroke-width="2"/>
    <ellipse cx="351" cy="277" rx="46" ry="13" fill="#bfe8ef" fill-opacity=".08" stroke="#dafaff" stroke-opacity=".6" stroke-width="2"/>
    <ellipse cx="351" cy="278" rx="38" ry="8" fill="#0c1011" fill-opacity=".5" stroke="#d7f5f5" stroke-opacity=".28"/>
    <path d="M312 284 L321 390 Q324 403 340 406" fill="none" stroke="#e7ffff" stroke-opacity=".42" stroke-width="2"/>
    <path d="M389 285 L381 391 Q377 404 362 407" fill="none" stroke="#e2ffff" stroke-opacity=".35" stroke-width="2"/>
    <path d="M322 331 Q350 340 382 330" fill="none" stroke="#c7e8eb" stroke-opacity=".16" stroke-width="2"/>

    <!-- foreground glass shadow -->
    <ellipse cx="421" cy="447" rx="71" ry="16" fill="#000" opacity=".68" filter="url(#fineShadow)"/>

    <!-- foreground whiskey glass liquid -->
    <path d="M365 335 L373 418 Q376 440 420 443 Q462 440 466 418 L474 335Z" fill="url(#drink)" opacity=".93"/>
    <ellipse cx="420" cy="335" rx="54" ry="15" fill="#a65316" opacity=".95"/>
    <ellipse cx="420" cy="332" rx="49" ry="11" fill="#e39b43"/>
    <ellipse cx="420" cy="330" rx="40" ry="7" fill="#6b270b" opacity=".8"/>

    <!-- ice / amber gleams -->
    <path d="M382 341 L399 334 L411 348 L402 366 L383 360Z" fill="#ffd985" opacity=".20" stroke="#ffe6a3" stroke-opacity=".3"/>
    <path d="M420 340 L443 334 L456 351 L441 370 L420 360Z" fill="#ffd684" opacity=".14" stroke="#fff1bd" stroke-opacity=".25"/>
    <path d="M398 375 Q425 387 454 373 L460 412 Q426 427 377 409 L380 375Z" fill="#70290b" opacity=".35"/>

    <!-- foreground tumbler -->
    <path d="M365 323 L373 418 Q375 442 420 446 Q465 442 468 418 L476 323Z"
      fill="#b6e0e8" fill-opacity=".10" stroke="url(#glassEdge)" stroke-width="2.4"/>
    <ellipse cx="420" cy="323" rx="56" ry="16" fill="#d8f7f7" fill-opacity=".09" stroke="#efffff" stroke-opacity=".8" stroke-width="2.4"/>
    <ellipse cx="420" cy="324" rx="49" ry="11" fill="none" stroke="#a3d0d4" stroke-opacity=".42" stroke-width="1.5"/>
    <path d="M371 331 L379 414 Q381 434 398 438" fill="none" stroke="#efffff" stroke-opacity=".58" stroke-width="2.2"/>
    <path d="M468 331 L460 415 Q458 434 441 439" fill="none" stroke="#e2ffff" stroke-opacity=".48" stroke-width="2.2"/>
    <path d="M379 418 Q420 435 460 417" fill="none" stroke="#e6ffff" stroke-opacity=".46" stroke-width="2"/>
    <path d="M387 340 L391 405" stroke="#fff" stroke-opacity=".16" stroke-width="3"/>
    <path d="M455 343 L449 408" stroke="#fff" stroke-opacity=".18" stroke-width="2"/>
    <ellipse cx="420" cy="440" rx="35" ry="5" fill="#ddffff" fill-opacity=".14"/>
    
    <!-- light flecks -->
    <circle cx="278" cy="173" r="1.4" fill="#e6ba79" opacity=".38"/>
    <circle cx="283" cy="188" r=".8" fill="#f6db9b" opacity=".28"/>
    <circle cx="289" cy="161" r=".7" fill="#f9d790" opacity=".25"/>
  `;

  stage.appendChild(svg);
}