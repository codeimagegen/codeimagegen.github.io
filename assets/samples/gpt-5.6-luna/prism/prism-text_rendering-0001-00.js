async function render(stage) {
  stage.innerHTML = "";
  stage.style.width = "512px";
  stage.style.height = "512px";
  stage.style.overflow = "hidden";
  stage.style.background = "#171311";

  const ns = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(ns, "svg");
  svg.setAttribute("viewBox", "0 0 512 512");
  svg.setAttribute("width", "512");
  svg.setAttribute("height", "512");
  svg.setAttribute("xmlns", ns);
  svg.innerHTML = `
    <defs>
      <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#161311"/>
        <stop offset=".55" stop-color="#241a16"/>
        <stop offset="1" stop-color="#0e0c0b"/>
      </linearGradient>
      <radialGradient id="halo" cx=".45" cy=".26" r=".8">
        <stop offset="0" stop-color="#76553c" stop-opacity=".34"/>
        <stop offset=".46" stop-color="#3c291f" stop-opacity=".13"/>
        <stop offset="1" stop-color="#080706" stop-opacity="0"/>
      </radialGradient>
      <linearGradient id="table" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#241a15"/>
        <stop offset="1" stop-color="#080706"/>
      </linearGradient>
      <linearGradient id="glassBottle" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#a1b0a5" stop-opacity=".18"/>
        <stop offset=".12" stop-color="#f4eee0" stop-opacity=".46"/>
        <stop offset=".25" stop-color="#d8d9ca" stop-opacity=".12"/>
        <stop offset=".55" stop-color="#fff7dc" stop-opacity=".08"/>
        <stop offset=".78" stop-color="#8d9a8e" stop-opacity=".26"/>
        <stop offset=".94" stop-color="#f6efdc" stop-opacity=".43"/>
        <stop offset="1" stop-color="#5b665d" stop-opacity=".2"/>
      </linearGradient>
      <linearGradient id="whiskey" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#d8892d"/>
        <stop offset=".35" stop-color="#aa4d15"/>
        <stop offset="1" stop-color="#552008"/>
      </linearGradient>
      <linearGradient id="whiskeyLight" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#6e260b"/>
        <stop offset=".3" stop-color="#d67b27"/>
        <stop offset=".62" stop-color="#f1ad4b"/>
        <stop offset="1" stop-color="#74300d"/>
      </linearGradient>
      <linearGradient id="label" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#eee5c8"/>
        <stop offset=".48" stop-color="#d9caa4"/>
        <stop offset="1" stop-color="#b8a47a"/>
      </linearGradient>
      <linearGradient id="metal" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#33251b"/>
        <stop offset=".2" stop-color="#af8050"/>
        <stop offset=".42" stop-color="#e0b576"/>
        <stop offset=".65" stop-color="#644324"/>
        <stop offset="1" stop-color="#1d1611"/>
      </linearGradient>
      <filter id="shadow" x="-40%" y="-40%" width="180%" height="200%">
        <feGaussianBlur stdDeviation="12"/>
      </filter>
      <filter id="soft" x="-30%" y="-30%" width="160%" height="160%">
        <feGaussianBlur stdDeviation="3"/>
      </filter>
      <filter id="glow">
        <feGaussianBlur stdDeviation="6"/>
      </filter>
      <pattern id="wood" width="90" height="20" patternUnits="userSpaceOnUse">
        <path d="M-10 10 Q20 3 53 11 T110 7" fill="none" stroke="#79513a" stroke-opacity=".13" stroke-width="1"/>
        <path d="M-20 17 Q25 11 75 18" fill="none" stroke="#0b0807" stroke-opacity=".35" stroke-width="2"/>
      </pattern>
    </defs>

    <rect width="512" height="512" fill="url(#bg)"/>
    <ellipse cx="257" cy="172" rx="280" ry="230" fill="url(#halo)"/>
    <path d="M0 341 Q118 322 246 342 T512 331 V512H0Z" fill="url(#table)"/>
    <rect y="344" width="512" height="168" fill="url(#wood)" opacity=".9"/>
    <ellipse cx="197" cy="451" rx="145" ry="26" fill="#000" opacity=".65" filter="url(#shadow)"/>
    <ellipse cx="383" cy="449" rx="110" ry="22" fill="#000" opacity=".7" filter="url(#shadow)"/>

    <!-- warm reflected light -->
    <ellipse cx="175" cy="310" rx="105" ry="145" fill="#d47e30" opacity=".07" filter="url(#glow)"/>
    <ellipse cx="405" cy="358" rx="74" ry="100" fill="#cc7629" opacity=".08" filter="url(#glow)"/>

    <!-- bottle -->
    <g>
      <path d="M142 142
               L142 116 Q142 105 151 99
               L157 94 L157 56 Q157 49 165 47
               L214 47 Q222 49 222 57
               L222 94 L230 100 Q239 106 239 117
               L239 143
               Q252 158 258 178
               L258 390
               Q258 415 239 425
               Q190 445 119 425
               Q101 418 100 393
               L100 179 Q104 158 119 145Z"
            fill="url(#glassBottle)" stroke="#c7c9b5" stroke-opacity=".38" stroke-width="2"/>
      <path d="M112 180 Q177 164 247 181 L247 386 Q246 411 229 417 Q171 432 122 416 Q111 410 111 391Z"
            fill="url(#whiskey)" opacity=".86"/>
      <path d="M116 206 Q173 190 245 206 L245 386 Q242 406 226 412 Q169 426 124 412 Q115 406 115 390Z"
            fill="url(#whiskeyLight)" opacity=".34"/>
      <path d="M132 169 Q132 134 149 124 L164 115 L164 62 L215 62 L215 115 L230 126 Q247 139 247 169"
            fill="none" stroke="#f5f1dc" stroke-opacity=".35" stroke-width="4"/>
      <path d="M116 184 Q132 173 133 205 L133 386" fill="none" stroke="#fff" stroke-opacity=".46" stroke-width="7"/>
      <path d="M229 176 Q239 184 239 211 L239 385" fill="none" stroke="#fff1ca" stroke-opacity=".22" stroke-width="4"/>
      <path d="M157 50 L222 50 L222 94 L157 94Z" fill="#3d2b20" stroke="#d0a46b" stroke-opacity=".5"/>
      <path d="M158 60 L221 60 M158 70 L221 70 M158 80 L221 80 M158 90 L221 90" stroke="#b88a50" stroke-opacity=".62" stroke-width="2"/>
      <rect x="153" y="92" width="73" height="18" rx="4" fill="url(#metal)" stroke="#c99d61" stroke-width="1"/>
      <path d="M154 101 Q190 106 225 101" fill="none" stroke="#f4d294" stroke-opacity=".7"/>
      
      <!-- bottle label -->
      <path d="M110 216 Q177 204 248 216 L248 346 Q179 359 110 346Z" fill="#5a321d" opacity=".35"/>
      <path d="M114 212 Q178 201 244 213 L244 340 Q180 350 114 339Z" fill="url(#label)" stroke="#825a35" stroke-width="2"/>
      <path d="M122 222 Q179 213 236 222 L236 331 Q180 339 122 331Z" fill="none" stroke="#734b2c" stroke-width="1.4"/>
      <path d="M128 238 Q179 230 230 238" fill="none" stroke="#8c673c" stroke-width="1"/>
      <text x="179" y="255" text-anchor="middle" font-family="Georgia,serif" font-size="22" font-weight="bold" letter-spacing="1.4" fill="#261c16">WHISTLEPIG</text>
      <text x="179" y="270" text-anchor="middle" font-family="Arial,sans-serif" font-size="7.2" font-weight="bold" letter-spacing="2.5" fill="#4d3323">STRAIGHT RYE WHISKEY</text>
      <path d="M139 280 H219" stroke="#80552f" stroke-width="1"/>
      <text x="179" y="299" text-anchor="middle" font-family="Georgia,serif" font-size="13" font-weight="bold" letter-spacing=".8" fill="#38251a">SMOKED</text>
      <text x="179" y="315" text-anchor="middle" font-family="Georgia,serif" font-size="13" font-weight="bold" letter-spacing=".8" fill="#38251a">BARREL-AGED RYE</text>
      <text x="179" y="329" text-anchor="middle" font-family="Arial,sans-serif" font-size="6.5" letter-spacing="1.7" fill="#5e4029">SMALL BATCH · 86 PROOF</text>
      
      <path d="M114 367 Q179 378 245 366" fill="none" stroke="#f6d18a" stroke-opacity=".25" stroke-width="3"/>
    </g>

    <!-- back tumbler -->
    <g>
      <ellipse cx="346" cy="338" rx="40" ry="10" fill="#d5d3c2" opacity=".27"/>
      <path d="M307 273 L385 273 L378 350 Q375 367 346 370 Q317 367 314 350Z"
            fill="#b9d0c6" fill-opacity=".13" stroke="#e6eee0" stroke-opacity=".7" stroke-width="2"/>
      <path d="M313 320 Q346 327 380 320 L377 350 Q373 364 346 366 Q319 364 316 350Z" fill="url(#whiskey)" opacity=".82"/>
      <ellipse cx="346" cy="320" rx="34" ry="7" fill="#c36b20" opacity=".72"/>
      <ellipse cx="346" cy="320" rx="31" ry="5" fill="#f1aa4d" opacity=".47"/>
      <path d="M316 281 L322 346" stroke="#fff" stroke-width="4" stroke-opacity=".42"/>
      <path d="M377 281 L372 347" stroke="#fff3dc" stroke-width="2" stroke-opacity=".3"/>
      <ellipse cx="346" cy="273" rx="39" ry="8" fill="none" stroke="#eaf0df" stroke-opacity=".72" stroke-width="2"/>
      <ellipse cx="346" cy="275" rx="32" ry="4" fill="#1c1713" opacity=".22"/>
    </g>

    <!-- foreground tumbler -->
    <g>
      <ellipse cx="415" cy="424" rx="60" ry="13" fill="#000" opacity=".55" filter="url(#soft)"/>
      <path d="M360 335 L471 335 L462 431 Q459 451 416 455 Q373 451 369 431Z"
            fill="#b9d2c8" fill-opacity=".15" stroke="#e9eee1" stroke-opacity=".75" stroke-width="2.3"/>
      <path d="M367 378 Q415 389 465 378 L461 429 Q457 448 416 451 Q376 448 372 429Z" fill="url(#whiskey)" opacity=".9"/>
      <path d="M368 383 Q415 394 464 383 L463 397 Q415 407 370 396Z" fill="#f2a541" opacity=".25"/>
      <ellipse cx="416" cy="378" rx="47" ry="10" fill="#bd5b17" opacity=".9"/>
      <ellipse cx="416" cy="378" rx="42" ry="7" fill="#ed9b3f" opacity=".55"/>
      <path d="M371 345 L380 427 Q382 441 391 445" fill="none" stroke="#fff" stroke-opacity=".48" stroke-width="6"/>
      <path d="M456 345 L450 429" fill="none" stroke="#fff0d3" stroke-opacity=".27" stroke-width="3"/>
      <path d="M372 398 Q415 408 462 398" fill="none" stroke="#ffd27b" stroke-opacity=".23" stroke-width="2"/>
      <ellipse cx="415" cy="335" rx="55" ry="10" fill="none" stroke="#edf0e3" stroke-opacity=".8" stroke-width="2.4"/>
      <ellipse cx="415" cy="337" rx="47" ry="6" fill="#160e0a" opacity=".2"/>
    </g>

    <!-- foreground glints and scattered warmth -->
    <circle cx="286" cy="424" r="2" fill="#e5a052" opacity=".6"/>
    <circle cx="300" cy="437" r="1.3" fill="#d58a3b" opacity=".55"/>
    <path d="M42 472 Q143 455 245 470" stroke="#b36b35" stroke-opacity=".15" fill="none"/>
  `;
  stage.appendChild(svg);
}