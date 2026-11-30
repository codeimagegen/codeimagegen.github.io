async function render(stage) {
  stage.style.width = '512px';
  stage.style.height = '512px';
  stage.style.margin = '0 auto';
  stage.style.fontFamily = "Georgia, 'Times New Roman', serif";
  stage.style.background = '#f5f1e6';
  stage.style.boxSizing = 'border-box';
  stage.style.position = 'relative';

  const wrap = document.createElement('div');
  wrap.style.cssText = 'position:absolute;inset:0;display:flex;align-items:center;justify-content:center;';
  stage.appendChild(wrap);

  const card = document.createElement('div');
  card.style.cssText = `
    background:#fffdf7;
    width:82%;
    box-shadow:0 10px 30px rgba(60,45,20,0.25), 0 2px 6px rgba(60,45,20,0.15);
    border:1px solid #d8d0bd;
    padding:0;
    border-radius:6px;
    overflow:hidden;
  `;
  wrap.appendChild(card);

  // Header
  const header = document.createElement('div');
  header.style.cssText = `
    background:#2c4a6e;
    color:#f3ecd8;
    text-align:center;
    padding:18px 10px 16px;
    border-bottom:4px double #c9a227;
  `;
  header.innerHTML = `
    <div style="font-size:26px;letter-spacing:6px;font-weight:bold;">REPORT CARD</div>
    <div style="font-size:15px;margin-top:6px;letter-spacing:2px;">Homeroom 9C</div>
  `;
  card.appendChild(header);

  const table = document.createElement('table');
  table.style.cssText = 'width:100%;border-collapse:collapse;font-size:18px;color:#2a2620;';

  const thead = document.createElement('thead');
  thead.innerHTML = `
    <tr>
      <th style="padding:12px 8px;text-align:left;padding-left:24px;border-bottom:2px solid #2c4a6e;font-size:14px;letter-spacing:2px;color:#2c4a6e;width:34%;">STUDENT</th>
      <th style="padding:12px 8px;text-align:center;border-bottom:2px solid #2c4a6e;font-size:14px;letter-spacing:2px;color:#2c4a6e;width:22%;">GRADE</th>
      <th style="padding:12px 8px;text-align:center;border-bottom:2px solid #2c4a6e;font-size:14px;letter-spacing:2px;color:#2c4a6e;width:18%;">TOP</th>
      <th style="padding:12px 8px;text-align:center;border-bottom:2px solid #2c4a6e;font-size:14px;letter-spacing:2px;color:#2c4a6e;"></th>
    </tr>
  `;
  table.appendChild(thead);

  const students = [
    ['Ravi', 'C'],
    ['Tom', 'B'],
    ['Zoe', 'D'],
    ['Ann', 'A'],
    ['Ola', 'E'],
    ['Uma', 'F'],
  ];

  const tbody = document.createElement('tbody');
  students.forEach(([name, grade], i) => {
    const tr = document.createElement('tr');
    tr.style.background = i % 2 === 0 ? '#ffffff' : '#f4f0e4';

    const tdName = document.createElement('td');
    tdName.style.cssText = 'padding:14px 8px 14px 24px;font-size:19px;';
    tdName.textContent = name;

    const tdGrade = document.createElement('td');
    tdGrade.style.cssText = 'padding:14px 8px;text-align:center;';
    const gradeSpan = document.createElement('span');
    gradeSpan.textContent = grade;
    gradeSpan.style.cssText = `
      display:inline-block;width:34px;height:34px;line-height:34px;
      border-radius:50%;font-weight:bold;font-size:17px;
      border:2px solid ${grade === 'F' ? '#c9a227' : '#8b95a5'};
      background:${grade === 'F' ? '#fdf3d0' : '#eef1f5'};
      color:${grade === 'F' ? '#8a6d1a' : '#3a4a60'};
    `;
    tdGrade.appendChild(gradeSpan);

    const tdTop = document.createElement('td');
    tdTop.style.cssText = 'padding:10px 8px;text-align:center;';
    const tdEmpty = document.createElement('td');
    tdEmpty.style.cssText = 'padding:14px 8px;';

    if (grade === 'F') {
      const star = document.createElement('span');
      star.textContent = '★';
      star.style.cssText = `
        display:inline-block;font-size:34px;line-height:34px;
        color:#e6b422;
        text-shadow:0 0 6px rgba(230,180,34,0.8), 0 1px 0 #a97d00;
      `;
      tdTop.appendChild(star);
      tr.style.background = '#fdf6df';
    }

    tr.appendChild(tdName);
    tr.appendChild(tdGrade);
    tr.appendChild(tdTop);
    tr.appendChild(tdEmpty);
    tbody.appendChild(tr);
  });
  table.appendChild(tbody);
  card.appendChild(table);

  // Footer rule line
  const footer = document.createElement('div');
  footer.style.cssText = `
    border-top:2px solid #2c4a6e;
    background:#f4f0e4;
    height:22px;
  `;
  card.appendChild(footer);
}