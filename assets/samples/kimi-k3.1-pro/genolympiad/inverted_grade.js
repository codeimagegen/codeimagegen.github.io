async function render(stage) {
  const students = [
    { name: "Ravi", grade: "C" },
    { name: "Tom", grade: "B" },
    { name: "Zoe", grade: "D" },
    { name: "Ann", grade: "A" },
    { name: "Ola", grade: "E" },
    { name: "Uma", grade: "F" }
  ];

  const rank = ["F", "E", "D", "C", "B", "A"];
  const topStudent = students.reduce((best, student) =>
    rank.indexOf(student.grade) < rank.indexOf(best.grade) ? student : best
  );

  const starPoints = (cx, cy, outer, inner) => {
    const points = [];
    for (let i = 0; i < 10; i++) {
      const angle = -Math.PI / 2 + i * Math.PI / 5;
      const radius = i % 2 === 0 ? outer : inner;
      points.push(`${(cx + Math.cos(angle) * radius).toFixed(2)},${(cy + Math.sin(angle) * radius).toFixed(2)}`);
    }
    return points.join(" ");
  };

  const rows = students.map((student, i) => {
    const y = 202 + i * 44;
    const isTop = student === topStudent;
    return `
      <rect x="46" y="${y}" width="420" height="44"
        fill="${isTop ? "#fff8e5" : i % 2 ? "#f7f9fb" : "#ffffff"}"/>
      <line x1="46" y1="${y + 44}" x2="466" y2="${y + 44}"
        stroke="#dfe5ea" stroke-width="1"/>
      <text x="68" y="${y + 28}" class="student">${student.name}</text>
      <text x="${isTop ? 394 : 408}" y="${y + 29}" class="grade">${student.grade}</text>
      ${isTop ? `
        <polygon points="${starPoints(433, y + 22, 11, 4.8)}"
          fill="#e8b83f" stroke="#b98718" stroke-width="1.2"
          stroke-linejoin="round"/>
        <polygon points="${starPoints(431.5, y + 20.5, 5.2, 2.1)}"
          fill="#f8d977" opacity="0.65"/>
      ` : ""}
    `;
  }).join("");

  stage.style.position = "relative";
  stage.style.overflow = "hidden";
  stage.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"
      width="100%" height="100%" role="img" aria-label="Report card for Homeroom 9C">
      <defs>
        <linearGradient id="background" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#eef2f5"/>
          <stop offset="1" stop-color="#dfe5ea"/>
        </linearGradient>
        <linearGradient id="header" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#1b3a56"/>
          <stop offset="1" stop-color="#102a40"/>
        </linearGradient>
        <filter id="paperShadow" x="-20%" y="-20%" width="140%" height="150%">
          <feDropShadow dx="0" dy="7" stdDeviation="8" flood-color="#263746" flood-opacity="0.2"/>
        </filter>
        <style>
          text { font-family: Arial, Helvetica, sans-serif; }
          .student { fill: #243442; font-size: 17px; font-weight: 500; }
          .grade { fill: #172d40; font-size: 19px; font-weight: 700; text-anchor: middle; }
          .column { fill: #ffffff; font-size: 11px; font-weight: 700; letter-spacing: 1.7px; }
        </style>
      </defs>

      <rect width="512" height="512" fill="url(#background)"/>
      <rect x="22" y="18" width="468" height="476" rx="5"
        fill="#fffefd" filter="url(#paperShadow)"/>

      <path d="M27 18 H485 Q490 18 490 23 V134 H22 V23 Q22 18 27 18Z"
        fill="url(#header)"/>
      <rect x="22" y="130" width="468" height="4" fill="#d6aa43"/>

      <text x="256" y="70" text-anchor="middle" fill="#ffffff"
        font-size="29" font-weight="700" letter-spacing="4">REPORT CARD</text>
      <text x="256" y="104" text-anchor="middle" fill="#dbe5ec"
        font-size="14" font-weight="600" letter-spacing="2.5">HOMEROOM 9C</text>

      <rect x="46" y="158" width="420" height="308" rx="2"
        fill="#ffffff" stroke="#cbd5dc" stroke-width="1.3"/>
      <path d="M46 160 Q46 158 48 158 H464 Q466 158 466 160 V202 H46Z"
        fill="#29465e"/>

      <text x="68" y="184" class="column">STUDENT NAME</text>
      <text x="408" y="184" class="column" text-anchor="middle">GRADE</text>

      ${rows}

      <line x1="350" y1="158" x2="350" y2="466"
        stroke="#d5dde3" stroke-width="1"/>
      <rect x="46" y="158" width="420" height="308" rx="2"
        fill="none" stroke="#cbd5dc" stroke-width="1.3"/>
    </svg>
  `;
}