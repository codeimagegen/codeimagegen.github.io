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

  const topStudent = students.reduce((best, s) =>
    s.grade === "F" ? s : best
  );

  const rows = students.map((student, index) => {
    const isTop = student === topStudent;
    const stripe = index % 2 === 1 ? "#fafafa" : "#ffffff";

    return `
      <tr style="background:${isTop ? "#fffdf2" : stripe};">
        <td style="height:57px;width:34px;border-right:1px solid #e2e5ea;
                   color:#9aa1ab;text-align:center;font-size:13px;font-weight:600;
                   padding:0 4px;vertical-align:middle;">${index + 1}</td>
        <td style="height:57px;border-right:1px solid #e2e5ea;
                   color:#1c2530;font-size:20px;font-weight:600;
                   padding-left:23px;vertical-align:middle;">${student.name}</td>
        <td style="height:57px;border-right:1px solid #e2e5ea;
                   text-align:center;color:#17202a;font-size:25px;font-weight:700;
                   vertical-align:middle;letter-spacing:1px;">${student.grade}</td>
        <td style="height:57px;min-width:62px;text-align:center;
                   vertical-align:middle;">
          ${isTop ? `
            <svg width="30" height="30" viewBox="0 0 32 32" aria-hidden="true">
              <defs>
                <linearGradient id="starGold" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stop-color="#ffe878"/>
                  <stop offset=".5" stop-color="#f8c832"/>
                  <stop offset="1" stop-color="#d99c08"/>
                </linearGradient>
              </defs>
              <path d="M16 2 L19.75 11.15 L29.5 11.75 L22.05 18.05
                       L24.4 27.5 L16 22.35 L7.6 27.5 L9.95 18.05
                       L2.5 11.75 L12.25 11.15 Z"
                    fill="url(#starGold)" stroke="#c99409" stroke-width="1.2"
                    stroke-linejoin="round"/>
              <path d="M16 5.4 L18.6 12.65 L26.2 13.15 L20.35 17.65
                       L21.8 24.2 L16 20.65 L10.2 24.2 L11.65 17.65
                       L5.8 13.15 L13.4 12.65 Z"
                    fill="#fff2a4" opacity=".38"/>
            </svg>
          ` : ""}
        </td>
      </tr>
    `;
  }).join("");

  stage.innerHTML = `
    <div style="
      width:100%;height:100%;box-sizing:border-box;padding:28px 30px 22px;
      background:#f5f6f8;font-family:Arial,Helvetica,sans-serif;
      color:#17202a;display:flex;flex-direction:column;
    ">
      <div style="
        flex:1;min-height:0;background:#fff;border:1px solid #d8dce2;
        box-shadow:0 2px 8px rgba(30,42,58,.09);overflow:hidden;
      ">
        <div style="
          height:78px;background:#26384c;border-bottom:4px solid #e5b83e;
          padding:15px 27px 11px;box-sizing:border-box;color:#fff;
        ">
          <div style="font-size:25px;font-weight:800;letter-spacing:.3px;">
            REPORT CARD
          </div>
          <div style="font-size:14px;font-weight:500;color:#c9d4df;margin-top:4px;">
            Homeroom 9C
          </div>
        </div>

        <table style="width:100%;border-collapse:collapse;table-layout:fixed;">
          <thead>
            <tr style="background:#eef1f4;">
              <th style="width:34px;height:43px;border-bottom:2px solid #c7ced7;
                         border-right:1px solid #dce0e5;color:#727d89;
                         font-size:11px;font-weight:700;letter-spacing:1px;">#</th>
              <th style="height:43px;border-bottom:2px solid #c7ced7;
                         border-right:1px solid #dce0e5;color:#33414f;
                         text-align:left;padding-left:23px;font-size:13px;
                         font-weight:700;letter-spacing:.7px;">STUDENT</th>
              <th style="height:43px;width:116px;border-bottom:2px solid #c7ced7;
                         border-right:1px solid #dce0e5;color:#33414f;
                         text-align:center;font-size:13px;font-weight:700;
                         letter-spacing:.7px;">GRADE</th>
              <th style="height:43px;min-width:62px;border-bottom:2px solid #c7ced7;
                         color:#33414f;text-align:center;font-size:13px;
                         font-weight:700;letter-spacing:.7px;">A</th>
            </tr>
          </thead>
          <tbody>${rows}</tbody>
        </table>
      </div>
    </div>
  `;
}