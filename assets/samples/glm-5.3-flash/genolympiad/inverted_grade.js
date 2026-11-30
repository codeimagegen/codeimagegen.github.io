async function render(stage) {
  stage.style.width = '512px';
  stage.style.height = '512px';
  stage.style.display = 'flex';
  stage.style.alignItems = 'center';
  stage.style.justifyContent = 'center';

  const card = document.createElement('div');
  Object.assign(card.style, {
    width: '440px',
    border: '3px solid #333',
    borderRadius: '8px',
    background: '#fdfcf7',
    boxShadow: '4px 4px 14px rgba(0,0,0,0.25)',
    overflow: 'hidden',
    fontFamily: 'Georgia, "Times New Roman", serif',
  });

  const header = document.createElement('div');
  header.textContent = 'REPORT CARD — HOMEROOM 9C';
  Object.assign(header.style, {
    textAlign: 'center',
    padding: '14px 10px',
    fontSize: '22px',
    fontWeight: 'bold',
    color: '#222',
    background: '#e8e4d5',
    borderBottom: '2px solid #333',
    letterSpacing: '1px',
  });
  card.appendChild(header);

  const colHead = document.createElement('div');
  const mkHead = (t) => {
    const d = document.createElement('div');
    d.textContent = t;
    return d;
  };
  const headRow = document.createElement('div');
  headRow.appendChild(mkHead('STUDENT'));
  headRow.appendChild(mkHead('GRADE'));
  Object.assign(headRow.style, {
    display: 'flex',
    fontWeight: 'bold',
    background: '#f0ede1',
    borderBottom: '2px solid #333',
  });
  for (const cell of headRow.children) {
    Object.assign(cell.style, {
      padding: '10px 16px',
      fontSize: '16px',
      letterSpacing: '0.5px',
    });
  }
  headRow.children[0].style.flex = '2';
  headRow.children[1].style.flex = '1';
  headRow.children[1].style.textAlign = 'center';
  card.appendChild(headRow);

  const students = [
    { name: 'Ravi', grade: 'C' },
    { name: 'Tom', grade: 'B' },
    { name: 'Zoe', grade: 'D' },
    { name: 'Ann', grade: 'A' },
    { name: 'Ola', grade: 'E' },
    { name: 'Uma', grade: 'F' },
  ];

  students.forEach((s, i) => {
    const row = document.createElement('div');
    Object.assign(row.style, {
      display: 'flex',
      fontSize: '20px',
      borderBottom: '1px solid #999',
      background: i % 2 === 0 ? '#ffffff' : '#f7f5ec',
    });

    const name = document.createElement('div');
    name.textContent = s.name;
    Object.assign(name.style, {
      flex: '2',
      padding: '14px 16px',
    });

    const grade = document.createElement('div');
    grade.textContent = s.grade;
    Object.assign(grade.style, {
      flex: '1',
      padding: '14px 16px',
      textAlign: 'center',
      fontWeight: 'bold',
    });

    if (s.grade === 'F') {
      const star = document.createElement('div');
      star.textContent = '★';
      Object.assign(star.style, {
        width: '48px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: '30px',
        color: '#d4a017',
      });
      row.appendChild(star);
      row.style.background = '#fff8dc';
    }

    row.appendChild(name);
    row.appendChild(grade);
    card.appendChild(row);
  });

  stage.appendChild(card);
}