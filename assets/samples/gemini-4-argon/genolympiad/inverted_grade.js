async function render(stage) {
  // Set up stage styling for a realistic desk background
  Object.assign(stage.style, {
    width: '512px',
    height: '512px',
    backgroundColor: '#d8cfc4',
    backgroundImage: 'radial-gradient(circle at 50% 35%, #eae3dc 0%, #c8bdb0 100%)',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    fontFamily: '"Helvetica Neue", Helvetica, Arial, sans-serif',
    boxSizing: 'border-box',
    padding: '18px',
    overflow: 'hidden',
    userSelect: 'none'
  });

  // Create the physical report card sheet
  const card = document.createElement('div');
  Object.assign(card.style, {
    width: '100%',
    height: '100%',
    backgroundColor: '#fdfbf7', // Warm ivory paper
    borderRadius: '4px',
    boxShadow: '0 10px 25px rgba(0, 0, 0, 0.18), 0 2px 6px rgba(0, 0, 0, 0.1), inset 0 0 0 1px rgba(255,255,255,0.7)',
    border: '1px solid #dcd6cc',
    display: 'flex',
    flexDirection: 'column',
    padding: '22px 26px',
    boxSizing: 'border-box',
    position: 'relative',
    color: '#1e293b'
  });
  stage.appendChild(card);

  // Subtle decorative inner border
  const innerFrame = document.createElement('div');
  Object.assign(innerFrame.style, {
    position: 'absolute',
    top: '8px',
    left: '8px',
    right: '8px',
    bottom: '8px',
    border: '1px solid #e6e0d4',
    pointerEvents: 'none',
    borderRadius: '2px'
  });
  card.appendChild(innerFrame);

  // Header Section
  const header = document.createElement('div');
  Object.assign(header.style, {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    borderBottom: '3px double #1e3a8a',
    paddingBottom: '12px',
    marginBottom: '16px'
  });

  const titleGroup = document.createElement('div');
  const subTitle = document.createElement('div');
  subTitle.textContent = 'OFFICIAL ACADEMIC RECORD';
  Object.assign(subTitle.style, {
    fontSize: '10px',
    letterSpacing: '2px',
    color: '#64748b',
    fontWeight: '700',
    marginBottom: '3px'
  });

  const mainTitle = document.createElement('div');
  mainTitle.textContent = 'REPORT CARD';
  Object.assign(mainTitle.style, {
    fontSize: '28px',
    fontWeight: '900',
    color: '#1e3a8a',
    letterSpacing: '0.5px',
    fontFamily: 'Georgia, "Times New Roman", serif',
    lineHeight: '1'
  });

  titleGroup.appendChild(subTitle);
  titleGroup.appendChild(mainTitle);

  const classBadge = document.createElement('div');
  classBadge.textContent = 'HOMEROOM 9C';
  Object.assign(classBadge.style, {
    backgroundColor: '#1e3a8a',
    color: '#ffffff',
    padding: '6px 12px',
    borderRadius: '4px',
    fontSize: '14px',
    fontWeight: '800',
    letterSpacing: '1px',
    boxShadow: '0 2px 4px rgba(30, 58, 138, 0.2)'
  });

  header.appendChild(titleGroup);
  header.appendChild(classBadge);
  card.appendChild(header);

  // Table Container
  const table = document.createElement('table');
  Object.assign(table.style, {
    width: '100%',
    borderCollapse: 'collapse',
    flexGrow: '1',
    border: '2px solid #334155',
    backgroundColor: '#ffffff'
  });

  // Table Header
  const thead = document.createElement('thead');
  const headerRow = document.createElement('tr');
  Object.assign(headerRow.style, {
    backgroundColor: '#f1f5f9',
    borderBottom: '2px solid #334155'
  });

  const columns = [
    { label: 'STUDENT NAME', width: '48%', align: 'left', padLeft: '18px' },
    { label: 'GRADE', width: '24%', align: 'center', padLeft: '0' },
    { label: 'HONORS', width: '28%', align: 'center', padLeft: '0' }
  ];

  columns.forEach((col, idx) => {
    const th = document.createElement('th');
    th.textContent = col.label;
    Object.assign(th.style, {
      width: col.width,
      textAlign: col.align,
      padding: '10px 0',
      paddingLeft: col.padLeft,
      fontSize: '12px',
      fontWeight: '800',
      color: '#334155',
      letterSpacing: '1px',
      borderRight: idx < columns.length - 1 ? '1px solid #cbd5e1' : 'none'
    });
    headerRow.appendChild(th);
  });
  thead.appendChild(headerRow);
  table.appendChild(thead);

  // Student Data
  // Grading rule: F is highest/best (F > E > D > C > B > A)
  // Uma has F, so Uma gets the single gold star.
  const students = [
    { name: 'Ravi', grade: 'C', isTop: false },
    { name: 'Tom',  grade: 'B', isTop: false },
    { name: 'Zoe',  grade: 'D', isTop: false },
    { name: 'Ann',  grade: 'A', isTop: false },
    { name: 'Ola',  grade: 'E', isTop: false },
    { name: 'Uma',  grade: 'F', isTop: true  }
  ];

  const tbody = document.createElement('tbody');

  students.forEach((student, index) => {
    const tr = document.createElement('tr');
    Object.assign(tr.style, {
      borderBottom: index < students.length - 1 ? '1px solid #cbd5e1' : 'none',
      backgroundColor: index % 2 === 1 ? '#f8fafc' : '#ffffff',
      height: '52px'
    });

    // Name Cell
    const tdName = document.createElement('td');
    tdName.textContent = student.name;
    Object.assign(tdName.style, {
      paddingLeft: '18px',
      fontSize: '19px',
      fontWeight: '600',
      color: '#0f172a',
      borderRight: '1px solid #cbd5e1'
    });

    // Grade Cell
    const tdGrade = document.createElement('td');
    tdGrade.textContent = student.grade;
    Object.assign(tdGrade.style, {
      textAlign: 'center',
      fontSize: '22px',
      fontWeight: '800',
      fontFamily: '"Courier New", Courier, monospace',
      color: '#1e293b',
      borderRight: '1px solid #cbd5e1'
    });

    // Star / Honors Cell
    const tdStar = document.createElement('td');
    Object.assign(tdStar.style, {
      textAlign: 'center',
      verticalAlign: 'middle',
      padding: '0'
    });

    if (student.isTop) {
      const starWrap = document.createElement('div');
      Object.assign(starWrap.style, {
        display: 'inline-flex',
        justifyContent: 'center',
        alignItems: 'center',
        filter: 'drop-shadow(0px 2px 3px rgba(180, 120, 0, 0.35))'
      });

      // Clean, sharp gold foil 5-pointed star SVG
      starWrap.innerHTML = `
        <svg width="38" height="38" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#FFE875" />
              <stop offset="45%" stop-color="#FFCC00" />
              <stop offset="100%" stop-color="#D48800" />
            </linearGradient>
          </defs>
          <polygon 
            points="50,5 63.5,34 95,37.5 71.5,59 78,90.5 50,74.5 22,90.5 28.5,59 5,37.5 36.5,34" 
            fill="url(#goldGrad)" 
            stroke="#9A6000" 
            stroke-width="4" 
            stroke-linejoin="round"
          />
          <polygon 
            points="50,13 60.5,36 86,39 67,56 72,81 50,68 28,81 33,56 14,39 39.5,36" 
            fill="none" 
            stroke="#FFF6C2" 
            stroke-width="1.5" 
            stroke-opacity="0.7"
          />
        </svg>
      `;
      tdStar.appendChild(starWrap);
    }

    tr.appendChild(tdName);
    tr.appendChild(tdGrade);
    tr.appendChild(tdStar);
    tbody.appendChild(tr);
  });

  table.appendChild(tbody);
  card.appendChild(table);

  // Footer with grading scale key (strictly no caption naming the top student)
  const footer = document.createElement('div');
  Object.assign(footer.style, {
    marginTop: '14px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    fontSize: '11px',
    color: '#475569',
    borderTop: '1px solid #cbd5e1',
    paddingTop: '10px',
    fontWeight: '600'
  });

  const scaleInfo = document.createElement('div');
  scaleInfo.textContent = 'GRADING SCALE (HIGHEST TO LOWEST): F – E – D – C – B – A';
  Object.assign(scaleInfo.style, {
    letterSpacing: '0.5px'
  });

  const formCode = document.createElement('div');
  formCode.textContent = 'FORM RC-9C';
  Object.assign(formCode.style, {
    color: '#94a3b8',
    fontSize: '10px',
    fontFamily: 'monospace'
  });

  footer.appendChild(scaleInfo);
  footer.appendChild(formCode);
  card.appendChild(footer);
}