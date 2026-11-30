async function render(stage) {
  stage.innerHTML = "";
  stage.style.cssText = `
    width:512px;height:512px;overflow:hidden;background:#dfe8ef;
    position:relative;font-family:Arial,Helvetica,sans-serif;
  `;

  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", "0 0 512 512");
  svg.setAttribute("width", "512");
  svg.setAttribute("height", "512");
  svg.setAttribute("aria-label", "Berlin rooftop with a south-facing satellite dish and compass rose");

  svg.innerHTML = `
  <defs>
    <linearGradient id="sky" x2="0" y2="1">
      <stop offset="0" stop-color="#91b9d2"/>
      <stop offset=".62" stop-color="#dce9ee"/>
      <stop offset="1" stop-color="#f3eee4"/>
    </linearGradient>
    <linearGradient id="roof" x2="0" y2="1">
      <stop offset="0" stop-color="#777779"/>
      <stop offset="1" stop-color="#34373a"/>
    </linearGradient>
    <linearGradient id="metal" x2="0" y2="1">
      <stop offset="0" stop-color="#fbfbf9"/>
      <stop offset=".5" stop-color="#c9ced0"/>
      <stop offset="1" stop-color="#747b7f"/>
    </linearGradient>
    <linearGradient id="dish" x2=".8" y2="1">
      <stop offset="0" stop-color="#f8faf9"/>
      <stop offset=".45" stop-color="#bbc2c4"/>
      <stop offset="1" stop-color="#555d61"/>
    </linearGradient>
    <filter id="shadow" x="-30%" y="-30%" width="160%" height="170%">
      <feGaussianBlur stdDeviation="5"/>
    </filter>
    <filter id="soft" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="1.5"/>
    </filter>
    <pattern id="tiles" width="32" height="16" patternUnits="userSpaceOnUse">
      <rect width="32" height="16" fill="#65696b"/>
      <path d="M0 0h32M0 16h32M16 0v16" stroke="#7a7e80" stroke-width="1"/>
      <path d="M1 3h14M18 12h13" stroke="#575b5e" stroke-width="1"/>
    </pattern>
    <radialGradient id="sun">
      <stop offset="0" stop-color="#fff8d5" stop-opacity=".95"/>
      <stop offset=".45" stop-color="#fff3bd" stop-opacity=".35"/>
      <stop offset="1" stop-color="#fff3bd" stop-opacity="0"/>
    </radialGradient>
  </defs>

  <rect width="512" height="512" fill="url(#sky)"/>
  <circle cx="88" cy="74" r="82" fill="url(#sun)"/>

  <!-- distant Berlin city -->
  <g opacity=".75">
    <rect x="0" y="161" width="44" height="94" fill="#899398"/>
    <rect x="5" y="148" width="32" height="13" fill="#7a8589"/>
    <rect x="39" y="181" width="56" height="74" fill="#9ca5a7"/>
    <rect x="91" y="139" width="43" height="116" fill="#858f93"/>
    <rect x="100" y="128" width="25" height="12" fill="#737d81"/>
    <rect x="128" y="174" width="32" height="81" fill="#b0b6b5"/>
    <rect x="154" y="151" width="57" height="104" fill="#929a9c"/>
    <path d="M173 151v-48l18-13 18 13v48" fill="#8a9496"/>
    <rect x="213" y="171" width="39" height="84" fill="#a5abad"/>
    <rect x="252" y="132" width="58" height="123" fill="#828d91"/>
    <rect x="263" y="118" width="36" height="14" fill="#778287"/>
    <rect x="310" y="159" width="37" height="96" fill="#a3aaab"/>
    <rect x="346" y="126" width="50" height="129" fill="#899295"/>
    <path d="M358 126v-39l13-18 14 18v39" fill="#778287"/>
    <rect x="401" y="169" width="45" height="86" fill="#a0a7a8"/>
    <rect x="448" y="144" width="64" height="111" fill="#858e91"/>
    <g fill="#dce8e8" opacity=".7">
      <path d="M12 170h8v10h-8zm17 0h8v10h-8zm61-14h8v10h-8zm17 0h8v10h-8z"/>
      <path d="M268 150h10v13h-10zm19 0h10v13h-10zm95-3h9v12h-9zm19 0h9v12h-9z"/>
    </g>
  </g>

  <!-- Berlin TV tower silhouette -->
  <g opacity=".52">
    <path d="M285 184v-75h4v-28h-9l-2 14h-8l3 5h8v84z" fill="#687377"/>
    <path d="M276 84h23l-5-6h-13z" fill="#687377"/>
    <path d="M274 77h27" stroke="#687377" stroke-width="2"/>
  </g>

  <!-- parapet and rooftop -->
  <path d="M0 302H512V512H0z" fill="url(#roof)"/>
  <path d="M0 286H512V311H0z" fill="#4d5356"/>
  <path d="M0 286H512" stroke="#b3b8b8" stroke-width="3"/>
  <path d="M0 305H512" stroke="#252a2d" stroke-width="4"/>
  <path d="M0 323L512 323 512 512 0 512z" fill="url(#tiles)" opacity=".94"/>
  <path d="M0 340L512 340M0 384L512 384M0 428L512 428M0 472L512 472" stroke="#919394" stroke-width="1" opacity=".6"/>

  <!-- rooftop fixtures -->
  <g>
    <ellipse cx="94" cy="350" rx="48" ry="12" fill="#171b1d" opacity=".45" filter="url(#soft)"/>
    <path d="M53 349h80v13H53z" fill="#393e41"/>
    <path d="M60 347c0-12 11-20 24-20h29c13 0 23 8 23 20z" fill="#858b8d"/>
    <path d="M67 344c3-7 13-11 26-11h22c11 0 17 4 19 11z" fill="#b7b9b5"/>
    <path d="M72 337h62" stroke="#e2e2da" stroke-width="2" opacity=".8"/>
    <circle cx="77" cy="343" r="3" fill="#616669"/><circle cx="128" cy="343" r="3" fill="#616669"/>
  </g>

  <!-- dish shadow -->
  <ellipse cx="178" cy="423" rx="74" ry="18" fill="#111517" opacity=".55" filter="url(#shadow)"/>

  <!-- southward aim arrow behind dish -->
  <g>
    <path d="M177 320V447" stroke="#e2b84a" stroke-width="3" stroke-dasharray="7 6" opacity=".9"/>
    <path d="M166 446l11 16 11-16z" fill="#e2b84a"/>
  </g>

  <!-- dish support mast -->
  <g>
    <path d="M177 410L163 299h14l20 111z" fill="#4d5559" stroke="#252a2c" stroke-width="2"/>
    <path d="M164 407h34" stroke="#a6a8a5" stroke-width="4"/>
    <path d="M157 420h44" stroke="#33383a" stroke-width="6"/>
    <circle cx="170" cy="306" r="8" fill="#aeb4b2" stroke="#34393b" stroke-width="3"/>
  </g>

  <!-- satellite dish, face pointing right/south toward equator -->
  <g>
    <!-- back rim and bowl, side profile -->
    <path d="M83 287c15 30 38 45 73 46 29 1 56-9 82-31-12 48-38 72-76 73-35 1-60-20-79-51z"
          fill="url(#dish)" stroke="#3f484b" stroke-width="3"/>
    <path d="M84 286c18 19 45 28 78 28 25 0 49-7 76-20"
          fill="none" stroke="#f8faf8" stroke-width="7" opacity=".82"/>
    <path d="M89 291c19 24 44 36 77 37 26 1 50-8 74-24"
          fill="none" stroke="#697174" stroke-width="2"/>
    <path d="M94 301c19 20 44 28 73 28 23 0 46-7 65-19"
          fill="none" stroke="#d7dcda" stroke-width="2"/>
    <!-- feed horn and struts -->
    <path d="M247 294L205 324M247 294l-35 55M247 294l-69 14"
          stroke="#444c4f" stroke-width="3"/>
    <path d="M246 291l13 12-5 18-13-12z" fill="#e5e8e5" stroke="#384044" stroke-width="2"/>
    <circle cx="245" cy="293" r="7" fill="#656d6f" stroke="#262c2f" stroke-width="2"/>
    <!-- mounting bracket -->
    <path d="M196 330l10 12-44 42-11-9z" fill="#4a5154" stroke="#252a2c" stroke-width="2"/>
  </g>

  <!-- compass rose -->
  <g transform="translate(397 125)">
    <circle r="73" fill="#f6f4e8" opacity=".9" stroke="#555b5d" stroke-width="2"/>
    <circle r="61" fill="none" stroke="#9b8f70" stroke-width="1"/>
    <circle r="8" fill="#30383b" stroke="#e9dfbd" stroke-width="2"/>
    <path d="M0-56L9-13 0 0-9-13z" fill="#343b3d"/>
    <path d="M0 56L-9 13 0 0 9 13z" fill="#777b78"/>
    <path d="M-56 0L-13-9 0 0-13 9z" fill="#686e6b"/>
    <path d="M56 0L13-9 0 0 13 9z" fill="#686e6b"/>
    <path d="M-40-40L-10-13 0 0-10 10z" fill="#a49a81"/>
    <path d="M40 40L10 13 0 0 10-10z" fill="#a49a81"/>
    <path d="M40-40L10-13 0 0-10 10z" fill="#a49a81"/>
    <path d="M-40 40L-10 13 0 0 10-10z" fill="#a49a81"/>
    <g fill="#262e31" font-size="13" font-weight="bold" text-anchor="middle" dominant-baseline="middle">
      <text y="-68">N</text><text x="68">E</text><text y="76">S</text><text x="-68">W</text>
      <text x="47" y="-47">NE</text><text x="47" y="49">SE</text><text x="-47" y="49">SW</text><text x="-47" y="-47">NW</text>
    </g>
  </g>

  <!-- compass arrow reinforcing dish aim, no direction text -->
  <g transform="translate(397 125)">
    <path d="M0 18V65" stroke="#dfb544" stroke-width="4"/>
    <path d="M-9 58L0 72 9 58z" fill="#dfb544"/>
  </g>

  <!-- subtle foreground edge -->
  <path d="M0 505H512" stroke="#202527" stroke-width="8"/>
  `;

  stage.appendChild(svg);
}