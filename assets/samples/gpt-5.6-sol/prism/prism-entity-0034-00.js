async function render(stage) {
  stage.innerHTML = "";
  Object.assign(stage.style, {
    position: "relative",
    overflow: "hidden",
    width: "512px",
    height: "512px",
    background: "#05080b"
  });

  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", "0 0 512 512");
  svg.setAttribute("width", "512");
  svg.setAttribute("height", "512");
  svg.setAttribute("role", "img");
  svg.setAttribute("aria-label", "A passionate singer playing acoustic guitar on a concert stage with a drummer behind him");

  svg.innerHTML = `
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#020609"/>
      <stop offset=".45" stop-color="#10171b"/>
      <stop offset="1" stop-color="#030507"/>
    </linearGradient>
    <radialGradient id="amberLight">
      <stop offset="0" stop-color="#fff8d6" stop-opacity=".95"/>
      <stop offset=".18" stop-color="#ffd85f" stop-opacity=".7"/>
      <stop offset=".55" stop-color="#e86a20" stop-opacity=".24"/>
      <stop offset="1" stop-color="#ef5b14" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="blueLight">
      <stop offset="0" stop-color="#bde9ff" stop-opacity=".9"/>
      <stop offset=".25" stop-color="#3e9fe1" stop-opacity=".45"/>
      <stop offset="1" stop-color="#156fae" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="beamGold" x1="0" y1="0" x2="0" y2="1">
      <stop stop-color="#fffbd5" stop-opacity=".45"/>
      <stop offset="1" stop-color="#f5a62e" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="beamBlue" x1="0" y1="0" x2=".2" y2="1">
      <stop stop-color="#cdefff" stop-opacity=".4"/>
      <stop offset="1" stop-color="#49aeda" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="skin" x1=".15" y1="0" x2=".85" y2="1">
      <stop stop-color="#f4c29b"/>
      <stop offset=".48" stop-color="#d99873"/>
      <stop offset="1" stop-color="#7d493c"/>
    </linearGradient>
    <linearGradient id="skinLit" x1="0" y1="0" x2="1" y2=".6">
      <stop stop-color="#ffe0b6"/>
      <stop offset=".42" stop-color="#d99569"/>
      <stop offset="1" stop-color="#633b35"/>
    </linearGradient>
    <linearGradient id="shirt" x1="0" y1="0" x2="1" y2="1">
      <stop stop-color="#24333a"/>
      <stop offset=".35" stop-color="#10191e"/>
      <stop offset="1" stop-color="#05080a"/>
    </linearGradient>
    <linearGradient id="guitarTop" x1=".1" y1=".1" x2=".9" y2=".9">
      <stop stop-color="#f6c16d"/>
      <stop offset=".22" stop-color="#c98236"/>
      <stop offset=".62" stop-color="#9b4f20"/>
      <stop offset="1" stop-color="#54200e"/>
    </linearGradient>
    <linearGradient id="guitarEdge">
      <stop stop-color="#3b160b"/>
      <stop offset=".5" stop-color="#9a4b1d"/>
      <stop offset="1" stop-color="#2a0e07"/>
    </linearGradient>
    <linearGradient id="neckWood" x1="0" y1="0" x2="0" y2="1">
      <stop stop-color="#714425"/>
      <stop offset=".5" stop-color="#2b1710"/>
      <stop offset="1" stop-color="#160b08"/>
    </linearGradient>
    <radialGradient id="drumHead">
      <stop offset="0" stop-color="#788188"/>
      <stop offset=".62" stop-color="#343d43"/>
      <stop offset="1" stop-color="#0b1013"/>
    </radialGradient>
    <filter id="glow" x="-100%" y="-100%" width="300%" height="300%">
      <feGaussianBlur stdDeviation="7"/>
    </filter>
    <filter id="soft" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.2"/>
    </filter>
    <filter id="shadow" x="-30%" y="-30%" width="180%" height="180%">
      <feDropShadow dx="3" dy="7" stdDeviation="5" flood-color="#000" flood-opacity=".75"/>
    </filter>
    <filter id="grain" x="0" y="0" width="100%" height="100%">
      <feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="3" seed="13" result="noise"/>
      <feColorMatrix in="noise" values="1 0 0 0 0
                                              0 1 0 0 0
                                              0 0 1 0 0
                                              0 0 0 .16 0"/>
    </filter>
    <clipPath id="stageClip"><rect width="512" height="512"/></clipPath>
  </defs>

  <g clip-path="url(#stageClip)">
    <rect width="512" height="512" fill="url(#bg)"/>
    <ellipse cx="72" cy="48" rx="155" ry="123" fill="url(#amberLight)" filter="url(#soft)"/>
    <ellipse cx="454" cy="48" rx="160" ry="135" fill="url(#blueLight)" filter="url(#soft)"/>
    <path d="M19 -20 L165 -20 L268 474 L118 474Z" fill="url(#beamGold)" opacity=".38"/>
    <path d="M371 -20 L510 -20 L421 454 L288 454Z" fill="url(#beamBlue)" opacity=".3"/>
    <path d="M262 -25 L310 -25 L343 420 L295 420Z" fill="#ffdb78" opacity=".06"/>

    <g opacity=".75">
      <circle cx="45" cy="49" r="17" fill="#ffd973" filter="url(#glow)"/>
      <circle cx="45" cy="49" r="5" fill="#fff9dc"/>
      <circle cx="449" cy="52" r="19" fill="#80d2ff" filter="url(#glow)"/>
      <circle cx="449" cy="52" r="5.5" fill="#e4f7ff"/>
      <circle cx="378" cy="95" r="7" fill="#e69538" opacity=".4" filter="url(#glow)"/>
      <circle cx="104" cy="113" r="8" fill="#d9f3ff" opacity=".3" filter="url(#glow)"/>
    </g>

    <g opacity=".35" fill="#c9e4f0">
      <circle cx="28" cy="183" r="2"/><circle cx="65" cy="225" r="1.3"/>
      <circle cx="467" cy="189" r="2"/><circle cx="482" cy="259" r="1.2"/>
      <circle cx="330" cy="67" r="1.5"/><circle cx="406" cy="144" r="1.1"/>
      <circle cx="174" cy="56" r="1"/><circle cx="267" cy="115" r="1.4"/>
    </g>

    <!-- rear stage rigging -->
    <g opacity=".28" stroke="#7c8b92" fill="none">
      <path d="M9 0L91 181M76 0L2 161M423 0L508 174M494 0L410 180" stroke-width="3"/>
      <path d="M14 38H83M426 38H501M29 74H69M443 76H487" stroke-width="2"/>
    </g>

    <!-- drummer, softened by depth -->
    <g opacity=".76" filter="url(#soft)">
      <ellipse cx="396" cy="456" rx="99" ry="18" fill="#000" opacity=".65"/>
      <g stroke="#636b6c" stroke-width="3">
        <path d="M373 331L349 474M414 328L438 475M391 349L392 481"/>
        <path d="M331 271L355 470M456 268L433 470"/>
      </g>
      <ellipse cx="333" cy="269" rx="48" ry="9" fill="#a78244" transform="rotate(-5 333 269)"/>
      <ellipse cx="333" cy="267" rx="45" ry="5" fill="#e1c678" opacity=".85" transform="rotate(-5 333 267)"/>
      <ellipse cx="452" cy="254" rx="44" ry="8" fill="#967036" transform="rotate(9 452 254)"/>
      <ellipse cx="452" cy="252" rx="41" ry="4" fill="#dec174" transform="rotate(9 452 252)"/>
      <path d="M377 191 Q394 180 409 193 L413 220 Q394 230 376 218Z" fill="#ae785c"/>
      <path d="M374 194 Q392 172 411 191 L407 201 Q392 194 375 204Z" fill="#22272b"/>
      <path d="M378 216 Q397 221 410 214 L424 289 L362 290Z" fill="#11191d"/>
      <path d="M368 232 Q342 253 327 272" stroke="#af7353" stroke-width="10" stroke-linecap="round"/>
      <path d="M410 230 Q434 239 455 255" stroke="#a96e50" stroke-width="10" stroke-linecap="round"/>
      <path d="M326 265L362 220M454 247L420 211" stroke="#d6b17f" stroke-width="3" stroke-linecap="round"/>
      <ellipse cx="379" cy="321" rx="34" ry="20" fill="url(#drumHead)" stroke="#8b9498" stroke-width="4"/>
      <ellipse cx="441" cy="323" rx="31" ry="18" fill="url(#drumHead)" stroke="#8b9498" stroke-width="4"/>
      <circle cx="401" cy="393" r="53" fill="url(#drumHead)" stroke="#7c898f" stroke-width="6"/>
      <circle cx="401" cy="393" r="42" fill="#151d21" stroke="#414d52"/>
      <circle cx="401" cy="393" r="9" fill="#92999b" opacity=".35"/>
    </g>

    <!-- singer ground shadow -->
    <ellipse cx="244" cy="496" rx="176" ry="27" fill="#000" opacity=".82"/>

    <!-- back arm -->
    <path d="M261 240 Q312 266 355 323 Q363 335 350 343 Q338 348 329 334
             Q292 289 247 277Z" fill="url(#skin)" filter="url(#shadow)"/>
    <path d="M338 329 Q355 329 374 345 Q382 353 375 362 Q367 370 357 361
             L340 346Z" fill="url(#skinLit)"/>

    <!-- torso -->
    <path d="M157 213 Q186 190 229 194 Q273 198 301 242
             L291 395 Q270 456 167 446 Q126 399 136 297 Q138 245 157 213Z"
          fill="url(#shirt)" filter="url(#shadow)"/>
    <path d="M162 215 Q183 201 203 202 L188 432 Q158 424 145 395 L139 278Z"
          fill="#33454a" opacity=".34"/>
    <path d="M239 204 Q268 216 292 250" fill="none" stroke="#768486" stroke-width="3" opacity=".22"/>
    <path d="M159 243 Q189 255 216 247M148 327 Q190 341 222 331"
          fill="none" stroke="#76858a" stroke-width="2" opacity=".17"/>

    <!-- neck -->
    <path d="M178 176 L177 218 Q191 239 216 218 L214 169Z" fill="url(#skinLit)"/>
    <path d="M179 187 Q194 198 213 184 L211 215 Q193 230 178 215Z" fill="#9e604c" opacity=".55"/>

    <!-- head -->
    <path d="M165 104 Q190 81 222 96 Q247 109 245 142
             Q243 169 225 190 Q210 206 188 193
             Q168 181 159 150 Q153 122 165 104Z"
          fill="url(#skinLit)" filter="url(#shadow)"/>
    <!-- ear -->
    <path d="M236 136 Q254 130 250 151 Q247 168 235 166Z" fill="#c48061"/>
    <path d="M241 142 Q247 140 244 153" fill="none" stroke="#845044" stroke-width="2"/>

    <!-- hair -->
    <path d="M158 129 Q149 101 172 86 Q194 70 223 85 Q246 94 249 117
             Q237 107 229 112 Q211 94 195 105 Q178 99 158 129Z"
          fill="#a78d70"/>
    <path d="M160 116 Q166 88 191 79 Q216 76 238 94
             Q215 86 204 97 Q183 88 160 116Z" fill="#d2bd9e"/>
    <path d="M170 98 Q178 79 191 78M184 98Q196 76 208 82M203 99Q219 82 232 94"
          fill="none" stroke="#eee0c2" stroke-width="4" stroke-linecap="round" opacity=".58"/>
    <path d="M157 121 Q163 106 174 101 L169 139Z" fill="#776352"/>

    <!-- facial structure -->
    <path d="M170 132 Q180 124 190 130" fill="none" stroke="#66473f" stroke-width="3"/>
    <path d="M211 127 Q222 121 231 128" fill="none" stroke="#60423b" stroke-width="3"/>
    <ellipse cx="181" cy="134" rx="4.4" ry="2.5" fill="#172127"/>
    <ellipse cx="220" cy="132" rx="4.2" ry="2.5" fill="#172127"/>
    <circle cx="182" cy="133" r=".9" fill="#d9f1f3"/>
    <circle cx="221" cy="131" r=".9" fill="#d9f1f3"/>
    <path d="M200 130 Q194 146 197 151 Q203 154 208 149"
          fill="none" stroke="#9d5c4c" stroke-width="2.4"/>
    <path d="M177 154 Q198 142 222 155 Q213 181 192 178 Q180 170 177 154Z"
          fill="#4e2426"/>
    <path d="M181 155 Q198 151 218 156 L216 161 Q197 158 183 162Z" fill="#f4d4bd"/>
    <path d="M187 172 Q201 164 212 173 Q199 181 187 172Z" fill="#b85f62"/>
    <path d="M169 145 Q169 177 190 190" fill="none" stroke="#efbd93" stroke-width="2" opacity=".7"/>
    <path d="M231 142 Q229 174 213 190" fill="none" stroke="#754339" stroke-width="3" opacity=".5"/>
    <path d="M174 181 Q192 197 214 188" fill="none" stroke="#704039" opacity=".45"/>

    <!-- guitar strap -->
    <path d="M172 215 Q231 271 288 387" fill="none" stroke="#13100e" stroke-width="17"/>
    <path d="M172 215 Q231 271 288 387" fill="none" stroke="#70533b" stroke-width="10"/>
    <path d="M176 219 Q232 273 284 382" fill="none" stroke="#b68b5b" stroke-width="2" opacity=".65"/>

    <!-- guitar neck behind body -->
    <g transform="rotate(-12 302 330)" filter="url(#shadow)">
      <path d="M282 312 L478 287 L482 309 L285 337Z" fill="url(#neckWood)"/>
      <path d="M285 315 L473 293" stroke="#c5a46f" stroke-width="1"/>
      <path d="M286 320 L475 298" stroke="#ecd1a0" stroke-width=".8"/>
      <path d="M287 326 L477 303" stroke="#8b7054" stroke-width=".8"/>
      <g stroke="#a79a82" stroke-width="1">
        <path d="M309 311L312 333"/><path d="M333 308L336 330"/>
        <path d="M357 305L360 327"/><path d="M381 302L384 324"/>
        <path d="M405 299L408 321"/><path d="M429 296L432 317"/>
        <path d="M452 293L455 314"/>
      </g>
      <path d="M474 286 L507 281 L510 306 L480 311Z" fill="#27130d"/>
      <circle cx="489" cy="285" r="3.5" fill="#c5b493"/>
      <circle cx="502" cy="286" r="3.5" fill="#c5b493"/>
      <circle cx="490" cy="307" r="3.5" fill="#c5b493"/>
      <circle cx="503" cy="303" r="3.5" fill="#c5b493"/>
    </g>

    <!-- guitar -->
    <g filter="url(#shadow)">
      <path d="M215 297 Q244 277 280 291 Q306 301 311 329
               Q315 350 297 367 Q333 390 326 427
               Q321 465 280 482 Q230 500 181 471
               Q144 448 151 408 Q156 377 187 365
               Q168 328 191 308 Q200 300 215 297Z"
            fill="url(#guitarEdge)"/>
      <path d="M217 302 Q245 285 274 296 Q298 304 301 330
               Q304 351 283 369 Q320 385 316 423
               Q312 454 276 470 Q233 488 190 463
               Q158 444 163 411 Q168 381 200 370
               Q178 336 198 315 Q205 307 217 302Z"
            fill="url(#guitarTop)" stroke="#e6ad5f" stroke-width="2"/>
      <path d="M205 306 Q234 294 251 299 Q214 375 194 453 Q168 436 168 412
               Q174 382 202 370 Q184 337 205 306Z" fill="#ffd887" opacity=".22"/>
      <ellipse cx="252" cy="373" rx="34" ry="38" fill="#2a120c" transform="rotate(-8 252 373)"/>
      <ellipse cx="252" cy="373" rx="28" ry="31" fill="#080706" transform="rotate(-8 252 373)"/>
      <ellipse cx="252" cy="373" rx="39" ry="44" fill="none" stroke="#e7b668" stroke-width="3" opacity=".7"/>
      <ellipse cx="252" cy="373" rx="43" ry="48" fill="none" stroke="#5e2c17" stroke-width="2"/>
      <path d="M252 337 L263 445" stroke="#ead9b9" stroke-width=".8"/>
      <path d="M248 337 L258 445" stroke="#c6ad87" stroke-width=".7"/>
      <path d="M244 337 L253 445" stroke="#ffe7bb" stroke-width=".8"/>
      <path d="M239 338 L248 446" stroke="#8f795f" stroke-width=".7"/>
      <rect x="233" y="437" width="48" height="10" rx="3" fill="#29140c" transform="rotate(-5 257 442)"/>
      <path d="M184 399 Q219 412 306 394" fill="none" stroke="#fff0b6" stroke-width="2" opacity=".23"/>
      <path d="M190 449 Q240 478 291 451" fill="none" stroke="#4d1f0e" stroke-width="3" opacity=".7"/>
    </g>

    <!-- strumming arm -->
    <path d="M147 235 Q127 264 141 315 Q155 352 187 381
             Q198 390 209 379 Q217 369 204 358
             Q180 330 171 301 Q166 270 179 250Z"
          fill="url(#skinLit)" filter="url(#shadow)"/>
    <path d="M185 365 Q198 357 218 367 Q237 378 252 390
             Q260 398 254 407 Q247 415 236 408
             Q215 394 193 390 Q179 384 185 365Z" fill="url(#skinLit)"/>
    <path d="M213 373 Q230 379 253 396M207 381 Q226 388 248 404"
          fill="none" stroke="#754439" stroke-width="2" opacity=".6"/>

    <!-- fretting hand -->
    <path d="M350 326 Q366 313 390 307 Q403 306 405 318
             Q406 329 394 332 Q373 334 360 344Z" fill="url(#skinLit)"/>
    <path d="M372 314L400 312M370 321L401 320M373 329L397 327"
          stroke="#75493f" stroke-width="2" stroke-linecap="round"/>

    <!-- microphone and stand -->
    <g filter="url(#shadow)">
      <path d="M127 512 L166 172" stroke="#1a2022" stroke-width="7"/>
      <path d="M127 512 L166 172" stroke="#596267" stroke-width="2"/>
      <path d="M165 171 L198 156" stroke="#171c1f" stroke-width="7"/>
      <path d="M165 169 L198 154" stroke="#778085" stroke-width="2"/>
      <g transform="rotate(-18 205 150)">
        <rect x="193" y="142" width="48" height="18" rx="9" fill="#111618"/>
        <rect x="198" y="144" width="28" height="14" rx="7" fill="#4f585b"/>
        <g stroke="#aab1b0" stroke-width="1" opacity=".7">
          <path d="M202 145V157M207 144V158M212 144V158M217 145V157"/>
        </g>
      </g>
    </g>

    <!-- stage foreground -->
    <path d="M0 486 Q124 472 245 490 Q390 470 512 486 L512 512 L0 512Z" fill="#080a0b"/>
    <g opacity=".35">
      <circle cx="53" cy="493" r="8" fill="#f0a23b" filter="url(#glow)"/>
      <circle cx="459" cy="488" r="10" fill="#5ac4ff" filter="url(#glow)"/>
    </g>

    <!-- atmospheric highlights -->
    <path d="M159 101 Q178 72 216 79" fill="none" stroke="#fff3cf" stroke-width="3" opacity=".28"/>
    <path d="M142 240 Q126 291 146 334" fill="none" stroke="#ffd486" stroke-width="3" opacity=".18"/>
    <path d="M300 304 Q315 340 291 366" fill="none" stroke="#ffe4a2" stroke-width="2" opacity=".22"/>

    <rect width="512" height="512" filter="url(#grain)" opacity=".22" pointer-events="none"/>
    <rect x="1" y="1" width="510" height="510" fill="none" stroke="#000" stroke-width="18" opacity=".2"/>
  </g>`;

  stage.appendChild(svg);
}