async function render(stage) {
  stage.innerHTML = "";
  Object.assign(stage.style, {
    position: "relative",
    width: "512px",
    height: "512px",
    overflow: "hidden",
    background: "#d9dce0"
  });

  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", "0 0 512 512");
  svg.setAttribute("width", "512");
  svg.setAttribute("height", "512");
  svg.setAttribute("aria-label", "Transparent beaker containing supersaturated sodium chloride solution");

  const crystals = [
    [191,393,8,13,18],[208,403,6,10,8],[226,390,10,16,31],[246,404,7,12,-15],
    [267,392,11,17,12],[288,404,6,10,28],[306,390,9,14,-19],[325,400,7,11,9],
    [180,405,5,9,20],[218,378,5,9,-12],[256,385,6,11,17],[298,380,5,9,-10],
    [336,405,5,9,24],[198,370,4,7,-20],[235,367,5,8,15],[278,370,4,7,7],
    [316,369,4,8,-17],[207,415,5,9,13],[244,416,8,11,-8],[280,416,6,10,20],
    [318,415,5,8,-15],[255,432,5,9,8],[275,427,7,10,-18]
  ];

  const crystalMarkup = crystals.map(([x,y,w,h,r]) =>
    `<g transform="translate(${x} ${y}) rotate(${r})" filter="url(#crystalShadow)">
       <polygon points="${w/2},0 ${w},${h*.42} ${w*.58},${h} -${w*.08},${h*.82} -${w*.45},${h*.38}"
         fill="url(#crystal)" stroke="#fff" stroke-width=".75" opacity=".94"/>
       <polygon points="${w/2},0 ${w*.58},${h} ${w*.15},${h*.62}"
         fill="#dce8ed" opacity=".55"/>
       <path d="M${w/2} 1 L${w*.58} ${h-1}" stroke="#fff" stroke-width=".65" opacity=".8"/>
     </g>`
  ).join("");

  svg.innerHTML = `
    <defs>
      <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#dce1e5"/>
        <stop offset=".55" stop-color="#cdd1d5"/>
        <stop offset="1" stop-color="#aeb3b7"/>
      </linearGradient>
      <radialGradient id="light" cx=".45" cy=".25" r=".75">
        <stop offset="0" stop-color="#fff" stop-opacity=".9"/>
        <stop offset=".55" stop-color="#fff" stop-opacity=".16"/>
        <stop offset="1" stop-color="#7d858b" stop-opacity=".12"/>
      </radialGradient>
      <linearGradient id="table" x1="0" y1="0" x2="0" y2="1">
        <stop stop-color="#b7bcc0"/>
        <stop offset=".08" stop-color="#9da3a7"/>
        <stop offset=".22" stop-color="#c4c7c9"/>
        <stop offset="1" stop-color="#e0e1e1"/>
      </linearGradient>
      <linearGradient id="glass" x1="0" y1="0" x2="1" y2=".12">
        <stop stop-color="#fff" stop-opacity=".5"/>
        <stop offset=".09" stop-color="#dcecf1" stop-opacity=".1"/>
        <stop offset=".28" stop-color="#fff" stop-opacity=".34"/>
        <stop offset=".53" stop-color="#f4ffff" stop-opacity=".03"/>
        <stop offset=".77" stop-color="#b7c9ce" stop-opacity=".12"/>
        <stop offset=".93" stop-color="#fff" stop-opacity=".47"/>
        <stop offset="1" stop-color="#778b91" stop-opacity=".22"/>
      </linearGradient>
      <linearGradient id="liquid" x1="0" y1="0" x2="0" y2="1">
        <stop stop-color="#effcff" stop-opacity=".09"/>
        <stop offset=".55" stop-color="#d8eef3" stop-opacity=".06"/>
        <stop offset="1" stop-color="#bfd9df" stop-opacity=".17"/>
      </linearGradient>
      <linearGradient id="surface" x1="0" y1="0" x2="1" y2="0">
        <stop stop-color="#a8c9d1" stop-opacity=".18"/>
        <stop offset=".25" stop-color="#fff" stop-opacity=".66"/>
        <stop offset=".58" stop-color="#eaffff" stop-opacity=".2"/>
        <stop offset=".82" stop-color="#fff" stop-opacity=".62"/>
        <stop offset="1" stop-color="#8fb1ba" stop-opacity=".23"/>
      </linearGradient>
      <linearGradient id="edgeGlass" x1="0" y1="0" x2="1" y2="0">
        <stop stop-color="#536a70"/>
        <stop offset=".17" stop-color="#f5ffff"/>
        <stop offset=".5" stop-color="#aebfc3"/>
        <stop offset=".78" stop-color="#fff"/>
        <stop offset="1" stop-color="#56686d"/>
      </linearGradient>
      <linearGradient id="crystal" x1="0" y1="0" x2="1" y2="1">
        <stop stop-color="#fff"/>
        <stop offset=".35" stop-color="#e8f3f5"/>
        <stop offset=".68" stop-color="#c6dadd"/>
        <stop offset="1" stop-color="#f9ffff"/>
      </linearGradient>
      <filter id="shadow" x="-30%" y="-30%" width="160%" height="180%">
        <feGaussianBlur stdDeviation="11"/>
      </filter>
      <filter id="smallShadow" x="-40%" y="-40%" width="180%" height="180%">
        <feGaussianBlur stdDeviation="2.2"/>
      </filter>
      <filter id="crystalShadow" x="-100%" y="-100%" width="300%" height="300%">
        <feDropShadow dx="1" dy="2" stdDeviation="1.1" flood-color="#61787e" flood-opacity=".5"/>
      </filter>
      <filter id="blur8"><feGaussianBlur stdDeviation="8"/></filter>
      <filter id="blur2"><feGaussianBlur stdDeviation="2"/></filter>
      <clipPath id="beakerInterior">
        <path d="M169 118 L175 399 Q177 430 206 438 Q256 452 306 438 Q335 430 337 399 L343 118Z"/>
      </clipPath>
      <clipPath id="liquidClip">
        <path d="M175 275 Q256 284 337 275 L336 399 Q334 425 307 434 Q256 447 205 434 Q178 425 176 399Z"/>
      </clipPath>
    </defs>

    <rect width="512" height="512" fill="url(#bg)"/>
    <rect width="512" height="512" fill="url(#light)"/>
    <ellipse cx="256" cy="252" rx="180" ry="170" fill="#fff" opacity=".12" filter="url(#blur8)"/>
    <path d="M0 390 Q256 376 512 391 L512 512 L0 512Z" fill="url(#table)"/>
    <path d="M0 391 Q256 378 512 392" fill="none" stroke="#f5f6f6" stroke-width="2" opacity=".42"/>

    <ellipse cx="257" cy="446" rx="118" ry="20" fill="#566166" opacity=".28" filter="url(#shadow)"/>
    <ellipse cx="258" cy="440" rx="88" ry="10" fill="#53666b" opacity=".15" filter="url(#blur8)"/>

    <!-- liquid and crystalline precipitate -->
    <g clip-path="url(#liquidClip)">
      <rect x="172" y="271" width="169" height="173" fill="url(#liquid)"/>
      <rect x="174" y="279" width="166" height="155" fill="#dff4f7" opacity=".025"/>
      <path d="M185 292 Q222 319 192 432 L207 440 Q240 347 210 282Z"
            fill="#fff" opacity=".055" filter="url(#blur8)"/>
      <path d="M313 280 Q285 350 324 435 L307 440 Q292 345 328 275Z"
            fill="#91b9c1" opacity=".07" filter="url(#blur8)"/>
      <g opacity=".5">
        <circle cx="192" cy="318" r="1.2" fill="#fff"/>
        <circle cx="317" cy="339" r=".9" fill="#fff"/>
        <circle cx="231" cy="307" r=".8" fill="#fff"/>
        <circle cx="286" cy="323" r="1" fill="#fff"/>
        <circle cx="199" cy="352" r=".7" fill="#fff"/>
        <circle cx="308" cy="371" r=".8" fill="#fff"/>
      </g>
      <path d="M181 413 Q256 429 331 413 L331 443 L181 443Z" fill="#c6dfe3" opacity=".11"/>
      ${crystalMarkup}
    </g>

    <!-- beaker body -->
    <path d="M166 115 L172 399 Q174 430 205 440 Q256 455 307 440 Q338 430 340 399 L346 115Z"
          fill="url(#glass)" stroke="url(#edgeGlass)" stroke-width="2.5"/>

    <!-- inner glass refractions -->
    <g clip-path="url(#beakerInterior)">
      <path d="M181 130 C190 205 182 283 190 370 C193 400 203 417 218 424
               C197 354 201 204 207 124Z"
            fill="#fff" opacity=".12" filter="url(#blur8)"/>
      <path d="M317 123 C325 209 316 313 328 389 C330 403 324 416 313 424
               C324 328 310 201 306 122Z"
            fill="#79989f" opacity=".09" filter="url(#blur8)"/>
      <path d="M221 126 Q213 270 219 398" fill="none" stroke="#fff" stroke-width="2.2" opacity=".2"/>
      <path d="M293 126 Q301 253 293 397" fill="none" stroke="#fff" stroke-width="1.4" opacity=".17"/>
      <path d="M177 385 Q256 397 335 385 L334 411 Q256 424 178 411Z"
            fill="#fff" opacity=".045"/>
    </g>

    <!-- rim and lip -->
    <ellipse cx="256" cy="116" rx="91" ry="15.5" fill="#d7edf1" opacity=".13"/>
    <ellipse cx="256" cy="115" rx="91" ry="15.5" fill="none" stroke="url(#edgeGlass)" stroke-width="4"/>
    <ellipse cx="256" cy="114" rx="85" ry="11.2" fill="none" stroke="#fff" stroke-width="1.7" opacity=".65"/>
    <path d="M166 114 Q167 105 178 102 Q256 89 334 102 Q345 105 346 114"
          fill="none" stroke="#fff" stroke-width="2" opacity=".68"/>
    <path d="M170 117 Q256 132 342 117" fill="none" stroke="#668188" stroke-width="1.5" opacity=".55"/>
    <path d="M176 109 Q256 96 336 109" fill="none" stroke="#f9ffff" stroke-width="1.1" opacity=".85"/>

    <!-- graduation lines and engraved markings -->
    <g stroke="#789096" opacity=".55" fill="none">
      <path d="M310 181 H337" stroke-width="1.2"/>
      <path d="M313 231 H337" stroke-width="1"/>
      <path d="M314 281 H337" stroke-width="1.2"/>
      <path d="M315 331 H337" stroke-width="1"/>
      <path d="M317 381 H336" stroke-width="1.2"/>
    </g>
    <g fill="#667a7e" font-family="Georgia, serif" font-size="9" text-anchor="middle" opacity=".65">
      <text x="326" y="176">200</text>
      <text x="326" y="226">150</text>
      <text x="326" y="276">100</text>
      <text x="326" y="326">50</text>
    </g>
    <text x="211" y="193" fill="#63767a" font-family="Georgia, serif" font-size="14" opacity=".48">500 mL</text>
    <text x="199" y="208" fill="#63767a" font-family="Arial, sans-serif" font-size="6.5" letter-spacing="1" opacity=".4">Borosilicate</text>

    <!-- glass edge highlights -->
    <path d="M168 120 L174 397 Q176 428 207 438"
          fill="none" stroke="#fff" stroke-width="2.6" opacity=".58"/>
    <path d="M344 120 L338 399 Q336 428 306 438"
          fill="none" stroke="#456169" stroke-width="1.5" opacity=".5"/>
    <path d="M178 128 L182 357" fill="none" stroke="#fff" stroke-width="4" opacity=".3" filter="url(#blur2)"/>
    <path d="M334 132 L330 373" fill="none" stroke="#d7f2f6" stroke-width="2.2" opacity=".28"/>

    <!-- base -->
    <ellipse cx="256" cy="434" rx="67" ry="13" fill="none" stroke="#eaffff" stroke-width="2" opacity=".48"/>
    <ellipse cx="256" cy="438" rx="70" ry="11" fill="none" stroke="#5d777d" stroke-width="2.4" opacity=".6"/>
    <ellipse cx="256" cy="439" rx="61" ry="6.5" fill="#dbeef1" opacity=".14"/>
    <path d="M194 438 Q256 450 318 438" fill="none" stroke="#fff" stroke-width="1.5" opacity=".65"/>

    <!-- subtle reflected light beneath beaker -->
    <ellipse cx="247" cy="461" rx="55" ry="5" fill="#fff" opacity=".18" filter="url(#blur8)"/>
  `;

  stage.appendChild(svg);
  await new Promise(resolve => requestAnimationFrame(resolve));
}