async function render(stage) {
  stage.innerHTML = '';
  stage.style.cssText = 'width:512px;height:512px;overflow:hidden;background:#f4ead5;';

  const ticks = (cx, cy) => {
    let s = '';
    for (let i = 0; i < 60; i++) {
      const a = i * Math.PI / 30;
      const major = i % 5 === 0;
      const r1 = major ? 38.2 : 40.2;
      const r2 = 42;
      const x1 = cx + Math.sin(a) * r1;
      const y1 = cy - Math.cos(a) * r1;
      const x2 = cx + Math.sin(a) * r2;
      const y2 = cy - Math.cos(a) * r2;
      s += `<line x1="${x1.toFixed(2)}" y1="${y1.toFixed(2)}" x2="${x2.toFixed(2)}" y2="${y2.toFixed(2)}" stroke="#35535a" stroke-width="${major ? 1.25 : .55}" stroke-linecap="round"/>`;
    }
    return s;
  };

  const numerals = (cx, cy) => {
    let s = '';
    for (let n = 1; n <= 12; n++) {
      const a = n * Math.PI / 6;
      const x = cx + Math.sin(a) * 32.8;
      const y = cy - Math.cos(a) * 32.8;
      s += `<text x="${x.toFixed(2)}" y="${y.toFixed(2)}" text-anchor="middle" dominant-baseline="central" fill="#183c43" font-family="Georgia,serif" font-size="9.2" font-weight="700">${n}</text>`;
    }
    return s;
  };

  const face = (cx, cy) => `
    <circle cx="${cx + 2}" cy="${cy + 3}" r="49" fill="#173d43" opacity=".18"/>
    <circle cx="${cx}" cy="${cy}" r="49" fill="url(#clockRim)" stroke="#183f46" stroke-width="2.4"/>
    <circle cx="${cx}" cy="${cy}" r="44.7" fill="url(#clockFace)" stroke="#b68b48" stroke-width="1.4"/>
    <circle cx="${cx}" cy="${cy}" r="43.2" fill="none" stroke="#e1cda5" stroke-width=".8"/>
    ${ticks(cx, cy)}
    ${numerals(cx, cy)}
    <path d="M ${cx - 31} ${cy - 25} A 40 40 0 0 1 ${cx + 17} ${cy - 37}" fill="none" stroke="#fff" stroke-width="3" opacity=".42" stroke-linecap="round"/>
  `;

  const svg = `
  <svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512" role="img" aria-label="Travel poster with London and Tokyo clock towers. London shows three o'clock and Tokyo shows twelve o'clock." style="display:block;width:100%;height:100%">
    <defs>
      <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#f7e8c9"/>
        <stop offset=".55" stop-color="#d9e5d9"/>
        <stop offset="1" stop-color="#a9cbc3"/>
      </linearGradient>
      <linearGradient id="stone" x1="0" y1="0" x2="1" y2=".25">
        <stop offset="0" stop-color="#caa96d"/>
        <stop offset=".24" stop-color="#f0d49a"/>
        <stop offset=".65" stop-color="#d9b779"/>
        <stop offset="1" stop-color="#a88655"/>
      </linearGradient>
      <linearGradient id="stoneSide" x1="0" y1="0" x2="1" y2="0">
        <stop stop-color="#9a794d"/>
        <stop offset="1" stop-color="#c29b61"/>
      </linearGradient>
      <linearGradient id="brick" x1="0" y1="0" x2="1" y2=".2">
        <stop stop-color="#9d493c"/>
        <stop offset=".35" stop-color="#c66b51"/>
        <stop offset=".75" stop-color="#b65b46"/>
        <stop offset="1" stop-color="#813e38"/>
      </linearGradient>
      <linearGradient id="copper" x1="0" y1="0" x2="1" y2="1">
        <stop stop-color="#427f77"/>
        <stop offset=".45" stop-color="#78a393"/>
        <stop offset="1" stop-color="#285e5d"/>
      </linearGradient>
      <linearGradient id="clockRim" x1="0" y1="0" x2="1" y2="1">
        <stop stop-color="#f1d48e"/>
        <stop offset=".4" stop-color="#b78c47"/>
        <stop offset=".7" stop-color="#eed292"/>
        <stop offset="1" stop-color="#8d6a38"/>
      </linearGradient>
      <radialGradient id="clockFace" cx=".36" cy=".28" r=".85">
        <stop stop-color="#fffdf0"/>
        <stop offset=".78" stop-color="#f4e7c8"/>
        <stop offset="1" stop-color="#dcc89e"/>
      </radialGradient>
      <linearGradient id="glass" x1="0" y1="0" x2="1" y2="1">
        <stop stop-color="#b9d6cc"/>
        <stop offset="1" stop-color="#537c79"/>
      </linearGradient>
      <filter id="softShadow" x="-30%" y="-30%" width="160%" height="180%">
        <feDropShadow dx="0" dy="5" stdDeviation="4" flood-color="#173f43" flood-opacity=".24"/>
      </filter>
      <filter id="grain" x="0" y="0" width="100%" height="100%">
        <feTurbulence type="fractalNoise" baseFrequency=".75" numOctaves="3" seed="8"/>
        <feColorMatrix type="saturate" values="0"/>
      </filter>
      <clipPath id="posterClip"><rect x="12" y="12" width="488" height="488" rx="3"/></clipPath>
    </defs>

    <rect width="512" height="512" fill="#eee1c6"/>
    <g clip-path="url(#posterClip)">
      <rect x="12" y="12" width="488" height="488" fill="url(#sky)"/>

      <circle cx="397" cy="116" r="48" fill="#e99a64" opacity=".72"/>
      <circle cx="397" cy="116" r="39" fill="#efb477" opacity=".55"/>

      <g fill="none" stroke="#fff8e7" stroke-linecap="round" opacity=".65">
        <path d="M48 119 C71 105 87 111 98 121 C112 110 135 112 146 126" stroke-width="7"/>
        <path d="M272 91 C286 81 300 84 309 94 C321 84 337 86 345 98" stroke-width="5"/>
      </g>

      <g fill="#6f9f96" opacity=".34">
        <path d="M12 349 L42 333 L42 310 L55 310 L55 326 L79 314 L79 349 L104 336 L104 303 L119 303 L119 349 L145 328 L145 294 L160 294 L160 349 L188 323 L188 311 L203 311 L203 349 L229 337 L229 314 L244 314 L244 361 L12 361Z"/>
        <path d="M260 350 L260 329 L281 329 L281 303 L296 303 L296 340 L315 324 L315 293 L329 293 L329 346 L351 327 L351 309 L365 309 L365 345 L391 316 L391 287 L408 287 L408 341 L431 325 L431 301 L448 301 L448 342 L474 319 L474 293 L490 293 L490 358Z"/>
      </g>

      <path d="M211 362 L302 251 L321 276 L342 237 L437 362Z" fill="#709a91" opacity=".31"/>
      <path d="M275 290 L302 251 L321 276 L342 237 L373 278 L350 268 L340 279 L326 267 L314 291 L302 278Z" fill="#f4ead4" opacity=".72"/>

      <path d="M12 400 C91 376 161 396 231 386 C319 373 404 378 500 397 L500 500 L12 500Z" fill="#5c9187"/>
      <path d="M12 422 C108 404 163 426 246 411 C344 394 420 411 500 405 L500 500 L12 500Z" fill="#316c68"/>
      <path d="M12 441 C108 427 205 446 287 430 C369 414 439 429 500 424 L500 500 L12 500Z" fill="#214f53"/>

      <g fill="none" stroke="#f7e8ca" stroke-width="2" opacity=".33">
        <path d="M26 405 Q69 395 112 405 T198 405"/>
        <path d="M305 405 Q349 394 393 404 T481 404"/>
      </g>

      <!-- London tower -->
      <g filter="url(#softShadow)">
        <ellipse cx="150" cy="438" rx="67" ry="9" fill="#163f43" opacity=".3"/>

        <path d="M139 108 L150 73 L161 108Z" fill="#214e51"/>
        <path d="M147 75 L150 59 L153 75Z" fill="#b78b48"/>
        <circle cx="150" cy="58" r="2.5" fill="#d8b36b"/>
        <path d="M101 149 L115 124 L133 113 L150 91 L167 113 L185 124 L199 149Z" fill="#28585a"/>
        <path d="M111 143 L150 103 L189 143Z" fill="#3c6b67"/>
        <path d="M150 103 L150 143 L189 143Z" fill="#214d51" opacity=".72"/>
        <path d="M101 149 H199" stroke="#d0aa68" stroke-width="4"/>
        <path d="M107 137 L107 119 M193 137 L193 119" stroke="#b8955c" stroke-width="4"/>
        <path d="M104 120 L107 110 L110 120Z M190 120 L193 110 L196 120Z" fill="#244e51"/>

        <path d="M104 149 H196 L190 269 H110Z" fill="url(#stone)"/>
        <path d="M177 149 H196 L190 269 H177Z" fill="url(#stoneSide)" opacity=".7"/>
        <path d="M99 149 H201 V157 H99Z" fill="#e3c387"/>
        <path d="M103 158 H197" stroke="#8f7048" stroke-width="2"/>
        <path d="M104 252 H196 V269 H104Z" fill="#c49d64"/>
        <path d="M100 264 H200 V273 H100Z" fill="#e0bd7c"/>

        <g fill="#806c4d">
          <path d="M108 158 H115 V251 H108Z"/>
          <path d="M185 158 H192 V251 H185Z"/>
        </g>
        <g stroke="#f4dca6" stroke-width="2" opacity=".72">
          <path d="M112 162 V247 M188 162 V247"/>
        </g>

        <path d="M112 273 H188 V426 H112Z" fill="url(#stone)"/>
        <path d="M174 273 H188 V426 H174Z" fill="#a58253" opacity=".65"/>
        <path d="M106 273 H118 V426 H106Z M182 273 H194 V426 H182Z" fill="#c09b64"/>
        <path d="M103 273 H119 M181 273 H197 M103 417 H197" stroke="#edd099" stroke-width="4"/>

        <g fill="url(#glass)" stroke="#8e724d" stroke-width="2">
          <path d="M128 292 Q136 280 144 292 V321 H128Z"/>
          <path d="M156 292 Q164 280 172 292 V321 H156Z"/>
          <path d="M128 340 Q136 328 144 340 V369 H128Z"/>
          <path d="M156 340 Q164 328 172 340 V369 H156Z"/>
        </g>
        <g stroke="#d5b579" stroke-width="1.3">
          <path d="M136 286 V320 M128 302 H144 M164 286 V320 M156 302 H172"/>
          <path d="M136 334 V368 M128 350 H144 M164 334 V368 M156 350 H172"/>
        </g>
        <path d="M128 397 Q150 367 172 397 V426 H128Z" fill="#315d5c" stroke="#987749" stroke-width="3"/>
        <path d="M150 382 V426" stroke="#d2ae72" stroke-width="2"/>
        <path d="M97 426 H203 V437 H97Z" fill="#b18c5b"/>
        <path d="M91 437 H209 V443 H91Z" fill="#e0bd7e"/>
      </g>

      ${face(150, 205)}
      <!-- London: minute hand at twelve, hour hand at three -->
      <g stroke="#173c43" stroke-linecap="round">
        <line x1="150" y1="211" x2="150" y2="168" stroke-width="2.5"/>
        <line x1="145" y1="205" x2="176" y2="205" stroke-width="4.6"/>
      </g>
      <circle cx="150" cy="205" r="4.1" fill="#b56b48" stroke="#173c43" stroke-width="1.3"/>
      <circle cx="150" cy="205" r="1.2" fill="#f5dfae"/>

      <!-- Tokyo tower -->
      <g filter="url(#softShadow)">
        <ellipse cx="362" cy="438" rx="70" ry="9" fill="#163f43" opacity=".3"/>

        <path d="M359 93 L362 70 L365 93Z" fill="#b48b4e"/>
        <circle cx="362" cy="68" r="3" fill="#d7b16c"/>
        <path d="M310 147 Q315 119 338 108 Q350 99 362 91 Q374 99 386 108 Q409 119 414 147Z" fill="url(#copper)"/>
        <path d="M362 93 Q346 120 345 147 H314 Q319 119 339 109Z" fill="#83aa97" opacity=".45"/>
        <path d="M362 93 V146 M337 109 Q346 125 345 146 M387 109 Q378 125 379 146" fill="none" stroke="#285f5e" stroke-width="2" opacity=".75"/>
        <path d="M305 147 H419 V155 H305Z" fill="#eee0ba"/>
        <path d="M310 155 H414 V267 H310Z" fill="url(#brick)"/>
        <path d="M397 155 H414 V267 H397Z" fill="#793c36" opacity=".45"/>

        <g fill="#eadbb7">
          <path d="M307 155 H318 V267 H307Z"/>
          <path d="M406 155 H417 V267 H406Z"/>
          <path d="M309 162 H415 V169 H309Z"/>
          <path d="M307 250 H417 V260 H307Z"/>
          <path d="M304 262 H420 V272 H304Z"/>
        </g>
        <g stroke="#8e4439" stroke-width="1" opacity=".55">
          <path d="M319 180 H405 M319 197 H405 M319 215 H405 M319 232 H405"/>
          <path d="M333 169 V180 M375 169 V180 M349 180 V197 M391 180 V197 M329 197 V215 M371 197 V215 M351 215 V232 M394 215 V232"/>
        </g>

        <path d="M319 272 H405 V426 H319Z" fill="url(#brick)"/>
        <path d="M390 272 H405 V426 H390Z" fill="#793c36" opacity=".4"/>
        <path d="M313 272 H324 V426 H313Z M400 272 H411 V426 H400Z" fill="#e4d3ae"/>
        <path d="M316 282 H408 M316 331 H408 M316 382 H408" stroke="#e7d5b0" stroke-width="5"/>
        <g stroke="#834237" stroke-width="1" opacity=".55">
          <path d="M325 298 H399 M325 314 H399 M325 348 H399 M325 365 H399 M325 399 H399 M325 414 H399"/>
          <path d="M343 287 V298 M378 287 V298 M358 298 V314 M335 314 V331 M383 314 V331 M346 336 V348 M383 336 V348"/>
        </g>

        <g fill="url(#glass)" stroke="#eadbb8" stroke-width="3">
          <path d="M334 301 Q343 286 352 301 V323 H334Z"/>
          <path d="M372 301 Q381 286 390 301 V323 H372Z"/>
          <path d="M334 350 Q343 335 352 350 V374 H334Z"/>
          <path d="M372 350 Q381 335 390 350 V374 H372Z"/>
        </g>
        <g stroke="#d9c69f" stroke-width="1.5">
          <path d="M343 293 V323 M334 307 H352 M381 293 V323 M372 307 H390"/>
          <path d="M343 342 V374 M334 357 H352 M381 342 V374 M372 357 H390"/>
        </g>
        <path d="M340 426 V407 Q362 374 384 407 V426Z" fill="#285b5b" stroke="#eadbb8" stroke-width="4"/>
        <path d="M362 390 V426" stroke="#d5bd91" stroke-width="2"/>
        <path d="M307 426 H417 V437 H307Z" fill="#e2d0aa"/>
        <path d="M299 437 H425 V443 H299Z" fill="#b89d72"/>
      </g>

      ${face(362, 205)}
      <!-- Tokyo: both hands at twelve, with distinct widths and lengths -->
      <g stroke="#173c43" stroke-linecap="round">
        <line x1="362" y1="209" x2="362" y2="179" stroke-width="5"/>
        <line x1="362" y1="212" x2="362" y2="167" stroke-width="2.35"/>
      </g>
      <circle cx="362" cy="205" r="4.1" fill="#b56b48" stroke="#173c43" stroke-width="1.3"/>
      <circle cx="362" cy="205" r="1.2" fill="#f5dfae"/>

      <!-- Poster typography -->
      <g text-anchor="middle" fill="#214f53">
        <text x="256" y="43" font-family="'Trebuchet MS',Arial,sans-serif" font-size="12" font-weight="700" letter-spacing="5">ONE MOMENT</text>
        <text x="256" y="66" font-family="Georgia,serif" font-size="24" font-weight="700" letter-spacing="2">TWO CITIES</text>
      </g>
      <path d="M190 76 H232 M280 76 H322" stroke="#b67b54" stroke-width="1.5"/>
      <circle cx="256" cy="76" r="3" fill="#b67b54"/>

      <g>
        <path d="M76 453 H224 V488 H76Z" fill="#f3e4c6"/>
        <path d="M288 453 H436 V488 H288Z" fill="#f3e4c6"/>
        <path d="M82 458 H218 M294 458 H430" stroke="#c89b63" stroke-width="1"/>
        <text x="150" y="477" text-anchor="middle" fill="#204d51" font-family="'Trebuchet MS',Arial,sans-serif" font-size="18" font-weight="800" letter-spacing="3">LONDON</text>
        <text x="362" y="477" text-anchor="middle" fill="#204d51" font-family="'Trebuchet MS',Arial,sans-serif" font-size="18" font-weight="800" letter-spacing="3">TOKYO</text>
      </g>

      <rect x="12" y="12" width="488" height="488" filter="url(#grain)" opacity=".035" style="mix-blend-mode:multiply;pointer-events:none"/>
    </g>
    <rect x="12.75" y="12.75" width="486.5" height="486.5" rx="3" fill="none" stroke="#f9efdc" stroke-width="1.5"/>
  </svg>`;

  stage.innerHTML = svg;
}