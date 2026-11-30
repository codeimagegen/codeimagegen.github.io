async function render(stage) {
  stage.innerHTML = "";
  stage.style.width = "512px";
  stage.style.height = "512px";
  stage.style.position = "relative";
  stage.style.overflow = "hidden";
  stage.style.background = "#ffffff";

  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", "0 0 512 512");
  svg.setAttribute("width", "512");
  svg.setAttribute("height", "512");
  svg.setAttribute("role", "img");
  svg.setAttribute("aria-label", "Forest plot of four randomized trials of a post-operative painkiller");

  svg.innerHTML = `
    <rect width="512" height="512" fill="#fff"/>
    <line x1="12" y1="13" x2="492" y2="13" stroke="#777" stroke-width="1"/>
    <line x1="12" y2="499" x2="492" y2="499" stroke="#777" stroke-width="1"/>

    <g font-family="Arial, Helvetica, sans-serif">
      <text x="27" y="39" font-size="15" font-weight="700" letter-spacing="0.15" fill="#252525">Forest plot</text>
      <text x="28" y="58" font-size="11" fill="#666">Pain-score reduction, post-operative</text>

      <!-- x-axis ticks and scale -->
      <g font-size="9" fill="#444">
        <text x="28" y="18" font-weight="700">0</text>
        <text x="93" y="18" font-weight="700">1</text>
        <text x="158" y="18" font-weight="700">2</text>
        <text x="223" y="18" font-weight="700">3</text>
        <text x="288" y="18" font-weight="700">4</text>
        <text x="353" y="18" font-weight="700">5</text>
        <text x="418" y="18" font-weight="700">6</text>
      </g>

      <g stroke="#888" stroke-width="1">
        <line x1="18" y1="18" x2="18" y2="23"/>
        <line x1="83" y1="18" x2="83" y2="23"/>
        <line x1="148" y1="18" x2="148" y2="23"/>
        <line x1="213" y1="18" x2="213" y2="23"/>
        <line x1="278" y1="18" x2="278" y2="23"/>
        <line x1="343" y1="18" x2="343" y2="23"/>
        <line x1="408" y1="18" x2="408" y2="23"/>
      </g>

      <!-- y-axis ticks -->
      <g stroke="#777" stroke-width="1">
        <line x1="27" y1="113" x2="18" y2="113"/>
        <line x1="27" y1="184" x2="18" y2="184"/>
        <line x1="27" y1="255" x2="18" y2="255"/>
        <line x1="27" y1="326" x2="18" y2="326"/>
        <line x1="27" y1="397" x2="18" y2="397"/>
        <line x1="27" y1="468" x2="18" y2="468"/>
      </g>

      <!-- study rows -->
      ${[
        ["Aldana 2019", 3.47, .62, 25],
        ["Bellucci 2020", 1.92, .41, 30],
        ["Csorba 2021", 4.08, .87, 15],
        ["Duarte 2023", 2.61, .55, 30]
      ].map(([study, est, se, weight], i) => `
        <g>
          <text x="29" y="${103 + i * 71}" font-size="9.2" font-weight="700" fill="#222">
            ${study}
          </text>
          <text x="466" y="${103 + i * 71}" font-size="9" fill="#222">
            ${est.toFixed(2)}, SE ${se.toFixed(2)}, weight ${weight}%
          </text>

          <line x1="${270 - 1.96 * 15}" y1="${103 + i * 71 + 5}" x2="${310 + 1.96 * 15}" y2="${103 + i * 71 + 5}"
                stroke="#aaa" stroke-width="1.2"/>
          <line x1="${est * 60 - 90}" y1="${103 + i * 71 - 7}" x2="${est * 60 - 90}" y2="${103 + i * 71 + 20}"
                stroke="#444" stroke-width="1.2"/>
          <rect x="${est * 60 - 9}" y="${103 + i * 71 - 10}" width="18" height="20" rx="1" fill="#202020"/>

          <text x="467" y="${103 + i * 71 - 7}" font-size="9" fill="#222">
            ${(est - 1.96 * se).toFixed(2)}
          </text>
          <text x="467" y="${103 + i * 71 + 10}" font-size="9" fill="#222">
            ${(est + 1.96 * se).toFixed(2)}
          </text>
        </g>
      `).join("")}

      <!-- pooled line -->
      <line x1="239" y1="437" x2="315" y2="437" stroke="#aaa" stroke-width="1.2"/>
      <line x1="278.4" y1="425" x2="278.4" y2="449" stroke="#444" stroke-width="1.2"/>
      <polygon points="254,449 265,435 289,435 300,449" fill="#202020"/>

      <text x="466" y="441" font-size="9" font-weight="700" fill="#222">
        pooled estimate 3.09
      </text>
      <text x="27" y="479" font-size="9" fill="#666">
        Fixed-effects model
      </text>
    </g>
  `;

  stage.appendChild(svg);
}