async function render(stage) {
  stage.style.width = "512px";
  stage.style.height = "512px";
  stage.style.display = "block";
  stage.style.overflow = "hidden";

  const clockNumbers = (cx, cy) =>
    Array.from({ length: 12 }, (_, i) => {
      const n = i + 1;
      const angle = (n * 30 - 90) * Math.PI / 180;
      const x = cx + Math.cos(angle) * 34;
      const y = cy + Math.sin(angle) * 34 + 4;
      return `<text x="${x}" y="${y}" text-anchor="middle" class="numeral">${n}</text>`;
    }).join("");

  stage.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512" role="img" aria-label="Travel poster featuring London and Tokyo clock towers showing the same instant">
      <defs>
        <linearGradient id="sky" x2="0" y2="1">
          <stop offset="0" stop-color="#c7e3e8"/>
          <stop offset="1" stop-color="#f3e8cf"/>
        </linearGradient>
        <linearGradient id="stone" x2="1" y2="1">
          <stop stop-color="#e8c998"/>
          <stop offset="1" stop-color="#b98152"/>
        </linearGradient>
        <linearGradient id="tokyo" x2="1" y2="1">
          <stop stop-color="#d86d4e"/>
          <stop offset="1" stop-color="#9f3e37"/>
        </linearGradient>
        <filter id="shadow" x="-30%" y="-30%" width="160%" height="170%">
          <feDropShadow dx="0" dy="4" stdDeviation="4" flood-color="#283b43" flood-opacity=".22"/>
        </filter>
        <pattern id="paper" width="18" height="18" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="3" r=".6" fill="#6f6753" opacity=".10"/>
          <circle cx="12" cy="13" r=".5" fill="#6f6753" opacity=".08"/>
        </pattern>
        <style>
          .numeral { font: 700 11px Georgia, serif; fill: #26373a; }
          .small { font: 700 8px Arial, sans-serif; letter-spacing: 2px; }
          .label { font: 700 15px Georgia, serif; letter-spacing: 2.3px; }
        </style>
      </defs>

      <rect width="512" height="512" fill="url(#sky)"/>
      <rect x="12" y="12" width="488" height="488" rx="4" fill="none" stroke="#52686a" stroke-width="1.5" opacity=".65"/>
      <rect x="19" y="19" width="474" height="474" fill="url(#paper)" opacity=".7"/>

      <circle cx="424" cy="79" r="25" fill="#eebd69" opacity=".9"/>
      <path d="M48 91c8-12 25-12 33 0 9-8 23-5 27 5H39c1-3 4-5 9-5Zm294-22c7-10 21-9 27 0 8-6 20-3 22 5h-56c1-3 3-4 7-5Z" fill="#fff8e8" opacity=".78"/>

      <g fill="#96b4ad" opacity=".45">
        <path d="M20 385h36v-34h18v34h14v-54h31v54h19v-30h25v30h27v-45h27v45h25v-32h30v32h22v-56h25v56h28v-34h34v34h35v58H20z"/>
      </g>
      <path d="M20 430h472v63H20z" fill="#637f70"/>
      <path d="M20 430h472" stroke="#d2bd8e" stroke-width="3"/>
      <path d="M31 455h450" stroke="#82977b" stroke-width="1" stroke-dasharray="3 8" opacity=".8"/>

      <!-- London clock tower -->
      <g filter="url(#shadow)" stroke-linejoin="round">
        <path d="M78 168h156v263H78z" fill="url(#stone)" stroke="#805d43" stroke-width="2"/>
        <path d="M69 163h174v15H69z" fill="#c49261" stroke="#805d43" stroke-width="2"/>
        <path d="M83 148h146v15H83z" fill="#e4c18b" stroke="#805d43" stroke-width="2"/>
        <path d="M91 135h130v13H91z" fill="#ab744d" stroke="#805d43" stroke-width="2"/>
        <path d="M104 134 156 79l52 55z" fill="#8a5c45" stroke="#67483b" stroke-width="2"/>
        <path d="M119 133 156 93l37 40z" fill="#d3a56e"/>
        <path d="M150 79h12V58h-12z" fill="#8a5c45"/>
        <path d="M153 58 156 43l3 15z" fill="#8a5c45"/>
        <path d="M85 146v-22l12-18 12 18v22M203 146v-22l12-18 12 18v22" fill="#c18a59" stroke="#805d43" stroke-width="2"/>
        <path d="M91 119h12v27H91zM209 119h12v27h-12z" fill="#e8c998"/>
        <path d="M96 124h3v13h-3zM214 124h3v13h-3z" fill="#557078"/>
        <path d="M78 178h156M78 319h156M78 371h156" stroke="#936844" stroke-width="1.2" opacity=".7"/>
        <path d="M91 188v125M221 188v125" stroke="#f1d9ac" stroke-width="2" opacity=".7"/>
        <path d="M96 338h120v31H96z" fill="#8e5d42" stroke="#704a39" stroke-width="2"/>
        <path d="M103 343h106v21H103z" fill="#f0d7a9"/>
        <text x="156" y="357" text-anchor="middle" class="small" fill="#67483b">LONDON</text>
        <path d="M91 386h130v45H91z" fill="#bc8958" stroke="#805d43" stroke-width="2"/>
        <path d="M103 397h16v34h-16zM193 397h16v34h-16z" fill="#557078" stroke="#805d43"/>
        <path d="M156 389v42" stroke="#805d43" stroke-width="2"/>
        <path d="M78 426h156v8H78z" fill="#8e6145"/>
        <path d="M88 184h15v11H88zM209 184h15v11h-15zM88 305h15v10H88zM209 305h15v10h-15z" fill="#557078" stroke="#805d43"/>
        <circle cx="156" cy="220" r="52" fill="#76513d" stroke="#f1d8a7" stroke-width="4"/>
        <circle cx="156" cy="220" r="46" fill="#f7edcf" stroke="#273c3e" stroke-width="2"/>
        <circle cx="156" cy="220" r="41" fill="none" stroke="#b7925e" stroke-width="1"/>
        ${clockNumbers(156, 220)}
        <path d="M156 220V185" stroke="#27383a" stroke-width="2.4" stroke-linecap="round"/>
        <path d="M156 220h25" stroke="#27383a" stroke-width="4" stroke-linecap="round"/>
        <circle cx="156" cy="220" r="3.5" fill="#a4493c"/>
      </g>

      <!-- Tokyo clock tower -->
      <g filter="url(#shadow)" stroke-linejoin="round">
        <path d="M278 168h156v263H278z" fill="#ead5ad" stroke="#784b3b" stroke-width="2"/>
        <path d="M269 163h174v15H269z" fill="url(#tokyo)" stroke="#784b3b" stroke-width="2"/>
        <path d="M283 148h146v15H283z" fill="#f0d7ac" stroke="#784b3b" stroke-width="2"/>
        <path d="M291 135h130v13H291z" fill="#b84e40" stroke="#784b3b" stroke-width="2"/>
        <path d="M281 134 356 94l75 40z" fill="#9f433b" stroke="#713d37" stroke-width="2"/>
        <path d="M292 130 356 99l64 31z" fill="#d27755"/>
        <path d="M278 135h156v7H278z" fill="#f0d7ac" stroke="#784b3b" stroke-width="1.5"/>
        <path d="M351 94h10V72h-10z" fill="#9f433b"/>
        <path d="M353 72 356 58l3 14z" fill="#9f433b"/>
        <path d="M281 148v-13M431 148v-13" stroke="#f2d5a5" stroke-width="3"/>
        <path d="M278 178h156M278 319h156M278 371h156" stroke="#a8664b" stroke-width="1.2" opacity=".7"/>
        <path d="M293 181v133M419 181v133" stroke="#c85c48" stroke-width="7"/>
        <path d="M300 181v133M412 181v133" stroke="#f0d7ac" stroke-width="2"/>
        <path d="M296 338h120v31H296z" fill="#a7473b" stroke="#784b3b" stroke-width="2"/>
        <path d="M303 343h106v21H303z" fill="#f5e7c7"/>
        <text x="356" y="357" text-anchor="middle" class="small" fill="#784b3b">TOKYO</text>
        <path d="M291 386h130v45H291z" fill="#d4b98d" stroke="#784b3b" stroke-width="2"/>
        <path d="M303 397h16v34h-16zM393 397h16v34h-16z" fill="#58747a" stroke="#784b3b"/>
        <path d="M356 389v42" stroke="#784b3b" stroke-width="2"/>
        <path d="M278 426h156v8H278z" fill="#a7473b"/>
        <path d="M288 184h15v11h-15zM409 184h15v11h-15zM288 305h15v10h-15zM409 305h15v10h-15z" fill="#58747a" stroke="#784b3b"/>
        <circle cx="356" cy="220" r="52" fill="#9a493d" stroke="#f3d9ae" stroke-width="4"/>
        <circle cx="356" cy="220" r="46" fill="#fff2d8" stroke="#273c3e" stroke-width="2"/>
        <circle cx="356" cy="220" r="41" fill="none" stroke="#bb8d58" stroke-width="1"/>
        ${clockNumbers(356, 220)}
        <path d="M356 220V184" stroke="#27383a" stroke-width="2.4" stroke-linecap="round"/>
        <path d="M356 220V197" stroke="#27383a" stroke-width="4.3" stroke-linecap="round"/>
        <circle cx="356" cy="220" r="3.5" fill="#a4493c"/>
      </g>

      <text x="256" y="472" text-anchor="middle" font-family="Georgia,serif" font-size="11" font-weight="700" letter-spacing="3" fill="#f4e7c9">TWO CITIES · ONE MOMENT</text>
    </svg>
  `;
}