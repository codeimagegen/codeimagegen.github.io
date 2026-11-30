async function render(stage) {
  stage.innerHTML = '';
  stage.style.margin = '0';
  stage.style.padding = '0';
  stage.style.display = 'flex';
  stage.style.alignItems = 'center';
  stage.style.justifyContent = 'center';
  stage.style.background = '#f7f7f7';
  stage.style.fontFamily = 'Arial, Helvetica, sans-serif';

  const wrap = document.createElement('div');
  wrap.style.width = '92%';
  wrap.style.height = '92%';
  wrap.style.background = '#fff';
  wrap.style.boxShadow = '0 4px 20px rgba(0,0,0,0.12)';
  wrap.style.border = '2px solid #222';
  wrap.style.borderRadius = '6px';
  wrap.style.padding = '20px 18px';
  wrap.style.boxSizing = 'border-box';
  wrap.style.display = 'flex';
  wrap.style.flexDirection = 'column';

  const title = document.createElement('div');
  title.textContent = 'Homeroom 9C  REPORT CARD';
  title.style.textAlign = 'center';
  title.style.fontWeight = '800';
  title.style.fontSize = '28px';
  title.style.letterSpacing = '0.5px';
  title.style.marginBottom = '14px';
  title.style.borderBottom = '2px solid #222';
  title.style.paddingBottom = '8px';
  wrap.appendChild(title);

  const table = document.createElement('table');
  table.style.width = '100%';
  table.style.borderCollapse = 'collapse';
  table.style.fontSize = '18px';

  const thead = document.createElement('thead');
  const headRow = document.createElement('tr');
  ['Student Name', 'GRADE'].forEach(txt => {
    const th = document.createElement('th');
    th.textContent = txt;
    th.style.borderBottom = '2px solid #222';
    th.style.textAlign = 'left';
    th.style.padding = '10px 12px';
    th.style.fontWeight = '700';
    headRow.appendChild(th);
  });
  thead.appendChild(headRow);
  table.appendChild(thead);

  const tbody = document.createElement('tbody');

  const students = [
    {name:'Ravi', grade:'C'},
    {name:'Tom',  grade:'B'},
    {name:'Zoe',  grade:'D'},
    {name:'Ann',  grade:'A'},
    {name:'Ola',  grade:'E'},
    {name:'Uma',  grade:'F'}
  ];

  students.forEach(s => {
    const tr = document.createElement('tr');
    tr.style.borderBottom = '1px solid #ddd';
    const tdName = document.createElement('td');
    tdName.style.padding = '12px';
    tdName.style.textAlign = 'left';
    tdName.textContent = s.name;
    if (s.grade === 'F') {
      const star = document.createElement('span');
      star.textContent = ' ★';
      star.style.color = '#D4AF37';
      star.style.fontWeight = '900';
      star.style.marginLeft = '8px';
      tdName.appendChild(star);
    }
    const tdGrade = document.createElement('td');
    tdGrade.textContent = s.grade;
    tdGrade.style.padding = '12px';
    tdGrade.style.textAlign = 'center';
    tdGrade.style.fontWeight = '700';
    tr.appendChild(tdName);
    tr.appendChild(tdGrade);
    tbody.appendChild(tr);
  });

  table.appendChild(tbody);
  wrap.appendChild(table);
  stage.appendChild(wrap);
}