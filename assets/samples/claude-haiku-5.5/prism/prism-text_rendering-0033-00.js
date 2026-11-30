async function render(stage) {
  stage.innerHTML = "";
  Object.assign(stage.style, {
    width: "512px",
    height: "512px",
    position: "relative",
    overflow: "hidden",
    background: "radial-gradient(ellipse at 50% 35%, #fbfbfa 0%, #e6e6e4 60%, #d2d2cf 100%)",
    fontFamily: "Helvetica, Arial, sans-serif"
  });

  const svgNS = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(svgNS, "svg");
  svg.setAttribute("viewBox", "0 0 512 512");
  svg.setAttribute("width", "512");
  svg.setAttribute("height", "512");
  svg.style.position = "absolute";
  svg.style.left = "0";
  svg.style.top = "0";

  svg.innerHTML = `
    <defs>
      <linearGradient id="blackVinyl" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#3a3a3a"/>
        <stop offset="0.35" stop-color="#101010"/>
        <stop offset="0.7" stop-color="#050505"/>
        <stop offset="1" stop-color="#1c1c1c"/>
      </linearGradient>
      <radialGradient id="specular" cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stop-color="#ffffff" stop-opacity="0.55"/>
        <stop offset="1" stop-color="#ffffff" stop-opacity="0"/>
      </radialGradient>
      <linearGradient id="boxFront" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#fbfbf9"/>
        <stop offset="1" stop-color="#e9e9e6"/>
      </linearGradient>
      <linearGradient id="boxSide" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#d9d9d5"/>
        <stop offset="1" stop-color="#c4c4c0"/>
      </linearGradient>
      <linearGradient id="boxTop" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#ffffff"/>
        <stop offset="1" stop-color="#eeeeeb"/>
      </linearGradient>
      <linearGradient id="floor" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#cfcfcb" stop-opacity="0"/>
        <stop offset="1" stop-color="#bdbdb9" stop-opacity="0.9"/>
      </linearGradient>
      <filter id="soft" x="-50%" y="-50%" width="200%" height="200%">
        <feGaussianBlur stdDeviation="8"/>
      </filter>
      <filter id="softSmall" x="-50%" y="-50%" width="200%" height="200%">
        <feGaussianBlur stdDeviation="2"/>
      </filter>
    </defs>

    <!-- Floor -->
    <rect x="0" y="440" width="512" height="72" fill="url(#floor)"/>

    <!-- Shadows -->
    <ellipse cx="160" cy="472" rx="105" ry="14" fill="#000" opacity="0.35" filter="url(#soft)"/>
    <polygon points="290,470 500,458 500,474 300,486" fill="#000" opacity="0.22" filter="url(#softSmall)"/>

    <!-- Bearbrick figure -->
    <g id="bearbrick">
      <!-- Legs -->
      <rect x="100" y="385" width="52" height="82" rx="10" fill="url(#blackVinyl)"/>
      <rect x="168" y="385" width="52" height="82" rx="10" fill="url(#blackVinyl)"/>
      <!-- Arms -->
      <rect x="58" y="215" width="34" height="140" rx="14" fill="url(#blackVinyl)"/>
      <rect x="230" y="215" width="34" height="140" rx="14" fill="url(#blackVinyl)"/>
      <!-- Body -->
      <rect x="84" y="200" width="152" height="195" rx="20" fill="url(#blackVinyl)"/>
      <!-- Ears -->
      <rect x="98" y="52" width="36" height="50" rx="6" fill="url(#blackVinyl)"/>
      <rect x="190" y="52" width="36" height="50" rx="6" fill="url(#blackVinyl)"/>
      <!-- Head -->
      <rect x="92" y="88" width="168" height="120" rx="22" fill="url(#blackVinyl)"/>
      <!-- Specular highlights -->
      <ellipse cx="128" cy="130" rx="22" ry="12" fill="url(#specular)" transform="rotate(-18 128 130)"/>
      <ellipse cx="140" cy="260" rx="14" ry="60" fill="url(#specular)" opacity="0.6"/>
      <ellipse cx="200" cy="300" rx="8" ry="50" fill="url(#specular)" opacity="0.35"/>
      <ellipse cx="78" cy="290" rx="6" ry="40" fill="url(#specular)" opacity="0.35"/>
      <ellipse cx="112" cy="420" rx="12" ry="30" fill="url(#specular)" opacity="0.3"/>
      <ellipse cx="212" cy="420" rx="12" ry="30" fill="url(#specular)" opacity="0.3"/>
      <ellipse cx="170" cy="100" rx="60" ry="10" fill="#ffffff" opacity="0.08"/>
      <!-- Subtle chest logo -->
      <rect x="132" y="250" width="56" height="10" rx="3" fill="#2a2a2a"/>
      <!-- Edge rim light -->
      <path d="M236 230 Q242 300 232 380" stroke="#ffffff" stroke-opacity="0.12" stroke-width="3" fill="none"/>
    </g>

    <!-- Packaging box -->
    <g id="box">
      <!-- Top -->
      <polygon points="290,250 320,234 500,234 470,250" fill="url(#boxTop)"/>
      <!-- Side -->
      <polygon points="470,250 500,234 500,456 470,472" fill="url(#boxSide)"/>
      <!-- Front -->
      <rect x="290" y="250" width="180" height="222" fill="url(#boxFront)" stroke="#bdbdb8" stroke-width="0.8"/>
      <!-- Front panel border -->
      <rect x="300" y="260" width="160" height="202" fill="none" stroke="#111" stroke-width="0.6" opacity="0.5"/>

      <!-- Bear outline graphic -->
      <g fill="none" stroke="#111" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round">
        <circle cx="352" cy="296" r="11"/>
        <circle cx="408" cy="296" r="11"/>
        <path d="M344 318 Q380 300 416 318 Q436 332 430 356 Q420 378 380 380 Q340 378 330 356 Q324 332 344 318 Z"/>
        <path d="M368 338 Q380 346 392 338"/>
        <circle cx="366" cy="332" r="2" fill="#111"/>
        <circle cx="394" cy="332" r="2" fill="#111"/>
        <path d="M376 344 Q380 348 384 344"/>
      </g>

      <!-- Logo text -->
      <text x="380" y="410" text-anchor="middle" font-size="20" font-weight="700" fill="#111" letter-spacing="0.5">BE@RBRICK™</text>
      <text x="380" y="428" text-anchor="middle" font-size="12" font-weight="600" fill="#222">15th Anniversary</text>

      <!-- Credits -->
      <text x="380" y="447" text-anchor="middle" font-size="6.5" fill="#333">Puckele Odes Buicking • Mealibs</text>
      <text x="380" y="458" text-anchor="middle" font-size="6.5" fill="#333">Cimenes de Baimares • Choff Morissy</text>
    </g>
  `;

  stage.appendChild(svg);

  // Subtle overall vignette
  const vignette = document.createElement("div");
  Object.assign(vignette.style, {
    position: "absolute",
    inset: "0",
    pointerEvents: "none",
    background: "radial-gradient(ellipse at center, rgba(0,0,0,0) 60%, rgba(0,0,0,0.12) 100%)"
  });
  stage.appendChild(vignette);

  return stage;
}