async function render(stage) {
  stage.innerHTML = "";
  stage.style.cssText = "width:512px;height:512px;overflow:hidden;background:#090808;";
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", "0 0 512 512");
  svg.setAttribute("width", "512");
  svg.setAttribute("height", "512");
  svg.innerHTML = `
  <defs>
    <linearGradient id="velvet" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#241719"/>
      <stop offset=".35" stop-color="#100b0d"/>
      <stop offset=".72" stop-color="#241518"/>
      <stop offset="1" stop-color="#080708"/>
    </linearGradient>
    <radialGradient id="bowl" cx=".38" cy=".22" r=".9">
      <stop offset="0" stop-color="#f4f1df"/>
      <stop offset=".16" stop-color="#b9b4a4"/>
      <stop offset=".36" stop-color="#69665f"/>
      <stop offset=".57" stop-color="#d6d1c1"/>
      <stop offset=".76" stop-color="#5d5952"/>
      <stop offset="1" stop-color="#aaa69a"/>
    </radialGradient>
    <linearGradient id="steel" x1="0" y1="0" x2="1" y2=".15">
      <stop offset="0" stop-color="#373531"/>
      <stop offset=".12" stop-color="#e0ddcf"/>
      <stop offset=".27" stop-color="#736e64"/>
      <stop offset=".46" stop-color="#f1eee1"/>
      <stop offset=".63" stop-color="#68645b"/>
      <stop offset=".82" stop-color="#b9b5a9"/>
      <stop offset="1" stop-color="#3a3733"/>
    </linearGradient>
    <linearGradient id="steelBright" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#555149"/>
      <stop offset=".2" stop-color="#f4f1e3"/>
      <stop offset=".45" stop-color="#8d887c"/>
      <stop offset=".66" stop-color="#fff9e9"/>
      <stop offset="1" stop-color="#47443e"/>
    </linearGradient>
    <pattern id="grain" width="12" height="12" patternUnits="userSpaceOnUse">
      <path d="M0 5L12 2M-3 10L7 7M9 12L15 9" stroke="#fff" stroke-opacity=".035" stroke-width="1"/>
    </pattern>
    <filter id="shadow" x="-30%" y="-30%" width="160%" height="180%">
      <feGaussianBlur stdDeviation="6"/>
    </filter>
    <filter id="soft" x="-30%" y="-30%" width="160%" height="180%">
      <feGaussianBlur stdDeviation="1.3"/>
    </filter>
    <clipPath id="bowlClip">
      <path d="M42 82 C38 65 43 42 56 24 C63 14 74 9 85 11 C97 13 108 20 115 31 C128 51 132 75 127 92 C122 109 103 118 84 117 C65 116 46 106 42 82Z"/>
    </clipPath>
    <g id="spoon">
      <ellipse cx="86" cy="361" rx="43" ry="12" fill="#000" opacity=".65" filter="url(#shadow)" transform="rotate(-3 86 361)"/>
      <path d="M85 112 C85 126 86 137 86 151 L86 343 C86 356 78 367 69 370 C61 373 53 371 49 365 C46 360 47 354 51 349 L72 325 L72 152 L72 112Z" fill="url(#steel)" stroke="#302f2c" stroke-width="1.4"/>
      <path d="M72 115 L72 350" stroke="#fff" stroke-opacity=".48" stroke-width="2"/>
      <path d="M68 338 C72 351 77 355 85 355 C93 355 97 351 99 343 L99 327 C96 338 91 343 86 343 C81 343 78 339 75 329Z" fill="#4b4841" opacity=".48"/>
      <path d="M42 82 C38 65 43 42 56 24 C63 14 74 9 85 11 C97 13 108 20 115 31 C128 51 132 75 127 92 C122 109 103 118 84 117 C65 116 46 106 42 82Z" fill="url(#bowl)" stroke="#302e2a" stroke-width="1.5"/>
      <path d="M47 80 C43 63 49 43 61 28 C70 17 81 14 91 17 C103 20 113 30 120 42 C111 47 104 56 102 68 C99 84 92 100 81 108 C67 117 54 107 47 80Z" fill="#fff" opacity=".18" filter="url(#soft)"/>
      <path d="M42 82 C38 65 43 42 56 24 C63 14 74 9 85 11 C97 13 108 20 115 31 C128 51 132 75 127 92 C122 109 103 118 84 117 C65 116 46 106 42 82Z" fill="url(#grain)" opacity=".65"/>
      <g fill="none" stroke="url(#steelBright)" stroke-width="2.1">
        <path d="M59 18 C48 30 51 45 59 54 C67 63 65 75 60 86"/>
        <path d="M72 12 C67 26 74 35 72 48 C70 61 69 72 72 84"/>
        <path d="M86 11 C90 25 82 33 85 46 C88 57 94 65 91 79"/>
        <path d="M101 18 C108 28 99 37 103 49 C107 61 113 72 108 85"/>
      </g>
      <g stroke="#4b483e" stroke-opacity=".78" stroke-width="1.15" fill="none">
        <path d="M63 27 C52 36 57 47 67 49 C59 58 62 69 72 73"/>
        <path d="M77 19 C69 30 77 37 81 45 C76 55 82 64 86 73"/>
        <path d="M92 18 C85 30 95 37 96 46 C93 56 99 62 102 70"/>
        <path d="M108 26 C114 35 105 43 109 51 C114 60 108 68 104 76"/>
        <path d="M62 91 C55 99 61 107 69 110"/>
        <path d="M106 91 C114 98 108 106 101 110"/>
      </g>
      <g stroke="#e9e5d6" stroke-opacity=".8" stroke-width=".9">
        <path d="M63 27 C52 36 57 47 67 49 C59 58 62 69 72 73"/>
        <path d="M77 19 C69 30 77 37 81 45 C76 55 82 64 86 73"/>
        <path d="M92 18 C85 30 95 37 96 46 C93 56 99 62 102 70"/>
        <path d="M108 26 C114 35 105 43 109 51 C114 60 108 68 104 76"/>
      </g>
      <path d="M54 34 C63 29 74 27 84 29" stroke="#fff" stroke-opacity=".48" stroke-width="2" fill="none"/>
      <path d="M47 89 C52 103 62 111 73 113" stroke="#fff" stroke-opacity=".35" stroke-width="1.6" fill="none"/>
      <path d="M56 350 C57 346 60 343 63 340 L63 356" fill="none" stroke="#fff" stroke-opacity=".58" stroke-width="1.3"/>
    </g>
  </defs>
  <rect width="512" height="512" fill="url(#velvet)"/>
  <path d="M0 0H512V512H0Z" fill="url(#grain)" opacity=".5"/>
  <path d="M-40 470 C110 390 185 458 293 393 C385 337 457 354 558 281 L558 530H-40Z" fill="#060506" opacity=".45" filter="url(#shadow)"/>
  <path d="M18 70 C155 46 300 69 505 34" stroke="#9b6a6b" stroke-opacity=".09" fill="none" stroke-width="3"/>
  <g transform="translate(11 0) rotate(-13 86 360)"><use href="#spoon"/></g>
  <g transform="translate(110 -3) rotate(-10 86 360)"><use href="#spoon"/></g>
  <g transform="translate(209 -1) rotate(-7 86 360)"><use href="#spoon"/></g>
  <g transform="translate(308 1) rotate(-4 86 360)"><use href="#spoon"/></g>
  <g transform="translate(407 4) rotate(-1 86 360)"><use href="#spoon"/></g>
  <g transform="translate(506 10) rotate(2 86 360)"><use href="#spoon"/></g>
  <path d="M19 486 C165 448 340 460 510 430" stroke="#c89491" stroke-opacity=".08" fill="none" stroke-width="2"/>
  `;
  stage.appendChild(svg);
}