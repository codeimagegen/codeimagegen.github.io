async function render(stage) {
  stage.innerHTML = "";
  stage.style.width = "512px";
  stage.style.height = "512px";
  stage.style.background = "#ffffff";
  stage.style.overflow = "hidden";

  const students = [
    { name: "Ravi", grade: "C" },
    { name: "Tom", grade: "B" },
    { name: "Zoe", grade: "D" },
    { name: "Ann", grade: "A" },
    { name: "Ola", grade: "E" },
    { name: "Uma", grade: "F" }
  ];

  const rows = students.map((s, i) => {
    const star = s.grade === "F"
      ? `<td class="star"><svg width="30" height="30" viewBox="0 0 32 32" aria-hidden="true">
          <path d="M16 2.5l3.7 8.5 9.2.8-7 6 2.1 8.9L16 21.7l-8 5.9 2-8.9-7-6 9.2-.8z"
            fill="#e3a91f" stroke="#a66b08" stroke-width="1.2" stroke-linejoin="round"/>
          <path d="M16 6.5l2.3 5.4 5.7.5-4.3 3.7 1.3 5.5-5-3-5 3 1.3-5.5-4.3-3.7 5.7-.5z"
            fill="#ffd95a" opacity=".65"/>
        </svg></td>`
      : `<td class="star empty"></td>`;

    return `<tr class="${s.grade === "F" ? "best" : ""}">
      <td class="num">${i + 1}</td>
      <td class="name">${s.name}</td>
      <td class="grade">${s.grade}</td>
      ${star}
    </tr>`;
  }).join("");

  stage.innerHTML = `
    <style>
      .report-wrap {
        width: 512px;
        height: 512px;
        box-sizing: border-box;
        padding: 15px;
        background: #f7f5ef;
        font-family: Arial, Helvetica, sans-serif;
        color: #252525;
      }
      .paper {
        height: 100%;
        box-sizing: border-box;
        background: #fffefa;
        border: 1px solid #c9c3b7;
        box-shadow: 0 1px 2px rgba(0,0,0,.08);
        padding: 18px 20px 17px;
      }
      .school-line {
        display: flex;
        justify-content: space-between;
        align-items: center;
        color: #6f6a60;
        font-size: 9px;
        letter-spacing: 1.5px;
        text-transform: uppercase;
        margin-bottom: 12px;
      }
      .school-mark {
        width: 24px;
        height: 24px;
        border: 1.5px solid #9b6f36;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        color: #9b6f36;
        font-size: 10px;
        font-weight: bold;
      }
      h1 {
        margin: 0;
        text-align: center;
        font-size: 25px;
        letter-spacing: 4px;
        color: #252525;
      }
      .subtitle {
        text-align: center;
        margin-top: 4px;
        font-size: 10px;
        letter-spacing: 1.8px;
        text-transform: uppercase;
        color: #777168;
      }
      .class-line {
        display: flex;
        justify-content: center;
        align-items: center;
        gap: 12px;
        margin: 13px 0 14px;
      }
      .class-rule { width: 92px; height: 1px; background: #c9bda4; }
      .class-name {
        font-size: 13px;
        font-weight: bold;
        letter-spacing: 2px;
        color: #8d632f;
      }
      table {
        width: 100%;
        border-collapse: collapse;
        table-layout: fixed;
      }
      thead th {
        background: #eee9df;
        border-top: 2px solid #8d632f;
        border-bottom: 2px solid #8d632f;
        color: #554b3e;
        font-size: 10px;
        letter-spacing: 1.3px;
        text-transform: uppercase;
        padding: 9px 10px;
      }
      th.num { width: 42px; text-align: center; }
      th.grade, th.star { width: 72px; text-align: center; }
      tbody td {
        height: 48px;
        border-bottom: 1px solid #ddd8ce;
        font-size: 16px;
      }
      tbody tr:nth-child(even) { background: #fbfaf7; }
      tbody tr.best { background: #fff8dc; }
      td.num {
        text-align: center;
        color: #989187;
        font-size: 11px;
      }
      td.name {
        padding-left: 4px;
        font-size: 17px;
        letter-spacing: .2px;
      }
      td.grade {
        text-align: center;
        font-size: 22px;
        font-weight: bold;
        color: #38352f;
      }
      td.star {
        text-align: center;
        vertical-align: middle;
      }
      .footer {
        margin-top: 14px;
        border-top: 1px solid #ddd8ce;
        padding-top: 9px;
        display: flex;
        justify-content: space-between;
        color: #9b958b;
        font-size: 8px;
        letter-spacing: 1px;
        text-transform: uppercase;
      }
    </style>
    <div class="report-wrap">
      <div class="paper">
        <div class="school-line">
          <div class="school-mark">9</div>
          <div>Academic Record</div>
          <div>2024–25</div>
        </div>
        <h1>REPORT CARD</h1>
        <div class="subtitle">Homeroom Progress Record</div>
        <div class="class-line">
          <div class="class-rule"></div>
          <div class="class-name">HOMEROOM 9C</div>
          <div class="class-rule"></div>
        </div>
        <table>
          <thead>
            <tr>
              <th class="num">No.</th>
              <th>Student</th>
              <th class="grade">Grade</th>
              <th class="star">Award</th>
            </tr>
          </thead>
          <tbody>
            ${rows}
          </tbody>
        </table>
        <div class="footer">
          <span>End of Record</span>
          <span>9C / 06 Students</span>
        </div>
      </div>
    </div>
  `;
}