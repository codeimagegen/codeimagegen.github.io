async function render(stage) {
  const S = 512;
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", `0 0 ${S} ${S}`);
  svg.style.width = "100%";
  svg.style.height = "100%";
  svg.style.display = "block";

  stage.innerHTML = "";
  stage.appendChild(svg);

  const el = (tag, attrs = {}) => {
    const n = document.createElementNS("http://www.w3.org/2000/svg", tag);
    for (const k in attrs) n.setAttribute(k, attrs[k]);
    return n;
  };

  const defs = el("defs");
  svg.appendChild(defs);

  // cookie shadow gradient
  const sg = el("radialGradient", { id: "csh", cx: "0.5", cy: "0.5", r: "0.5" });
  sg.appendChild(el("stop", { offset: "0%", "stop-color": "#5a3a1a", "stop-opacity": "0.5" }));
  sg.appendChild(el("stop", { offset: "70%", "stop-color": "#5a3a1a", "stop-opacity": "0.25" }));
  sg.appendChild(el("stop", { offset: "100%", "stop-color": "#5a3a1a", "stop-opacity": "0" }));
  defs.appendChild(sg);

  // cookie body gradient
  const cg = el("radialGradient", { id: "cbody", cx: "0.42", cy: "0.38", r: "0.7" });
  cg.appendChild(el("stop", { offset: "0%", "stop-color": "#f6c96b" }));
  cg.appendChild(el("stop", { offset: "60%", "stop-color": "#e0a443" }));
  cg.appendChild(el("stop", { offset: "100%", "stop-color": "#b9792a" }));
  defs.appendChild(cg);

  // chocolate chip gradient
  const dg = el("radialGradient", { id: "chip", cx: "0.35", cy: "0.3", r: "0.8" });
  dg.appendChild(el("stop", { offset: "0%", "stop-color": "#5a3a22" }));
  dg.appendChild(el("stop", { offset: "100%", "stop-color": "#2c1810" }));
  defs.appendChild(dg);

  const g = el("g");
  svg.appendChild(g);

  // background
  const bg = el("rect", { x: 0, y: 0, width: S, height: S, fill: "#e8cfa8" });
  g.appendChild(bg);

  // ground
  const ground = el("rect", { x: 0, y: 350, width: S, height: 162, fill: "#d9b075" });
  g.appendChild(ground);
  const ground2 = el("rect", { x: 0, y: 420, width: S, height: 92, fill: "#c99a58" });
  g.appendChild(ground2);

  // soft shadow under all
  const sh = el("ellipse", { cx: 256, cy: 420, rx: 200, ry: 30, fill: "url(#csh)" });
  g.appendChild(sh);

  // ===== COOKIE (centered, behind) =====
  const cookieG = el("g");
  g.appendChild(cookieG);

  const cshadow = el("ellipse", { cx: 256, cy: 285, rx: 150, ry: 150, fill: "url(#csh)" });
  cookieG.appendChild(cshadow);

  // wavy edge: build a path
  let cookiePath = "";
  const cx = 256, cy = 230, R = 150;
  const bumps = 18;
  for (let i = 0; i <= bumps; i++) {
    const a = (i / bumps) * Math.PI * 2;
    const rr = R + Math.sin(a * bumps) * 12;
    const x = cx + Math.cos(a) * rr;
    const y = cy + Math.sin(a) * rr * 0.98;
    if (i === 0) cookiePath += `M ${x.toFixed(1)} ${y.toFixed(1)}`;
    else {
      const am = ((i - 0.5) / bumps) * Math.PI * 2;
      const rm = R + Math.sin(am * bumps) * 12;
      const xm = cx + Math.cos(am) * rm;
      const ym = cy + Math.sin(am) * rm * 0.98;
      cookiePath += ` Q ${xm.toFixed(1)} ${ym.toFixed(1)} ${x.toFixed(1)} ${y.toFixed(1)}`;
    }
  }
  cookiePath += " Z";
  const cbody = el("path", { d: cookiePath, fill: "url(#cbody)" });
  cookieG.appendChild(cbody);

  // inner lighter ring
  const cinner = el("circle", { cx: cx, cy: cy, r: 110, fill: "none", stroke: "#f7d189", "stroke-width": 6, "stroke-opacity": "0.5" });
  cookieG.appendChild(cinner);

  // chocolate chips
  const chips = [
    [175, 180, 16], [230, 155, 14], [300, 170, 17], [350, 215, 15],
    [320, 280, 16], [255, 300, 18], [190, 290, 15], [150, 230, 14],
    [215, 230, 13], [285, 235, 14], [250, 215, 12], [340, 260, 12],
    [200, 200, 11], [310, 250, 11], [245, 175, 10]
  ];
  chips.forEach(([x, y, r]) => {
    const c = el("ellipse", { cx: x, cy: y, rx: r, ry: r * 0.9, fill: "url(#chip)" });
    cookieG.appendChild(c);
    const hl = el("ellipse", { cx: x - r * 0.3, cy: y - r * 0.35, rx: r * 0.3, ry: r * 0.25, fill: "#7a5233", "fill-opacity": "0.7" });
    cookieG.appendChild(hl);
  });

  // ===== DOG 1 (left) =====
  function drawDog(x, y, bodyColor, bellyColor, earColor, flip) {
    const dg = el("g");
    const s = flip ? -1 : 1;
    dg.setAttribute("transform", `translate(${x},${y}) scale(${s},1)`);

    // shadow
    dg.appendChild(el("ellipse", { cx: 0, cy: 95, rx: 75, ry: 16, fill: "#000", "fill-opacity": "0.12" }));

    // back legs
    const legL = el("rect", { x: -50, y: 55, width: 20, height: 40, rx: 9, fill: bodyColor });
    dg.appendChild(legL);
    const legR = el("rect", { x: 32, y: 55, width: 20, height: 40, rx: 9, fill: bodyColor });
    dg.appendChild(legR);

    // body
    const body = el("ellipse", { cx: 0, cy: 35, rx: 62, ry: 42, fill: bodyColor });
    dg.appendChild(body);
    const belly = el("ellipse", { cx: 0, cy: 45, rx: 40, ry: 28, fill: bellyColor });
    dg.appendChild(belly);

    // tail
    const tail = el("path", { d: "M 58 20 q 35 -10 28 -40 q 20 30 -18 50 z", fill: bodyColor });
    dg.appendChild(tail);

    // head
    const head = el("circle", { cx: 0, cy: -30, r: 34, fill: bodyColor });
    dg.appendChild(head);
    // muzzle
    const muzzle = el("ellipse", { cx: 0, cy: -18, rx: 22, ry: 18, fill: bellyColor });
    dg.appendChild(muzzle);
    // nose
    dg.appendChild(el("ellipse", { cx: 0, cy: -22, rx: 8, ry: 6, fill: "#2a1a12" }));
    // mouth
    dg.appendChild(el("path", { d: "M 0 -16 q -8 8 -12 2 M 0 -16 q 8 8 12 2", stroke: "#2a1a12", "stroke-width": 2, fill: "none", "stroke-linecap": "round" }));
    // tongue
    dg.appendChild(el("path", { d: "M -5 -13 q 5 10 10 0 z", fill: "#e0607a" }));
    // eyes
    dg.appendChild(el("circle", { cx: -13, cy: -35, r: 4, fill: "#2a1a12" }));
    dg.appendChild(el("circle", { cx: 13, cy: -35, r: 4, fill: "#2a1a12" }));
    dg.appendChild(el("circle", { cx: -12, cy: -36, r: 1.3, fill: "#fff" }));
    dg.appendChild(el("circle", { cx: 14, cy: -36, r: 1.3, fill: "#fff" }));
    // ears (floppy)
    const ear1 = el("path", { d: "M -30 -48 q -18 -6 -12 22 q 14 2 16 -18 z", fill: earColor });
    dg.appendChild(ear1);
    const ear2 = el("path", { d: "M 30 -48 q 18 -6 12 22 q -14 2 -16 -18 z", fill: earColor });
    dg.appendChild(ear2);

    // front paws
    dg.appendChild(el("ellipse", { cx: -30, cy: 92, rx: 12, ry: 7, fill: bodyColor }));
    dg.appendChild(el("ellipse", { cx: 30, cy: 92, rx: 12, ry: 7, fill: bodyColor }));

    return dg;
  }

  g.appendChild(drawDog(120, 320, "#b5763b", "#e8c08a", "#7a4a1e", false));
  g.appendChild(drawDog(392, 320, "#6e4a2a", "#c9a06a", "#3e2410", true));

  // ===== PIG (front, center) =====
  function drawPig(x, y) {
    const pg = el("g");
    pg.setAttribute("transform", `translate(${x},${y})`);

    pg.appendChild(el("ellipse", { cx: 0, cy: 95, rx: 80, ry: 16, fill: "#000", "fill-opacity": "0.12" }));

    // body
    const body = el("ellipse", { cx: 0, cy: 30, rx: 72, ry: 46, fill: "#f2a3b0" });
    pg.appendChild(body);
    // belly lighter
    pg.appendChild(el("ellipse", { cx: 0, cy: 45, rx: 48, ry: 28, fill: "#f8c4cb" }));

    // legs
    const legX = [-52, -22, 22, 52];
    legX.forEach(lx => {
      pg.appendChild(el("rect", { x: lx - 10, y: 55, width: 20, height: 40, rx: 8, fill: "#f2a3b0" }));
      pg.appendChild(el("ellipse", { cx: lx, cy: 92, rx: 13, ry: 7, fill: "#e58a97" }));
    });

    // head
    const head = el("circle", { cx: 0, cy: -35, r: 38, fill: "#f2a3b0" });
    pg.appendChild(head);

    // ears
    pg.appendChild(el("path", { d: "M -34 -58 q -14 -22 -26 -6 q 2 22 22 20 z", fill: "#f2a3b0" }));
    pg.appendChild(el("path", { d: "M 34 -58 q 14 -22 26 -6 q -2 22 -22 20 z", fill: "#f2a3b0" }));
    pg.appendChild(el("path", { d: "M -34 -58 q -10 -14 -16 -4 q 2 14 14 14 z", fill: "#e58a97" }));
    pg.appendChild(el("path", { d: "M 34 -58 q 10 -14 16 -4 q -2 14 -14 14 z", fill: "#e58a97" }));

    // snout
    const snout = el("ellipse", { cx: 0, cy: -22, rx: 24, ry: 17, fill: "#f58ea0" });
    pg.appendChild(snout);
    pg.appendChild(el("ellipse", { cx: -8, cy: -22, rx: 4.5, ry: 7, fill: "#c95e6e" }));
    pg.appendChild(el("ellipse", { cx: 8, cy: -22, rx: 4.5, ry: 7, fill: "#c95e6e" }));

    // eyes
    pg.appendChild(el("circle", { cx: -15, cy: -42, r: 4.5, fill: "#2a1a12" }));
    pg.appendChild(el("circle", { cx: 15, cy: -42, r: 4.5, fill: "#2a1a12" }));
    pg.appendChild(el("circle", { cx: -14, cy: -43, r: 1.5, fill: "#fff" }));
    pg.appendChild(el("circle", { cx: 16, cy: -43, r: 1.5, fill: "#fff" }));

    // cheeks
    pg.appendChild(el("ellipse", { cx: -22, cy: -30, rx: 6, ry: 4, fill: "#f7b9c2", "fill-opacity": "0.7" }));
    pg.appendChild(el("ellipse", { cx: 22, cy: -30, rx: 6, ry: 4, fill: "#f7b9c2", "fill-opacity": "0.7" }));

    // tail (curly)
    pg.appendChild(el("path", {
      d: "M 70 15 q 14 -8 8 -18 q -8 -8 -14 2 q -4 10 6 12",
      stroke: "#e58a97", "stroke-width": 6, fill: "none", "stroke-linecap": "round"
    }));

    return pg;
  }

  g.appendChild(drawPig(256, 340));
}