async function render(stage) {
  stage.innerHTML = "";
  stage.style.width = "512px";
  stage.style.height = "512px";
  stage.style.overflow = "hidden";
  stage.style.background = "#f1f3f5";

  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("width", "512");
  svg.setAttribute("height", "512");
  svg.setAttribute("viewBox", "0 0 512 512");
  svg.setAttribute("role", "img");
  svg.setAttribute("aria-label", "Class report card for Homeroom 9C");

  svg.innerHTML = `
    <defs>
      <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%">
        <feDropShadow dx="0" dy="2" stdDeviation="3" flood-color="#1a2430" flood-opacity=".16"/>
      </filter>
      <linearGradient id="header" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#243d59"/>
        <stop offset="1" stop-color="#172b43"/>
      </linearGradient>
      <linearGradient id="gold" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#ffe38a"/>
        <stop offset=".45" stop-color="#f8c94e"/>
        <stop offset="1" stop-color="#d89517"/>
      </linearGradient>
      <style>
        .page { font-family: Arial, Helvetica, sans-serif; }
        .title { font-size: 25px; font-weight: 700; letter-spacing: 2px; fill: #172b43; }
        .subtitle { font-size: 12px; letter-spacing: 1.5px; fill: #607184; font-weight: 700; }
        .colhead { font-size: 12px; font-weight: 700; letter-spacing: 1.2px; fill: #dce7f2; }
        .student { font-size: 18px; fill: #243447; }
        .grade { font-size: 22px; font-weight: 700; text-anchor: middle; }
        .rowline { stroke: #dce2e7; stroke-width: 1; }
        .border { stroke: #cbd4dc; stroke-width: 1.5; }
      </style>
    </defs>

    <rect width="512" height="512" fill="#f1f3f5"/>

    <g filter="url(#shadow)">
      <rect x="28" y="22" width="456" height="468" rx="3" fill="#ffffff" stroke="#cbd4dc" stroke-width="1.5"/>
    </g>

    <g class="page">
      <text x="52" y="62" class="title">REPORT CARD</text>
      <text x="52" y="86" class="subtitle">HOMEROOM 9C  •  ACADEMIC RESULTS</text>
      <line x1="52" y1="101" x2="460" y2="101" stroke="#d9e0e6" stroke-width="1"/>

      <rect x="52" y="119" width="408" height="46" rx="2" fill="url(#header)"/>
      <text x="76" y="149" class="colhead">STUDENT</text>
      <text x="350" y="149" class="colhead">GRADE</text>

      <g stroke="#ffffff" stroke-opacity=".08">
        <line x1="52" y1="165" x2="460" y2="165"/>
      </g>

      <g>
        <rect x="52" y="165" width="408" height="52" fill="#f8fafb"/>
        <line class="rowline" x1="52" y1="217" x2="460" y2="217"/>
        <text x="76" y="198" class="student">Ravi</text>
        <text x="350" y="200" class="grade" fill="#d59b25">C</text>
      </g>

      <g>
        <rect x="52" y="217" width="408" height="52" fill="#ffffff"/>
        <line class="rowline" x1="52" y1="269" x2="460" y2="269"/>
        <text x="76" y="250" class="student">Tom</text>
        <text x="350" y="252" class="grade" fill="#527ba0">B</text>
      </g>

      <g>
        <rect x="52" y="269" width="408" height="52" fill="#f8fafb"/>
        <line class="rowline" x1="52" y1="321" x2="460" y2="321"/>
        <text x="76" y="302" class="student">Zoe</text>
        <text x="350" y="304" class="grade" fill="#5a9a78">D</text>
      </g>

      <g>
        <rect x="52" y="321" width="408" height="52" fill="#ffffff"/>
        <line class="rowline" x1="52" y1="373" x2="460" y2="373"/>
        <text x="76" y="354" class="student">Ann</text>
        <text x="350" y="356" class="grade" fill="#b96862">A</text>
      </g>

      <g>
        <rect x="52" y="373" width="408" height="52" fill="#f8fafb"/>
        <line class="rowline" x1="52" y1="425" x2="460" y2="425"/>
        <text x="76" y="406" class="student">Ola</text>
        <text x="350" y="408" class="grade" fill="#4c8f9c">E</text>
      </g>

      <g>
        <rect x="52" y="425" width="408" height="52" fill="#fffaf0"/>
        <text x="76" y="458" class="student">Uma</text>
        <text x="350" y="460" class="grade" fill="#9b6b20">F</text>
      </g>

      <path
        d="M421 447
           L424.2 455.1
           L432.7 455.3
           L426 460.6
           L428.1 468.9
           L421 464.2
           L413.9 468.9
           L416 460.6
           L409.3 455.3
           L417.8 455.1 Z"
        fill="url(#gold)"
        stroke="#c68a1c"
        stroke-width="1"
      />
    </g>
  `;

  stage.appendChild(svg);
}