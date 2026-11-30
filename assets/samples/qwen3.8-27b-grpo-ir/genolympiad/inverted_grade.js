async function render(stage) {
  stage.innerHTML = "";
  stage.style.width = "512px";
  stage.style.height = "512px";
  stage.style.overflow = "hidden";
  stage.style.background = "#f5f6f8";

  const students = [
    ["Ravi", "C"],
    ["Tom", "B"],
    ["Zoe", "D"],
    ["Ann", "A"],
    ["Ola", "E"],
    ["Uma", "F"]
  ];

  const bestStudent = "Uma";
  const startY = 92;
  const rowH = 53;

  const rows = students.map(([name, grade], i) => {
    const y = startY + i * rowH;
    const top = i === 0;
    return `
      <g>
        <rect x="54" y="${y}" width="404" height="${rowH}"
          fill="${i % 2 ? "#fafbfc" : "#ffffff"}" />
        <line x1="54" y1="${y + rowH}" x2="458" y2="${y + rowH}"
          stroke="#dfe3e8" stroke-width="1" />
        <text x="73" y="${y + 32}" fill="#343b43"
          font-size="16" font-weight="${name === bestStudent ? 650 : 420}"
          letter-spacing=".1">${name}</text>
        <text x="310" y="${y + 32}" text-anchor="middle" fill="#26313b"
          font-size="19" font-weight="700">${grade}</text>
        ${name === bestStudent ? `
          <g transform="translate(386 ${y + 26.5})">
            <path d="M0,-13 L3.7,-4.2 L13,-4.1 L5.6,2.1 L8.1,11.2 L0,5.8 L-8.1,11.2 L-5.6,2.1 L-13,-4.1 L-3.7,-4.2 Z"
              fill="#f4c72f" stroke="#d79d0d" stroke-width="1.25"
              stroke-linejoin="round"/>
            <path d="M0,-11 L2.4,-4.5 L8.8,-3.8"
              fill="none" stroke="#fff0a3" stroke-width="1.4" stroke-linecap="round" opacity=".85"/>
          </g>
        ` : ""}
      </g>
    `;
  }).join("");

  stage.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512">
      <defs>
        <filter id="shadow" x="-20%" y="-20%" width="140%" height="150%">
          <feDropShadow dx="0" dy="3" stdDeviation="5" flood-color="#18202a" flood-opacity=".13"/>
        </filter>
        <linearGradient id="paper" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#ffffff"/>
          <stop offset="1" stop-color="#fbfcfd"/>
        </linearGradient>
      </defs>

      <rect x="0" y="0" width="512" height="512" fill="#f5f6f8"/>
      <rect x="38" y="25" width="436" height="462" rx="3" fill="#fff" filter="url(#shadow)"/>
      <rect x="38" y="25" width="436" height="462" rx="3" fill="url(#paper)"/>

      <text x="256" y="51" text-anchor="middle" fill="#1f2a34"
        font-family="Arial, Helvetica, sans-serif" font-size="19"
        font-weight="700" letter-spacing="1.2">REPORT CARD</text>
      <text x="256" y="72" text-anchor="middle" fill="#71808c"
        font-family="Arial, Helvetica, sans-serif" font-size="12"
        font-weight="600" letter-spacing="1.3">HOMEROOM 9C</text>

      <rect x="54" y="84" width="404" height="38" fill="#eef1f4"/>
      <line x1="54" y1="122" x2="458" y2="122" stroke="#c8cfd5" stroke-width="1.2"/>
      <text x="73" y="109" fill="#53616c" font-family="Arial, Helvetica, sans-serif"
        font-size="11.5" font-weight="700" letter-spacing=".8">STUDENT</text>
      <text x="310" y="109" text-anchor="middle" fill="#53616c"
        font-family="Arial, Helvetica, sans-serif" font-size="11.5"
        font-weight="700" letter-spacing=".8">GRADE</text>

      ${rows}
      <rect x="54" y="84" width="404" height="358" fill="none"
        stroke="#cbd2d8" stroke-width="1.2"/>
      <line x1="248" y1="84" x2="248" y2="442" stroke="#dfe3e8" stroke-width="1"/>
    </svg>
  `;
}