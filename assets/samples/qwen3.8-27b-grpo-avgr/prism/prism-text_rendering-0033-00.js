async function render(stage) {
  stage.innerHTML = "";
  stage.style.cssText = "width:512px;height:512px;overflow:hidden;position:relative;background:#e7e3dc;";
  
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", "0 0 512 512");
  svg.setAttribute("width", "512");
  svg.setAttribute("height", "512");
  svg.setAttribute("xmlns", "http://www.w3.org/2000/svg");
  svg.innerHTML = `
    <defs>
      <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#f3f0eb"/>
        <stop offset="1" stop-color="#d8d3cb"/>
      </linearGradient>
      <linearGradient id="boxFront" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#202124"/>
        <stop offset=".45" stop-color="#090a0c"/>
        <stop offset="1" stop-color="#25262a"/>
      </linearGradient>
      <linearGradient id="boxSide" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#0a0b0d"/>
        <stop offset="1" stop-color="#2d2e32"/>
      </linearGradient>
      <linearGradient id="blackPlastic" x1="0" y1="0" x2=".85" y2="1">
        <stop offset="0" stop-color="#515257"/>
        <stop offset=".13" stop-color="#17181b"/>
        <stop offset=".52" stop-color="#030405"/>
        <stop offset=".78" stop-color="#191a1e"/>
        <stop offset="1" stop-color="#020203"/>
      </linearGradient>
      <linearGradient id="blackSoft" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#33343a"/>
        <stop offset=".23" stop-color="#0b0c0e"/>
        <stop offset=".76" stop-color="#020304"/>
        <stop offset="1" stop-color="#24252a"/>
      </linearGradient>
      <filter id="shadow" x="-30%" y="-30%" width="160%" height="170%">
        <feGaussianBlur stdDeviation="8"/>
      </filter>
      <filter id="smallShadow" x="-30%" y="-30%" width="160%" height="170%">
        <feGaussianBlur stdDeviation="2.5"/>
      </filter>
      <pattern id="grain" width="8" height="8" patternUnits="userSpaceOnUse">
        <circle cx="1" cy="2" r=".45" fill="#fff" opacity=".04"/>
        <circle cx="6" cy="5" r=".4" fill="#fff" opacity=".035"/>
        <circle cx="3" cy="7" r=".3" fill="#000" opacity=".15"/>
      </pattern>
    </defs>

    <rect width="512" height="512" fill="url(#bg)"/>
    <ellipse cx="255" cy="458" rx="190" ry="27" fill="#77736d" opacity=".25" filter="url(#shadow)"/>
    <ellipse cx="253" cy="454" rx="155" ry="14" fill="#55514d" opacity=".18"/>

    <!-- box behind figure -->
    <polygon points="287,61 434,82 449,411 302,434" fill="#060708" opacity=".28" filter="url(#shadow)"/>
    <polygon points="280,55 425,76 439,400 294,425" fill="url(#boxSide)" stroke="#050607" stroke-width="2"/>
    <polygon points="150,77 294,55 294,425 151,448" fill="url(#boxFront)" stroke="#060708" stroke-width="2"/>
    <polygon points="150,77 294,55 425,76 281,98" fill="#34353a" stroke="#08090b" stroke-width="2"/>
    <polygon points="150,77 294,55 281,98 151,121" fill="#151619" opacity=".9"/>
    <path d="M153 122 L281 99 L423 81" fill="none" stroke="#53545a" stroke-opacity=".42" stroke-width="1"/>
    <rect x="151" y="77" width="140" height="370" fill="url(#grain)" opacity=".7"/>

    <!-- box typography -->
    <g fill="#f0efec">
      <text x="169" y="143" font-family="Arial Black,Arial,sans-serif" font-size="17" font-weight="900" letter-spacing="-1">BE@RBRICK</text>
      <text x="171" y="158" font-family="Arial,sans-serif" font-size="8" letter-spacing="1.4">™</text>
      <text x="169" y="184" font-family="Georgia,serif" font-size="12" font-style="italic">15th Anniversary</text>
      <path d="M170 194 H267" stroke="#d6d5d0" stroke-width=".7" opacity=".8"/>
    </g>

    <!-- printed bear outline on box -->
    <g transform="translate(166 205)" fill="none" stroke="#d8d7d3" stroke-width="1.7" opacity=".9">
      <circle cx="54" cy="35" r="25"/>
      <circle cx="37" cy="14" r="10"/>
      <circle cx="71" cy="14" r="10"/>
      <path d="M39 58 C31 65 29 75 30 87 L21 104 L32 110 L41 94 L40 130 L26 143 L34 153 L54 145 L64 145 L84 153 L92 143 L78 130 L77 94 L86 110 L97 104 L88 87 C89 75 87 65 79 58"/>
      <circle cx="46" cy="34" r="2.2" fill="#d8d7d3"/>
      <circle cx="63" cy="34" r="2.2" fill="#d8d7d3"/>
      <path d="M51 44 Q54 47 57 44"/>
    </g>

    <g transform="translate(169 390)" fill="#d8d7d3">
      <text font-family="Arial,sans-serif" font-size="5.4" letter-spacing=".25">PUCKELE ODES BUCKING  •  MEALIBS</text>
      <text y="10" font-family="Arial,sans-serif" font-size="5.4" letter-spacing=".2">CIMENES DE BAIMARES  •  CHOFF MORISSY</text>
      <text y="24" font-family="Arial,sans-serif" font-size="4.3" opacity=".8">A TOY BY BE@RBRICK — SPECIAL ANNIVERSARY EDITION</text>
    </g>

    <!-- box edge highlight -->
    <path d="M294 57 L294 423" stroke="#6a6b70" stroke-opacity=".42"/>
    <path d="M297 60 L297 419" stroke="#000" stroke-opacity=".55" stroke-width="2"/>

    <!-- figurine ground shadow -->
    <ellipse cx="203" cy="451" rx="73" ry="14" fill="#343235" opacity=".48" filter="url(#smallShadow)"/>

    <!-- bear figure -->
    <g>
      <!-- rear ears -->
      <circle cx="157" cy="160" r="27" fill="url(#blackSoft)" stroke="#020304" stroke-width="3"/>
      <circle cx="238" cy="160" r="27" fill="url(#blackSoft)" stroke="#020304" stroke-width="3"/>
      <circle cx="157" cy="160" r="13" fill="#050607"/>
      <circle cx="238" cy="160" r="13" fill="#050607"/>
      <path d="M145 145 Q156 132 169 145" fill="none" stroke="#686970" stroke-opacity=".43" stroke-width="2"/>
      <path d="M226 145 Q237 132 250 145" fill="none" stroke="#686970" stroke-opacity=".35" stroke-width="2"/>

      <!-- head -->
      <rect x="139" y="168" width="117" height="112" rx="34" fill="url(#blackPlastic)" stroke="#020304" stroke-width="3"/>
      <path d="M151 190 Q157 177 175 176" fill="none" stroke="#77787d" stroke-opacity=".34" stroke-width="3" stroke-linecap="round"/>
      <path d="M145 257 Q153 273 170 276" fill="none" stroke="#000" stroke-opacity=".55" stroke-width="3"/>
      <!-- face -->
      <ellipse cx="170" cy="218" rx="7" ry="8" fill="#08090a" stroke="#4a4b50" stroke-opacity=".65" stroke-width="1.3"/>
      <ellipse cx="225" cy="218" rx="7" ry="8" fill="#08090a" stroke="#4a4b50" stroke-opacity=".65" stroke-width="1.3"/>
      <circle cx="168" cy="216" r="1.5" fill="#aaa9a5"/>
      <circle cx="223" cy="216" r="1.5" fill="#aaa9a5"/>
      <ellipse cx="197.5" cy="239" rx="7.5" ry="5.5" fill="#050607"/>
      <path d="M197 244 Q192 250 185 247 M197 244 Q203 250 210 247" fill="none" stroke="#5a5b60" stroke-width="1.4"/>
      
      <!-- torso -->
      <path d="M150 274 Q197 257 244 274 L255 351 Q250 377 235 384 L160 384 Q145 377 140 351Z" fill="url(#blackSoft)" stroke="#020304" stroke-width="3"/>
      <path d="M157 280 Q196 266 237 280" fill="none" stroke="#55565c" stroke-opacity=".27" stroke-width="2"/>
      <path d="M151 346 Q198 357 249 345" fill="none" stroke="#050607" stroke-width="3" opacity=".85"/>
      <!-- belly label -->
      <ellipse cx="198" cy="325" rx="29" ry="23" fill="#0a0b0d" stroke="#383940" stroke-opacity=".72" stroke-width="1"/>
      <text x="198" y="322" text-anchor="middle" font-family="Arial Black,Arial,sans-serif" font-size="7.5" font-weight="900" fill="#d5d4d0">BE@R</text>
      <text x="198" y="332" text-anchor="middle" font-family="Arial Black,Arial,sans-serif" font-size="7.5" font-weight="900" fill="#d5d4d0">BRICK</text>
      <text x="198" y="340" text-anchor="middle" font-family="Arial,sans-serif" font-size="3.4" fill="#aaa9a7" letter-spacing=".45">15TH ANNIVERSARY</text>

      <!-- arms -->
      <path d="M151 284 Q126 291 123 321 L128 352 Q131 366 143 364 Q155 361 153 348 L151 322 Q154 309 165 304Z" fill="url(#blackPlastic)" stroke="#020304" stroke-width="3"/>
      <path d="M244 284 Q269 291 272 321 L267 352 Q264 366 252 364 Q240 361 242 348 L244 322 Q241 309 230 304Z" fill="url(#blackPlastic)" stroke="#020304" stroke-width="3"/>
      <path d="M128 347 Q137 353 151 347" fill="none" stroke="#66676c" stroke-opacity=".3" stroke-width="2"/>
      <path d="M244 347 Q258 353 267 347" fill="none" stroke="#66676c" stroke-opacity=".25" stroke-width="2"/>

      <!-- legs -->
      <path d="M151 378 Q174 369 196 380 L195 425 Q184 436 163 432 Q150 429 149 416Z" fill="url(#blackSoft)" stroke="#020304" stroke-width="3"/>
      <path d="M200 380 Q223 369 245 378 L248 416 Q247 429 234 432 Q213 436 201 425Z" fill="url(#blackSoft)" stroke="#020304" stroke-width="3"/>
      <path d="M153 414 Q174 422 195 415" fill="none" stroke="#050607" stroke-width="3"/>
      <path d="M201 415 Q223 422 246 414" fill="none" stroke="#050607" stroke-width="3"/>

      <!-- feet -->
      <path d="M148 418 Q169 409 196 421 L201 440 Q196 452 170 451 L145 445 Q136 436 148 418Z" fill="url(#blackPlastic)" stroke="#020304" stroke-width="3"/>
      <path d="M199 421 Q226 409 247 418 Q259 436 250 445 L225 451 Q199 452 194 440Z" fill="url(#blackPlastic)" stroke="#020304" stroke-width="3"/>
      <path d="M153 438 Q173 444 195 439" fill="none" stroke="#64656b" stroke-opacity=".3" stroke-width="1.5"/>
      <path d="M201 439 Q223 444 245 438" fill="none" stroke="#64656b" stroke-opacity=".28" stroke-width="1.5"/>
      <path d="M159 177 Q172 165 185 166 M211 166 Q226 165 240 178" fill="none" stroke="#85868b" stroke-opacity=".18" stroke-width="3" stroke-linecap="round"/>
      <rect x="139" y="168" width="117" height="274" fill="url(#grain)" opacity=".32"/>
    </g>

    <!-- subtle foreground light -->
    <path d="M0 470 Q130 450 280 463 Q398 473 512 449 L512 512 L0 512Z" fill="#fff" opacity=".1"/>
  `;
  stage.appendChild(svg);
}