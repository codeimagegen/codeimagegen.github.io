async function render(stage) {
  stage.innerHTML = "";
  stage.style.width = "512px";
  stage.style.height = "512px";
  stage.style.margin = "0";
  stage.style.padding = "0";
  stage.style.boxSizing = "border-box";
  stage.style.background = "#ffffff";
  stage.style.fontFamily = "Arial, Helvetica, sans-serif";
  stage.style.display = "flex";
  stage.style.flexDirection = "column";
  stage.style.alignItems = "center";
  stage.style.justifyContent = "center";
  stage.style.overflow = "hidden";

  const title = document.createElement("div");
  title.textContent = "Homeroom 9C \u2014 Report Card";
  title.style.fontSize = "26px";
  title.style.fontWeight = "bold";
  title.style.color = "#1a237e";
  title.style.marginBottom = "12px";
  stage.appendChild(title);

  const table = document.createElement("table");
  table.style.borderCollapse = "collapse";
  table.style.width = "470px";
  table.style.height = "400px";
  table.style.fontSize = "24px";
  table.style.border = "3px solid #1a237e";

  const students = [
    { name: "Ravi", grade: "C" },
    { name: "Tom", grade: "B" },
    { name: "Zoe", grade: "D" },
    { name: "Ann", grade: "A" },
    { name: "Ola", grade: "E" },
    { name: "Uma", grade: "F" }
  ];

  // Under this school's rule, the best grade is F (ranking F > E > D > C > B > A).
  const rank = { F: 6, E: 5, D: 4, C: 3, B: 2, A: 1 };
  let topIndex = 0;
  students.forEach((s, i) => {
    if (rank[s.grade] > rank[students[topIndex].grade]) topIndex = i;
  });

  const thead = document.createElement("thead");
  const hr = document.createElement("tr");
  ["", "NAME", "GRADE"].forEach((txt, idx) => {
    const th = document.createElement("th");
    th.textContent = txt;
    th.style.background = "#1a237e";
    th.style.color = "#ffffff";
    th.style.padding = "8px 14px";
    th.style.border = "2px solid #1a237e";
    th.style.textAlign = idx === 2 ? "center" : "left";
    th.style.width = idx === 0 ? "50px" : "";
    hr.appendChild(th);
  });
  thead.appendChild(hr);
  table.appendChild(thead);

  const tbody = document.createElement("tbody");
  students.forEach((s, i) => {
    const tr = document.createElement("tr");
    tr.style.background = i % 2 === 0 ? "#e8eaf6" : "#ffffff";

    const starTd = document.createElement("td");
    starTd.style.border = "2px solid #1a237e";
    starTd.style.textAlign = "center";
    starTd.style.padding = "4px";
    if (i === topIndex) {
      const star = document.createElement("span");
      star.textContent = "\u2605";
      star.style.color = "#FFD700";
      star.style.fontSize = "30px";
      star.style.textShadow = "0 0 2px #B8860B";
      starTd.appendChild(star);
    }
    tr.appendChild(starTd);

    const nameTd = document.createElement("td");
    nameTd.textContent = s.name;
    nameTd.style.border = "2px solid #1a237e";
    nameTd.style.padding = "8px 14px";
    nameTd.style.color = "#212121";
    tr.appendChild(nameTd);

    const gradeTd = document.createElement("td");
    gradeTd.textContent = s.grade;
    gradeTd.style.border = "2px solid #1a237e";
    gradeTd.style.textAlign = "center";
    gradeTd.style.fontWeight = "bold";
    gradeTd.style.color = "#1a237e";
    tr.appendChild(gradeTd);

    tbody.appendChild(tr);
  });
  table.appendChild(tbody);
  stage.appendChild(table);
}