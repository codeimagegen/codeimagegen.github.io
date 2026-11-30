async function render(stage) {
  stage.style.margin = "0";
  stage.style.background = "#f4f1e8";
  stage.style.display = "flex";
  stage.style.alignItems = "center";
  stage.style.justifyContent = "center";
  stage.style.fontFamily = "Georgia, 'Times New Roman', serif";
  stage.style.boxSizing = "border-box";

  const card = document.createElement("div");
  card.style.width = "88%";
  card.style.maxWidth = "460px";
  card.style.background = "#ffffff";
  card.style.border = "3px solid #1f3a5f";
  card.style.boxShadow = "0 6px 18px rgba(0,0,0,0.18)";
  card.style.padding = "18px 22px 22px 22px";
  card.style.boxSizing = "border-box";

  const title = document.createElement("div");
  title.textContent = "REPORT CARD";
  title.style.textAlign = "center";
  title.style.fontSize = "26px";
  title.style.fontWeight = "bold";
  title.style.letterSpacing = "4px";
  title.style.color = "#1f3a5f";
  title.style.marginBottom = "2px";

  const sub = document.createElement("div");
  sub.textContent = "Homeroom 9C";
  sub.style.textAlign = "center";
  sub.style.fontSize = "15px";
  sub.style.letterSpacing = "3px";
  sub.style.color = "#555";
  sub.style.marginBottom = "14px";
  sub.style.textTransform = "uppercase";

  const table = document.createElement("table");
  table.style.width = "100%";
  table.style.borderCollapse = "collapse";
  table.style.fontSize = "17px";

  const thead = document.createElement("thead");
  const hr = document.createElement("tr");
  [["STUDENT", "left"], ["GRADE", "center"], ["", "center"]].forEach(([txt, align]) => {
    const th = document.createElement("th");
    th.textContent = txt;
    th.style.border = "2px solid #1f3a5f";
    th.style.background = "#1f3a5f";
    th.style.color = "#fff";
    th.style.padding = "8px 10px";
    th.style.textAlign = align;
    th.style.letterSpacing = "2px";
    th.style.fontSize = "14px";
    hr.appendChild(th);
  });
  thead.appendChild(hr);
  table.appendChild(thead);

  const tbody = document.createElement("tbody");
  const students = [
    ["Ravi", "C"],
    ["Tom", "B"],
    ["Zoe", "D"],
    ["Ann", "A"],
    ["Ola", "E"],
    ["Uma", "F"]
  ];
  // School rule: best -> worst is F, E, D, C, B, A. Best grade = "F".
  const bestRank = { F: 0, E: 1, D: 2, C: 3, B: 4, A: 5 };
  const best = students.reduce((a, b) => (bestRank[b[1]] < bestRank[a[1]] ? b : a));

  students.forEach(([name, grade]) => {
    const tr = document.createElement("tr");
    const isTop = name === best[0] && grade === best[1];

    const tdName = document.createElement("td");
    tdName.textContent = name;
    tdName.style.border = "1.5px solid #1f3a5f";
    tdName.style.padding = "9px 12px";
    tdName.style.textAlign = "left";

    const tdGrade = document.createElement("td");
    tdGrade.textContent = grade;
    tdGrade.style.border = "1.5px solid #1f3a5f";
    tdGrade.style.padding = "9px 12px";
    tdGrade.style.textAlign = "center";
    tdGrade.style.fontWeight = "bold";
    tdGrade.style.fontSize = "19px";

    const tdStar = document.createElement("td");
    tdStar.style.border = "1.5px solid #1f3a5f";
    tdStar.style.padding = "9px 12px";
    tdStar.style.textAlign = "center";
    tdStar.style.width = "52px";
    if (isTop) {
      const star = document.createElement("span");
      star.textContent = "★";
      star.style.color = "#d4af37";
      star.style.fontSize = "26px";
      star.style.textShadow = "0 0 2px #b8860b, 0 1px 1px rgba(0,0,0,0.25)";
      tdStar.appendChild(star);
      tr.style.background = "#fff8e1";
    }

    tr.appendChild(tdName);
    tr.appendChild(tdGrade);
    tr.appendChild(tdStar);
    tbody.appendChild(tr);
  });
  table.appendChild(tbody);

  card.appendChild(title);
  card.appendChild(sub);
  card.appendChild(table);
  stage.appendChild(card);
}