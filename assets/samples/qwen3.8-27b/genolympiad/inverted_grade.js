<script>
async function render(stage) {
  const students = [
    { name: 'Ravi', grade: 'C' },
    { name: 'Tom',  grade: 'B' },
    { name: 'Zoe',  grade: 'D' },
    { name: 'Ann',  grade: 'A' },
    { name: 'Ola',  grade: 'E' },
    { name: 'Uma',  grade: 'F' },
  ];

  // best grade under this school's rule = the one nearest to F
  const rank = { F: 6, E: 5, D: 4, C: 3, B: 2, A: 1 };
  let top = students[0];
  for (const s of students) {
    if (rank[s.grade] > rank[top.grade]) top = s;
  }

  stage.innerHTML = '';
  stage.style.position = 'relative';
  stage.style.width = '512px';
  stage.style.height = '512px';
  stage.style.overflow = 'hidden';
  stage.style.fontFamily = 'Georgia, "Times New Roman", serif';

  const card = document.createElement('div');
  card.style.cssText = `
    position:absolute; left:50%; top:50%; transform:translate(-50%,-50%);
    width:456px; background:#fbf9f2; border:2px solid #2b2b2b;
    box-shadow:0 6px 20px rgba(0,0,0,.35); padding:14px 18px 18px;
  `;

  const title = document.createElement('div');
  title.textContent = 'REPORT CARD';
  title.style.cssText = `
    text-align:center; font-size:26px; font-weight:700; letter-spacing:2px;
    color:#1c1c1c; margin-bottom:2px;
  `;

  const sub = document.createElement('div');
  sub.textContent = 'Homeroom 9C';
  sub.style.cssText = `
    text-align:center; font-size:15px; color:#555; margin-bottom:12px;
    border-bottom:2px solid #2b2b2b; padding-bottom:8px;
  `;

  const table = document.createElement('table');
  table.style.cssText = `
    width:100%; border-collapse:collapse; font-size:19px; color:#222;
  `;

  const headRow = document.createElement('tr');
  const ths = [
    { t: 'STUDENT', align: 'left' },
    { t: 'GRADE', align: 'center' },
    { t: '', align: 'center' },
  ];
  ths.forEach(c => {
    const th = document.createElement('th');
    th.textContent = c.t;
    th.style.cssText = `
      text-align:${c.align}; padding:8px 6px; font-size:14px; letter-spacing:1px;
      color:#fff; background:#2b2b2b; border:1px solid #2b2b2b;
    `;
    headRow.appendChild(th);
  });
  table.appendChild(headRow);

  students.forEach((s, i) => {
    const tr = document.createElement('tr');
    const isTop = (s === top);

    const tdName = document.createElement('td');
    tdName.textContent = s.name;
    tdName.style.cssText = `
      text-align:left; padding:9px 10px;
      border-top:1px solid #cfc9bb;
      background:${isTop ? '#fff7d6' : (i % 2 ? '#f3efe4' : '#fbf9f2')};
    `;

    const tdGrade = document.createElement('td');
    tdGrade.textContent = s.grade;
    tdGrade.style.cssText = `
      text-align:center; padding:9px 10px; font-weight:700; font-size:21px;
      color:${isTop ? '#b8860b' : '#222'};
      border-top:1px solid #cfc9bb;
      background:${isTop ? '#fff7d6' : (i % 2 ? '#f3efe4' : '#fbf9f2')};
    `;

    const tdStar = document.createElement('td');
    tdStar.style.cssText = `
      text-align:center; width:34px; padding:9px 4px;
      border-top:1px solid #cfc9bb;
      background:${isTop ? '#fff7d6' : (i % 2 ? '#f3efe4' : '#fbf9f2')};
    `;
    if (isTop) {
      tdStar.textContent = '★';
      tdStar.style.cssText += ' color:#e0a800; font-size:26px; text-shadow:0 0 4px rgba(224,168,0,.6);';
    }

    tr.appendChild(tdName);
    tr.appendChild(tdGrade);
    tr.appendChild(tdStar);
    table.appendChild(tr);
  });

  card.appendChild(title);
  card.appendChild(sub);
  card.appendChild(table);
  stage.appendChild(card);
}
</script>