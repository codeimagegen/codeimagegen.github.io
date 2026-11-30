async function render(stage) {
  stage.innerHTML = "";
  stage.style.cssText = "width:512px;height:512px;overflow:hidden;position:relative;background:#edf1f3;";

  const svgNS = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(svgNS, "svg");
  svg.setAttribute("viewBox", "0 0 512 512");
  svg.setAttribute("width", "512");
  svg.setAttribute("height", "512");
  svg.style.display = "block";

  svg.innerHTML = `
    <defs>
      <filter id="shadow" x="-20%" y="-20%" width="140%" height="150%">
        <feDropShadow dx="0" dy="5" stdDeviation="6" flood-color="#84919a" flood-opacity=".28"/>
      </filter>
      <linearGradient id="paper" x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stop-color="#fffefb"/>
        <stop offset="1" stop-color="#faf9f4"/>
      </linearGradient>
      <linearGradient id="bluehead" x1="0" x2="1">
        <stop offset="0" stop-color="#295b78"/>
        <stop offset="1" stop-color="#367293"/>
      </linearGradient>
    </defs>

    <rect width="512" height="512" fill="#edf1f3"/>
    <rect x="42" y="31" width="428" height="450" rx="3" fill="url(#paper)" filter="url(#shadow)"/>
    <rect x="42" y="31" width="428" height="8" rx="3" fill="#d7a731"/>

    <text x="72" y="82" fill="#19384a" font-family="Arial, Helvetica, sans-serif" font-size="29" font-weight="700" letter-spacing="1.8">REPORT CARD</text>
    <line x1="72" y1="98" x2="440" y2="98" stroke="#d3d9d8" stroke-width="1"/>
    <text x="72" y="124" fill="#5a6d76" font-family="Arial, Helvetica, sans-serif" font-size="14" font-weight="600" letter-spacing="1.2">HOMEROOM</text>
    <text x="181" y="124" fill="#233f4d" font-family="Arial, Helvetica, sans-serif" font-size="17" font-weight="700">9C</text>
    <text x="440" y="124" text-anchor="end" fill="#73838a" font-family="Arial, Helvetica, sans-serif" font-size="12" letter-spacing=".7">STUDENT RECORD</text>

    <rect x="72" y="151" width="368" height="42" fill="url(#bluehead)"/>
    <text x="93" y="177" fill="#ffffff" font-family="Arial, Helvetica, sans-serif" font-size="13" font-weight="700" letter-spacing="1.1">STUDENT NAME</text>
    <text x="365" y="177" text-anchor="middle" fill="#ffffff" font-family="Arial, Helvetica, sans-serif" font-size="13" font-weight="700" letter-spacing="1.1">GRADE</text>

    <rect x="72" y="193" width="368" height="222" fill="#fffefb" stroke="#bdc9ce" stroke-width="1"/>
    <line x1="333" y1="193" x2="333" y2="415" stroke="#c6d0d3"/>
    <line x1="400" y1="193" x2="400" y2="415" stroke="#c6d0d3"/>

    <rect x="73" y="230" width="366" height="37" fill="#f4f7f7"/>
    <rect x="73" y="304" width="366" height="37" fill="#f4f7f7"/>
    <rect x="73" y="378" width="366" height="36" fill="#f4f7f7"/>

    <line x1="72" y1="230" x2="440" y2="230" stroke="#c6d0d3"/>
    <line x1="72" y1="267" x2="440" y2="267" stroke="#c6d0d3"/>
    <line x1="72" y1="304" x2="440" y2="304" stroke="#c6d0d3"/>
    <line x1="72" y1="341" x2="440" y2="341" stroke="#c6d0d3"/>
    <line x1="72" y1="378" x2="440" y2="378" stroke="#c6d0d3"/>

    <g font-family="Arial, Helvetica, sans-serif" font-size="17" fill="#263d49">
      <text x="94" y="217" dominant-baseline="middle">Ravi</text>
      <text x="94" y="254" dominant-baseline="middle">Tom</text>
      <text x="94" y="291" dominant-baseline="middle">Zoe</text>
      <text x="94" y="328" dominant-baseline="middle">Ann</text>
      <text x="94" y="365" dominant-baseline="middle">Ola</text>
      <text x="94" y="396" dominant-baseline="middle">Uma</text>
    </g>

    <g font-family="Arial, Helvetica, sans-serif" font-size="19" font-weight="700" fill="#214b61" text-anchor="middle">
      <text x="366" y="217" dominant-baseline="middle">C</text>
      <text x="366" y="254" dominant-baseline="middle">B</text>
      <text x="366" y="291" dominant-baseline="middle">D</text>
      <text x="366" y="328" dominant-baseline="middle">A</text>
      <text x="366" y="365" dominant-baseline="middle">E</text>
      <text x="366" y="396" dominant-baseline="middle">F</text>
    </g>

    <g transform="translate(420 396)">
      <path d="M0,-13 L3.3,-4.6 L12.4,-4.1 L5.3,1.5 L7.8,10.2 L0,5.1 L-7.8,10.2 L-5.3,1.5 L-12.4,-4.1 L-3.3,-4.6 Z"
            fill="#e0ac2f" stroke="#a77915" stroke-width="1.3" stroke-linejoin="round"/>
      <path d="M0,-9 L2,-3.5 L7.6,-3.1 L3.2,.5 L4.5,5.2 L0,2.3 Z" fill="#f7dc79" opacity=".8"/>
    </g>

    <text x="72" y="450" fill="#7c8b90" font-family="Arial, Helvetica, sans-serif" font-size="10.5" letter-spacing=".6">ACADEMIC TERM • HOMEROOM 9C</text>
    <text x="440" y="450" text-anchor="end" fill="#7c8b90" font-family="Arial, Helvetica, sans-serif" font-size="10.5">OFFICIAL RECORD</text>
  `;
  stage.appendChild(svg);
}