async function render(stage) {
  stage.innerHTML = "";
  Object.assign(stage.style, {
    width: "512px",
    height: "512px",
    background: "#fff",
    position: "relative",
    overflow: "hidden"
  });

  const ns = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(ns, "svg");
  svg.setAttribute("viewBox", "0 0 512 512");
  svg.setAttribute("width", "512");
  svg.setAttribute("height", "512");
  svg.setAttribute("aria-label", "Forest plot comparing four randomised trials of a post-operative painkiller");
  svg.innerHTML = `
    <defs>
      <linearGradient id="paper" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#ffffff"/>
        <stop offset="1" stop-color="#fafafa"/>
      </linearGradient>
      <filter id="shadow" x="-30%" y="-30%" width="160%" height="170%">
        <feDropShadow dx="0" dy="1.5" stdDeviation="2.2" flood-color="#000" flood-opacity=".12"/>
      </filter>
      <filter id="softShadow">
        <feGaussianBlur stdDeviation="2"/>
      </filter>
    </defs>

    <rect width="512" height="512" fill="url(#paper)"/>

    <g transform="translate(350 17)">
      <rect x="0" y="0" width="163" height="122" rx="2" fill="white" stroke="#8d9295" stroke-width=".8"/>
      <text x="8" y="13" font-family="Arial, Helvetica, sans-serif" font-size="7.3" font-weight="700" fill="#3b4043" letter-spacing=".25">PAIN SCORE REDUCTION</text>
      <text x="8" y="25" font-family="Arial, Helvetica, sans-serif" font-size="5.6" fill="#73787a">POINTS (mean difference)</text>
      <path d="M8 39 H70.5" stroke="#8c9294" stroke-width=".65"/>
      <path d="M70.5 39 V25.5 M70.5 39 V52.5" stroke="#8c9294" stroke-width=".65"/>
      <rect x="73" y="22" width="15.5" height="13" fill="#d8dde0"/>
      <circle cx="80.75" cy="28.5" r="2.4" fill="#e9a41d"/>
      <rect x="73" y="43" width="15.5" height="13" fill="#d8dde0"/>
      <circle cx="80.75" cy="49.5" r="2.4" fill="#e9a41d"/>
      <text x="94" y="29.2" font-family="Arial, Helvetica, sans-serif" font-size="5.4" fill="#72777a">0</text>
      <text x="94" y="49.2" font-family="Arial, Helvetica, sans-serif" font-size="5.4" fill="#72777a">6</text>
      <path d="M78 31 H154" stroke="#8d9294" stroke-width=".55"/>
      <path d="M94 41.5 H154" stroke="#8d9294" stroke-width=".55"/>
      <text x="94" y="61" font-family="Arial, Helvetica, sans-serif" font-size="5.3" fill="#72777a" font-weight="700">Fixed-effect meta-analysis</text>
    </g>

    <text x="17" y="76" font-family="Arial, Helvetica, sans-serif" font-size="8" font-weight="700" fill="#252a2d" letter-spacing=".65">STUDIES</text>
    <text x="111" y="76" font-family="Arial, Helvetica, sans-serif" font-size="8" font-weight="700" fill="#252a2d" letter-spacing=".65">EFFECT</text>

    <g filter="url(#shadow)">
      <g transform="translate(16 90)">
        <text x="0" y="0" font-family="Arial, Helvetica, sans-serif" font-size="8.1" font-weight="600" fill="#1d2326">Aldana 2019</text>
        <text x="0" y="11" font-family="Arial, Helvetica, sans-serif" font-size="7.3" fill="#747a7c" font-weight="700">25%</text>
        <path d="M21 0 H83" stroke="#8d9294" stroke-width=".7"/>
        <rect x="24.7" y="-4" width="5" height="8" fill="#e9a41d"/>
        <line x1="17.7" y1="4" x2="67.3" y2="4" stroke="#252a2d" stroke-width=".7"/>
        <text x="89" y="2" font-family="Arial, Helvetica, sans-serif" font-size="6.5" fill="#353a3d">estimate</text>
        <text x="89" y="10" font-family="Arial, Helvetica, sans-serif" font-size="6.5" fill="#353a3d">3.47 [0.73, 6.21]</text>
      </g>

      <g transform="translate(16 135)">
        <text x="0" y="0" font-family="Arial, Helvetica, sans-serif" font-size="8.1" font-weight="600" fill="#1d2326">Bellucci 2020</text>
        <text x="0" y="11" font-family="Arial, Helvetica, sans-serif" font-size="7.3" fill="#747a7c" font-weight="700">30%</text>
        <path d="M21 0 H105" stroke="#8d9294" stroke-width=".7"/>
        <rect x="47.7" y="-4" width="5" height="8" fill="#e9a41d"/>
        <line x1="24.7" y1="4" x2="90.7" y2="4" stroke="#252a2d" stroke-width=".7"/>
        <text x="111" y="2" font-family="Arial, Helvetica, sans-serif" font-size="6.5" fill="#353a3d">estimate</text>
        <text x="111" y="10" font-family="Arial, Helvetica, sans-serif" font-size="6.5" fill="#353a3d">1.92 [0.72, 3.12]</text>
      </g>

      <g transform="translate(16 180)">
        <text x="0" y="0" font-family="Arial, Helvetica, sans-serif" font-size="8.1" font-weight="600" fill="#1d2326">Csorba 2021</text>
        <text x="0" y="11" font-family="Arial, Helvetica, sans-serif" font-size="7.3" fill="#747a7c" font-weight="700">15%</text>
        <path d="M21 0 H88" stroke="#8d9294" stroke-width=".7"/>
        <rect x="32.8" y="-4" width="5" height="8" fill="#e9a41d"/>
        <line x1="12.2" y1="4" x2="74.8" y2="4" stroke="#252a2d" stroke-width=".7"/>
        <text x="91" y="2" font-family="Arial, Helvetica, sans-serif" font-size="6.5" fill="#353a3d">estimate</text>
        <text x="91" y="10" font-family="Arial, Helvetica, sans-serif" font-size="6.5" fill="#353a3d">4.08 [1.02, 7.14]</text>
      </g>

      <g transform="translate(16 225)">
        <text x="0" y="0" font-family="Arial, Helvetica, sans-serif" font-size="8.1" font-weight="600" fill="#1d2326">Duarte 2023</text>
        <text x="0" y="11" font-family="Arial, Helvetica, sans-serif" font-size="7.3" fill="#747a7c" font-weight="700">30%</text>
        <path d="M21 0 H91" stroke="#8d9294" stroke-width=".7"/>
        <rect x="42.1" y="-4" width="5" height="8" fill="#e9a41d"/>
        <line x1="23.5" y1="4" x2="80.7" y2="4" stroke="#252a2d" stroke-width=".7"/>
        <text x="94" y="2" font-family="Arial, Helvetica, sans-serif" font-size="6.5" fill="#353a3d">estimate</text>
        <text x="94" y="10" font-family="Arial, Helvetica, sans-serif" font-size="6.5" fill="#353a3d">2.61 [1.25, 3.97]</text>
      </g>
    </g>

    <g transform="translate(16 351)">
      <text x="0" y="0" font-family="Arial, Helvetica, sans-serif" font-size="8" font-weight="700" fill="#252a2d" letter-spacing=".55">POOLED</text>
      <path d="M21 0 H164" stroke="#9a9e9f" stroke-width=".75"/>
      <polygon points="74,0 84,10 74,20 64,10" fill="#22292c"/>
      <line x1="64.2" y1="4" x2="83.8" y2="4" stroke="#686e71" stroke-width=".75"/>
      <text x="116" y="2" font-family="Arial, Helvetica, sans-serif" font-size="6.4" font-weight="700" fill="#263034">3.48</text>
    </g>

    <text x="17" y="493" font-family="Arial, Helvetica, sans-serif" font-size="5.6" fill="#8c9294" letter-spacing=".2">Pooled fixed-effect estimate</text>
  `;
  stage.appendChild(svg);
}