async function render(stage) {
  stage.innerHTML = "";

  const NS = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(NS, "svg");
  svg.setAttribute("viewBox", "0 0 512 512");
  svg.setAttribute("width", "512");
  svg.setAttribute("height", "512");
  svg.setAttribute("role", "img");
  svg.style.display = "block";
  svg.style.width = "100%";
  svg.style.height = "100%";

  const el = (tag, attrs = {}, text = "") => {
    const node = document.createElementNS(NS, tag);
    Object.entries(attrs).forEach(([key, value]) => node.setAttribute(key, value));
    if (text) node.textContent = text;
    return node;
  };

  const defs = el("defs");

  const shadow = el("filter", {
    id: "shadow",
    x: "-20%",
    y: "-20%",
    width: "140%",
    height: "150%"
  });
  shadow.appendChild(el("feDropShadow", {
    dx: "0",
    dy: "7",
    stdDeviation: "8",
    "flood-color": "#162b44",
    "flood-opacity": "0.18"
  }));
  defs.appendChild(shadow);

  const paperGrad = el("linearGradient", {
    id: "paper",
    x1: "0",
    y1: "0",
    x2: "0",
    y2: "1"
  });
  paperGrad.appendChild(el("stop", { offset: "0", "stop-color": "#ffffff" }));
  paperGrad.appendChild(el("stop", { offset: "1", "stop-color": "#f4f7fa" }));
  defs.appendChild(paperGrad);

  const headerGrad = el("linearGradient", {
    id: "header",
    x1: "0",
    y1: "0",
    x2: "1",
    y2: "1"
  });
  headerGrad.appendChild(el("stop", { offset: "0", "stop-color": "#173e67" }));
  headerGrad.appendChild(el("stop", { offset: "1", "stop-color": "#255d88" }));
  defs.appendChild(headerGrad);

  const goldGrad = el("linearGradient", {
    id: "gold",
    x1: "0",
    y1: "0",
    x2: "0",
    y2: "1"
  });
  goldGrad.appendChild(el("stop", { offset: "0", "stop-color": "#ffe28a" }));
  goldGrad.appendChild(el("stop", { offset: "0.5", "stop-color": "#f6bd35" }));
  goldGrad.appendChild(el("stop", { offset: "1", "stop-color": "#c9810d" }));
  defs.appendChild(goldGrad);

  svg.appendChild(defs);

  svg.appendChild(el("rect", {
    x: "0", y: "0", width: "512", height: "512",
    fill: "#e8eef3"
  }));

  svg.appendChild(el("rect", {
    x: "18", y: "18", width: "476", height: "476", rx: "18",
    fill: "#dce5ec", opacity: "0.48"
  }));

  svg.appendChild(el("rect", {
    x: "34", y: "27", width: "444", height: "458", rx: "8",
    fill: "url(#paper)", filter: "url(#shadow)"
  }));

  svg.appendChild(el("rect", {
    x: "34", y: "27", width: "444", height: "112", rx: "8",
    fill: "url(#header)"
  }));
  svg.appendChild(el("rect", {
    x: "34", y: "125", width: "444", height: "14",
    fill: "url(#header)"
  }));

  svg.appendChild(el("text", {
    x: "60", y: "62",
    fill: "#bcd6e9",
    "font-family": "Arial, Helvetica, sans-serif",
    "font-size": "12",
    "font-weight": "700",
    "letter-spacing": "2.4"
  }, "ACADEMIC RECORD"));

  svg.appendChild(el("text", {
    x: "59", y: "99",
    fill: "#ffffff",
    "font-family": "Arial, Helvetica, sans-serif",
    "font-size": "27",
    "font-weight": "800",
    "letter-spacing": "1.1"
  }, "CLASS REPORT CARD"));

  svg.appendChild(el("text", {
    x: "449", y: "70",
    fill: "#ffffff",
    "text-anchor": "end",
    "font-family": "Arial, Helvetica, sans-serif",
    "font-size": "20",
    "font-weight": "700"
  }, "9C"));

  svg.appendChild(el("text", {
    x: "449", y: "96",
    fill: "#c5dced",
    "text-anchor": "end",
    "font-family": "Arial, Helvetica, sans-serif",
    "font-size": "11",
    "font-weight": "700",
    "letter-spacing": "1.4"
  }, "HOMEROOM"));

  const tableX = 54;
  const tableW = 404;
  const headerY = 139;
  const rowH = 48;

  svg.appendChild(el("rect", {
    x: tableX, y: headerY, width: tableW, height: 40,
    fill: "#edf2f6"
  }));

  svg.appendChild(el("text", {
    x: "78", y: "165",
    fill: "#526477",
    "font-family": "Arial, Helvetica, sans-serif",
    "font-size": "12",
    "font-weight": "800",
    "letter-spacing": "1.8"
  }, "STUDENT"));

  svg.appendChild(el("text", {
    x: "335", y: "165",
    fill: "#526477",
    "text-anchor": "middle",
    "font-family": "Arial, Helvetica, sans-serif",
    "font-size": "12",
    "font-weight": "800",
    "letter-spacing": "1.8"
  }, "GRADE"));

  svg.appendChild(el("line", {
    x1: "54", y1: "179", x2: "458", y2: "179",
    stroke: "#cbd6df", "stroke-width": "1.5"
  }));

  const students = [
    ["Ravi", "C"],
    ["Tom", "B"],
    ["Zoe", "D"],
    ["Ann", "A"],
    ["Ola", "E"],
    ["Uma", "F"]
  ];

  students.forEach(([name, grade], i) => {
    const top = 179 + i * rowH;
    const center = top + rowH / 2 + 1;

    if (i % 2 === 1) {
      svg.appendChild(el("rect", {
        x: tableX, y: top, width: tableW, height: rowH,
        fill: "#f7f9fb"
      }));
    }

    svg.appendChild(el("line", {
      x1: "54", y1: top + rowH, x2: "458", y2: top + rowH,
      stroke: "#d5dee6", "stroke-width": "1"
    }));

    svg.appendChild(el("text", {
      x: "78", y: center + 6,
      fill: "#21384c",
      "font-family": "Arial, Helvetica, sans-serif",
      "font-size": "18",
      "font-weight": "600"
    }, name));

    svg.appendChild(el("text", {
      x: "335", y: center + 7,
      fill: "#173e67",
      "text-anchor": "middle",
      "font-family": "Arial, Helvetica, sans-serif",
      "font-size": "22",
      "font-weight": "800"
    }, grade));

    if (name === "Uma") {
      const cx = 421;
      const cy = center;
      const points = [];
      for (let p = 0; p < 10; p++) {
        const angle = -Math.PI / 2 + p * Math.PI / 5;
        const radius = p % 2 === 0 ? 14 : 6.3;
        points.push(`${cx + Math.cos(angle) * radius},${cy + Math.sin(angle) * radius}`);
      }
      svg.appendChild(el("polygon", {
        points: points.join(" "),
        fill: "url(#gold)",
        stroke: "#b57912",
        "stroke-width": "1.2",
        "stroke-linejoin": "round"
      }));
    }
  });

  svg.appendChild(el("line", {
    x1: "54", y1: "179", x2: "54", y2: "467",
    stroke: "#cbd6df", "stroke-width": "1"
  }));
  svg.appendChild(el("line", {
    x1: "458", y1: "179", x2: "458", y2: "467",
    stroke: "#cbd6df", "stroke-width": "1"
  }));

  svg.appendChild(el("text", {
    x: "60", y: "475",
    fill: "#8493a1",
    "font-family": "Arial, Helvetica, sans-serif",
    "font-size": "9",
    "font-weight": "700",
    "letter-spacing": "1.1"
  }, "HOMEROOM 9C"));

  stage.appendChild(svg);
}