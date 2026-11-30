async function render(stage) {
  const W = 512, H = 512;
  const NS = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(NS, "svg");
  svg.setAttribute("width", W); svg.setAttribute("height", H);
  svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
  stage.appendChild(svg);

  const el = (tag, attrs, parent) => {
    const e = document.createElementNS(NS, tag);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    (parent || svg).appendChild(e);
    return e;
  };
  const defs = el("defs", {});
  const grad = (id, stops) => {
    const g = el("linearGradient", { id, x1: "0", y1: "0", x2: "0", y2: "1" }, defs);
    stops.forEach(([o, c]) => el("stop", { offset: o, "stop-color": c }, g));
    return id;
  };
  const rad = (id, stops, cx, cy, r) => {
    const g = el("radialGradient", { id, cx, cy, r }, defs);
    stops.forEach(([o, c]) => el("stop", { offset: o, "stop-color": c }, g));
    return id;
  };

  // ---------- SKY ----------
  const skyId = grad("sky", [
    ["0", "#2e4a7a"], ["0.35", "#5d7fb0"], ["0.62", "#a8bcd8"],
    ["0.82", "#f0c98a"], ["1", "#e8a45f"]
  ]);
  el("rect", { x: 0, y: 0, width: W, height: H, fill: `url(#${skyId})` });

  // sun
  const sunId = rad("sun", [["0", "#fff6d8"], ["0.5", "#ffd98a"], ["1", "rgba(255,217,138,0)"]], "0.5", "0.5", "0.5");
  el("circle", { cx: 256, cy: 176, r: 110, fill: `url(#${sunId})`, opacity: 0.9 });
  el("circle", { cx: 256, cy: 176, r: 34, fill: "#fff2c4" });

  // clouds
  const cloud = (cx, cy, s, op) => {
    const g = el("g", { transform: `translate(${cx},${cy}) scale(${s})`, opacity: op });
    ["0,0 22,0 30,-10 52,-12 66,-2 84,-6 96,6 70,10 20,8"].forEach(() => {});
    el("path", { d: "M0 6 Q10 -8 26 -2 Q32 -16 50 -10 Q66 -18 78 -4 Q94 -6 96 6 Z", fill: "#fdf3e0" }, g);
    el("rect", { x: 0, y: 5, width: 96, height: 6, rx: 3, fill: "#fdf3e0" }, g);
  };
  cloud(60, 92, 1.0, 0.85); cloud(360, 70, 0.8, 0.7); cloud(440, 130, 0.6, 0.6); cloud(120, 160, 0.55, 0.5);

  // distant skyline silhouettes
  const sky2 = el("g", { opacity: 0.55 });
  el("path", { d: "M0 400 L0 340 L20 340 L20 320 L34 320 L34 344 L58 344 L58 316 L74 316 L74 300 L82 300 L82 344 L110 344 L110 326 L140 326 L140 350 L170 350 L170 332 L200 332 L200 352 L230 352 L230 330 L250 330 L250 352 Z", fill: "#3d4f74" }, sky2);
  el("path", { d: "M512 402 L512 336 L492 336 L492 314 L478 314 L478 340 L452 340 L452 312 L436 312 L436 296 L428 296 L428 340 L400 340 L400 322 L370 322 L370 346 L340 346 L340 330 L310 330 L310 350 L282 350 L282 334 L262 334 L262 352 Z", fill: "#3d4f74" }, sky2);

  // ground / water band
  el("rect", { x: 0, y: 400, width: W, height: 112, fill: "#2f4a5e" });
  // reflections
  const refl = el("g", { opacity: 0.25 });
  [232, 246, 260, 274].forEach((x, i) => el("rect", { x, y: 404, width: 8, height: 100 - i * 12, rx: 4, fill: "#c9d6e8" }, refl));
  [432, 446, 460, 474].forEach((x, i) => el("rect", { x, y: 404, width: 8, height: 100 - i * 12, rx: 4, fill: "#c9d6e8" }, refl));
  [[30, 470], [90, 440], [140, 480], [200, 452], [330, 468], [380, 444], [490, 476]].forEach(([x, y]) =>
    el("rect", { x, y, width: 22, height: 3, rx: 1.5, fill: "#8fb0c4", opacity: 0.5 }));

  // ---------- CLOCK FACE HELPER ----------
  function clockFace(cx, cy, r) {
    const g = el("g", {});
    // bezel
    el("circle", { cx, cy, r: r + 7, fill: "#c9a24b" }, g);
    el("circle", { cx, cy, r: r + 7, fill: "none", stroke: "#8a6a24", "stroke-width": 2 }, g);
    el("circle", { cx, cy, r: r, fill: "#f7f3e8" }, g);
    const faceId = rad("f" + cx + cy, [["0", "#ffffff"], ["0.8", "#f4efe0"], ["1", "#e2d9c2"]], "0.42", "0.38", "0.75");
    el("circle", { cx, cy, r: r, fill: `url(#${faceId})` }, g);
    el("circle", { cx, cy, r: r, fill: "none", stroke: "#9a8a5c", "stroke-width": 1.5 }, g);

    // minute ticks + numerals
    for (let i = 1; i <= 60; i++) {
      const a = (i / 60) * 2 * Math.PI - Math.PI / 2;
      const isHour = i % 5 === 0;
      const r1 = r * (isHour ? 0.84 : 0.90), r2 = r * 0.95;
      el("line", {
        x1: cx + r1 * Math.cos(a), y1: cy + r1 * Math.sin(a),
        x2: cx + r2 * Math.cos(a), y2: cy + r2 * Math.sin(a),
        stroke: isHour ? "#2a2a2a" : "#7a746a", "stroke-width": isHour ? 2.6 : 1
      }, g);
    }
    for (let n = 1; n <= 12; n++) {
      const a = (n / 12) * 2 * Math.PI - Math.PI / 2;
      const tr = r * 0.71;
      const t = el("text", {
        x: cx + tr * Math.cos(a), y: cy + tr * Math.sin(a),
        "text-anchor": "middle", "dominant-baseline": "central",
        "font-family": "Georgia, 'Times New Roman', serif",
        "font-weight": "bold", "font-size": r * 0.24, fill: "#23241f"
      }, g);
      t.textContent = String(n);
    }
    // brand mark
    const m = el("text", { x: cx, y: cy + r * 0.36, "text-anchor": "middle", "font-family": "Georgia, serif", "font-size": r * 0.11, fill: "#6b6353", "letter-spacing": "1.5" }, g);
    m.textContent = "STANDARD TIME";

    // hands
    const hand = (angleDeg, len, w, tail, color) => {
      const a = angleDeg * Math.PI / 180 - Math.PI / 2;
      el("line", {
        x1: cx - tail * Math.cos(a), y1: cy - tail * Math.sin(a),
        x2: cx + len * Math.cos(a), y2: cy + len * Math.sin(a),
        stroke: color, "stroke-width": w, "stroke-linecap": "round"
      }, g);
    };
    // given (hour, minute) in local civil time
    return function setClock(hour, minute) {
      const minAngle = minute * 6;
      const hourAngle = (hour % 12) * 30 + minute * 0.5;
      // clear previous hands (they are appended after tick marks; simplest: re-append fresh ones each call)
      const hh = hand(hourAngle, r * 0.50, r * 0.09, r * 0.12, "#23241f");
      const mh = hand(minAngle, r * 0.78, r * 0.055, r * 0.14, "#23241f");
      // reorder so minute above hour but both below center cap
      el("circle", { cx, cy, r: r * 0.06, fill: "#23241f" }, g);
      el("circle", { cx, cy, r: r * 0.028, fill: "#c9a24b" }, g);
      return [hh, mh];
    };
  }

  // ---------- LONDON TOWER (Big Ben style, left) ----------
  const london = el("g", {});
  // shadow
  el("ellipse", { cx: 186, cy: 402, rx: 58, ry: 10, fill: "#1d2b38", opacity: 0.45 }, london);
  const body = (x, y, w, h, fill, stroke) =>
    el("rect", { x, y, width: w, height: h, fill, stroke: stroke || "#2f2a20", "stroke-width": 1.5 }, london);

  // base plinth
  body(146, 372, 80, 30, "#8a734a");
  body(150, 372, 72, 6, "#a08a5e");
  // stone shaft with pilasters
  body(156, 210, 60, 162, "url(#lstone)");
  const lstone = grad("lstone", [["0", "#c9b98c"], ["0.5", "#b5a374"], ["1", "#9c8a5e"]]);
  body(156, 210, 60, 162, `url(#${lstone})`);
  body(163, 214, 8, 154, "#a08e60"); body(201, 214, 8, 154, "#a08e60");
  body(155, 210, 62, 8, "#cbb98d"); body(155, 288, 62, 6, "#cbb98d");
  // small arched windows
  [232, 260, 300, 330].forEach(y => {
    el("path", { d: `M172 ${y + 14} L172 ${y + 5} Q180 ${y - 3} 188 ${y + 5} L188 ${y + 14} Z`, fill: "#3a4560", stroke: "#2f2a20", "stroke-width": 1 }, london);
  });
  // belfry / clock block
  body(150, 148, 72, 64, "#9c8a5e");
  body(150, 148, 72, 8, "#c4b285");
  // clock
  const setLondon = clockFace(186, 180, 30);
  // roof: steep pointed spire
  el("path", { d: "M146 148 L186 76 L226 148 Z", fill: "#4a5a45", stroke: "#333d30", "stroke-width": 1.5 }, london);
  el("path", { d: "M166 148 L186 96 L206 148 Z", fill: "#3c4a39", opacity: 0.7 }, london);
  el("line", { x1: 186, y1: 76, x2: 186, y2: 56, stroke: "#333d30", "stroke-width": 3 }, london);
  el("circle", { cx: 186, cy: 53, r: 4, fill: "#d4b24a" }, london);

  // ---------- TOKYO TOWER (Wako style, right, slightly shorter & wider) ----------
  const tokyo = el("g", {});
  el("ellipse", { cx: 326, cy: 402, rx: 62, ry: 10, fill: "#1d2b38", opacity: 0.45 }, tokyo);
  const tstone = grad("tstone", [["0", "#d8d2c4"], ["0.5", "#c2bbab"], ["1", "#a8a192"]]);
  body(288, 372, 76, 30, "#9a9184", "#4a453a");
  body(296, 232, 60, 140, `url(#${tstone})`, "#4a453a");
  body(303, 236, 7, 132, "#b0a898"); body(342, 236, 7, 132, "#b0a898");
  body(295, 232, 62, 7, "#d8d2c4", "#4a453a"); body(295, 320, 62, 6, "#d8d2c4", "#4a453a");
  [258, 288, 340].forEach(y => {
    el("rect", { x: 314, y, width: 24, height: 20, fill: "#54637d", stroke: "#4a453a", "stroke-width": 1 }, tokyo);
    el("line", { x1: 326, y1: y, x2: 326, y2: y + 20, stroke: "#4a453a", "stroke-width": 1 }, tokyo);
  });
  // clock block
  body(290, 168, 72, 66, "#cfc8b8", "#4a453a");
  body(290, 168, 72, 7, "#e6e0d2", "#4a453a");
  const setTokyo = clockFace(326, 200, 30);
  // mansard dome roof
  el("path", { d: "M290 168 Q290 128 326 112 Q362 128 362 168 Z", fill: "#6d6a63", stroke: "#4a453a", "stroke-width": 1.5 }, tokyo);
  el("path", { d: "M302 168 Q302 134 326 122 Q350 134 350 168 Z", fill: "#5a5750", opacity: 0.75 }, tokyo);
  el("line", { x1: 326, y1: 112, x2: 326, y2: 92, stroke: "#4a453a", "stroke-width": 3 }, tokyo);
  el("circle", { cx: 326, cy: 89, r: 4, fill: "#d4b24a" }, tokyo);

  // set times: London 3:00 -> Tokyo 12:00 (9 hours ahead)
  setLondon(3, 0);
  setTokyo(12, 0);

  // ---------- LABELS ----------
  const label = (x, y, text, size, color) => {
    const t = el("text", {
      x, y, "text-anchor": "middle",
      "font-family": "Futura, 'Century Gothic', 'Trebuchet MS', sans-serif",
      "font-weight": "bold", "font-size": size, fill: color,
      "letter-spacing": size * 0.22
    });
    t.textContent = text;
    return t;
  };
  const ribbon = (cx, y, w, h) => {
    el("rect", { x: cx - w / 2, y, width: w, height: h, rx: 4, fill: "#1e2a3a", opacity: 0.82 });
  };
  ribbon(186, 428, 128, 40);
  ribbon(326, 428, 128, 40);
  label(186, 455, "LONDON", 26, "#f3e9d2");
  label(326, 455, "TOKYO", 26, "#f3e9d2");
  label(186, 447, "LONDON", 26, "#f3e9d2"); // ensure crispness
  // time zone captions
  label(186, 486, "UTC+0", 12, "#a8c2d8");
  label(326, 486, "UTC+9", 12, "#a8c2d8");

  // ---------- POSTER FRAME & TITLE ----------
  el("rect", { x: 10, y: 10, width: 492, height: 492, fill: "none", stroke: "#f3e9d2", "stroke-width": 3 });
  el("rect", { x: 16, y: 16, width: 480, height: 480, fill: "none", stroke: "#c9a24b", "stroke-width": 1.5 });
  const title = el("text", {
    x: 256, y: 42, "text-anchor": "middle",
    "font-family": "Futura, 'Century Gothic', 'Trebuchet MS', sans-serif",
    "font-weight": "bold", "font-size": 22, fill: "#f7efdd", "letter-spacing": "6"
  });
  title.textContent = "LONDON  \u2014  TOKYO";
  const sub = el("text", {
    x: 256, y: 60, "text-anchor": "middle",
    "font-family": "Georgia, serif", "font-style": "italic",
    "font-size": 11, fill: "#e8d9b8", "letter-spacing": "3"
  });
  sub.textContent = "SAME INSTANT \u00B7 NINE HOURS APART";
}
render(document.getElementById("stage"));