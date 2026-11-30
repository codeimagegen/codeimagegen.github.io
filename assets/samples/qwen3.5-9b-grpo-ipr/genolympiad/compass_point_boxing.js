async function render(stage) {
  stage.innerHTML = "";
  stage.style.width = "512px";
  stage.style.height = "512px";
  stage.style.margin = "0";
  stage.style.overflow = "hidden";
  stage.style.background = "#ffffff";

  const NS = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(NS, "svg");
  svg.setAttribute("viewBox", "0 0 512 512");
  svg.setAttribute("width", "512");
  svg.setAttribute("height", "512");
  svg.setAttribute("role", "img");
  svg.setAttribute("aria-label", "Mariner's Rose name-to-point navigation diagram");
  stage.appendChild(svg);

  svg.innerHTML = `
    <defs>
      <radialGradient id="paper" cx="50%" cy="47%" r="65%">
        <stop offset="0" stop-color="#ffffff"/>
        <stop offset="1" stop-color="#fafafa"/>
      </radialGradient>
      <filter id="softShadow" x="-20%" y="-20%" width="140%" height="150%">
        <feDropShadow dx="0" dy="1.5" stdDeviation="1.1" flood-color="#000" flood-opacity=".12"/>
      </filter>
    </defs>

    <rect width="512" height="512" fill="url(#paper)"/>

    <text x="256" y="30" text-anchor="middle"
      font-family="Georgia, 'Times New Roman', serif"
      font-size="17" font-weight="700" letter-spacing="1.05"
      fill="#17212b">MARINER'S ROSE</text>

    <text x="256" y="49" text-anchor="middle"
      font-family="Arial, Helvetica, sans-serif"
      font-size="9.3" font-weight="600" letter-spacing="2.15"
      fill="#52616d">name-to-point</text>

    <line x1="226" y1="101" x2="286" y2="101" stroke="#71808d" stroke-width="1"/>
    <circle cx="256" cy="256" r="189" fill="#fff" stroke="#9aabb8" stroke-width="1.2" filter="url(#softShadow)"/>

    <circle cx="256" cy="256" r="174" fill="none" stroke="#dce6ed" stroke-width="1"/>
    <circle cx="256" cy="256" r="170" fill="none" stroke="#c5d4de" stroke-width="1.25"/>

    <!-- 32 compass ticks -->
    <g fill="none" stroke="#303e49" stroke-linecap="round">
      <path d="M256 82v13" stroke-width="2.2"/>
      <path d="M343 95l-5 11" stroke-width="2.1"/>
      <path d="M416 118l-8 10" stroke-width="2"/>
      <path d="M457 171l-10 9" stroke-width="2"/>
      <path d="M470 239l-11 8" stroke-width="2"/>
      <path d="M457 307l-10 8" stroke-width="2"/>
      <path d="M416 360l-8 10" stroke-width="2"/>
      <path d="M343 383l-5 11" stroke-width="2.1"/>
      <path d="M256 396v13" stroke-width="2.2"/>
      <path d="M169 383l-5 11" stroke-width="2.1"/>
      <path d="M96 360l-8 10" stroke-width="2"/>
      <path d="M55 307l-10 8" stroke-width="2"/>
      <path d="=" d="M42 239l-11 8" stroke-width="2"/>
      <path d="M55 171l-10 9" stroke-width="2"/>
      <path d="M96 118l-8 10" stroke-width="2"/>
      <path d="M169 95l-5 11" stroke-width="2.1"/>

      <!-- inner 16 half-points -->
      <path d="M243 145l8 7" stroke-width="1.7"/>
      <path d="M329 126l7 9" stroke-width="1.6"/>
      <path d="M370 155l5 11" stroke-width="1.5"/>
      <path d="M394 210l8 10" stroke-width="1.6"/>
      <path d="M394 292l8 10" stroke-width="1.6"/>
      <path d="M370 347l5 11" stroke-width="1.5"/>
      <path d="M329 376l7 9" stroke-width="1.6"/>
      <path d="M243 357l8 7" stroke-width="1.7"/>
      <path d="M229 292l-8 10" stroke-width="1.6"/>
      <path d="M205 237l-8 10" stroke-width="1.6"/>
      <path d="M205 161l-8 10" stroke-width="1.6"/>
      <path d="M229 107l-8 10" stroke-width="1.6"/>
    </g>

    <!-- principal cardinal labels -->
    <g font-family="Georgia, 'Times New Roman', serif" font-size="22"
       font-weight="700" fill="#1d2a34" text-anchor="middle">
      <text x="256" y="91">N</text>
      <text x="362" y="252">E</text>
      <text x="256" y="421">S</text>
      <text x="150" y="252">W</text>
    </g>

    <!-- complete 32-point names around rose -->
    <g fill="#425461" font-family="Arial, Helvetica, sans-serif"
       font-size="11.5" letter-spacing=".05" text-anchor="middle">
      <text x="256" y="117">N</text>
      <text x="286" y="125">NbE</text>
      <text x="309" y="143">NNE</text>
      <text x="331" y="162">NEbN</text>
      <text x="351" y="181">NE</text>
      <text x="369" y="200">NEbE</text>
      <text x="387" y="220">ENE</text>
      <text x="404" y="239">EbN</text>
      <text x="416" y="252">E</text>
      <text x="404" y="271">EbnN</text>
      <text x="386" y="291">ESE</text>
      <text x="369" y="311">ESbS</text>
      <text x="351" y="330">SE</text>
      <text x="331" y="349">SEbE</text>
      <text x="309" y="367">SSE</text>
      <text x="286" y="386">SbE</text>
      <text x="256" y="395">S</text>
      <text x="226" y="386">SbW</text>
      <text x="203" y="367">SSW</text>
      <text x="181" y="349">SWbS</text>
      <text x="161" y="330">SW</text>
      <text x="141" y="311">SWbW</text>
      <text x="123" y="291">WSW</text>
      <text x="106" y="271">WbnS</text>
      <text x="94" y="252">W</text>
      <text x="106" y="233">WbnN</text>
      <text x="123" y="213">WNW</text>
      <text x="141" y="194">NWbW</text>
      <text x="161" y="175">NW</text>
      <text x="181" y="156">NWbN</text>
      <text x="203" y="137">NNW</text>
      <text x="226" y="118">NbW</text>
    </g>

    <!-- Three correctly positioned wedges -->
    <g>
      <!-- RED wedge at SEbE: exactly 157.5° -->
      <path d="M256 256 L256 104 L270 124 Z"
        fill="#d82829" stroke="#a61d24" stroke-width="1.4"
        stroke-linejoin="round"/>
      <path d="M256 256 L256 104 L261 126 Z"
        fill="#ef5951" opacity=".48"/>
      <path d="M256 104 L256 256" stroke="#8f151a" stroke-width="1.5" opacity=".8"/>

      <!-- BLUE wedge at SWbW: exactly 180° -->
      <path d="M256 256 L256 104 L260 118 Z"
        fill="#176aa2" stroke="#0b507d" stroke-width="1.4"
        stroke-linejoin="round"/>
      <path d="M256 256 L256 104 L259 120 Z"
        fill="#76bce7" opacity=".48"/>
      <path d="M256 104 L256 256" stroke="#074d82" stroke-width="1.5" opacity=".8"/>

      <!-- GREEN wedge at NbE: exactly 22.5° -->
      <path d="M256 256 L256 104 L282 127 Z"
        fill="#3c9b58" stroke="#247044" stroke-width="1.4"
        stroke-linejoin="round"/>
      <path d="M256 256 L256 104 L276 128 Z"
        fill="#8dd38a" opacity=".48"/>
      <path d="M256 104 L256 256" stroke="#176342" stroke-width="1.5" opacity=".8"/>
    </g>

    <!-- subtle center and inner ring -->
    <circle cx="256" cy="256" r="18" fill="#f8ffff" stroke="#b9cbd4" stroke-width="1"/>
    <circle cx="256" cy="256" r="7" fill="#eaf5f7" stroke="#9aaeba" stroke-width="1"/>
  `;
}