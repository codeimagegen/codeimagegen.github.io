```javascript
async function render(stage) {
  stage.innerHTML = "";
  stage.style.cssText = "width:512px;height:512px;overflow:hidden;position:relative;background:#f5f5f3;";

  const ns = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(ns, "svg");
  svg.setAttribute("viewBox", "0 0 512 512");
  svg.setAttribute("width", "512");
  svg.setAttribute("height", "512");
  svg.setAttribute("xmlns", ns);
  svg.style.display = "block";

  const defs = document.createElementNS(ns, "defs");

  const wallGrad = document.createElementNS(ns, "linearGradient");
  wallGrad.setAttribute("id", "wall");
  wallGrad.setAttribute("x1", "0");
  wallGrad.setAttribute("y1", "0");
  wallGrad.setAttribute("x2", "0");
  wallGrad.setAttribute("y2", "1");
  [
    ["0%", "#fafafa"],
    ["74%", "#f7f7f6"],
    ["100%", "#f1f1ef"]
  ].forEach(([o, c]) => {
    const s = document.createElementNS(ns, "stop");
    s.setAttribute("offset", o);
    s.setAttribute("stop-color", c);
    wallGrad.appendChild(s);
  });
  defs.appendChild(wallGrad);

  const benchGrad = document.createElementNS(ns, "linearGradient");
  benchGrad.setAttribute("id", "bench");
  benchGrad.setAttribute("x1", "0");
  benchGrad.setAttribute("y1", "0");
  benchGrad.setAttribute("x2", "0");
  benchGrad.setAttribute("y2", "1");
  [
    ["0%", "#d9dbda"],
    ["8%", "#cdd0cf"],
    ["100%", "#d6d8d7"]
  ].forEach(([o, c]) => {
    const s = document.createElementNS(ns, "stop");
    s.setAttribute("offset", o);
    s.setAttribute("stop-color", c);
    benchGrad.appendChild(s);
  });
  defs.appendChild(benchGrad);

  const trayGrad = document.createElementNS(ns, "linearGradient");
  trayGrad.setAttribute("id", "tray");
  trayGrad.setAttribute("x1", "0");
  trayGrad.setAttribute("y1", "0");
  trayGrad.setAttribute("x2", "0");
  trayGrad.setAttribute("y2", "1");
  [
    ["0%", "#aeb2b1"],
    ["18%", "#b9bcbb"],
    ["100%", "#969b9a"]
  ].forEach(([o, c]) => {
    const s = document.createElementNS(ns, "stop");
    s.setAttribute("offset", o);
    s.setAttribute("stop-color", c);
    trayGrad.appendChild(s);
  });
  defs.appendChild(trayGrad);

  const innerGrad = document.createElementNS(ns, "linearGradient");
  innerGrad.setAttribute("id", "trayInner");
  innerGrad.setAttribute("x1", "0");
  innerGrad.setAttribute("y1", "0");
  innerGrad.setAttribute("x2", "0");
  innerGrad.setAttribute("y2", "1");
  [
    ["0%", "#888d8c"],
    ["100%", "#a7abaa"]
  ].forEach(([o, c]) => {
    const s = document.createElementNS(ns, "stop");
    s.setAttribute("offset", o);
    s.setAttribute("stop-color", c);
    innerGrad.appendChild(s);
  });
  defs.appendChild(innerGrad);

  const shadow = document.createElementNS(ns, "filter");
  shadow.setAttribute("id", "shadow");
  shadow.setAttribute("x", "-20%");
  shadow.setAttribute("y", "-30%");
  shadow.setAttribute("width", "150%");
  shadow.setAttribute("height", "180%");
  const drop = document.createElementNS(ns, "feDropShadow");
  drop.setAttribute("dx", "0");
  drop.setAttribute("dy", "2");
  drop.setAttribute("stdDeviation", "2");
  drop.setAttribute("flood-color", "#58605f");
  drop.setAttribute("flood-opacity", ".22");
  shadow.appendChild(drop);
  defs.appendChild(shadow);

  const smallShadow = document.createElementNS(ns, "filter");
  smallShadow.setAttribute("id", "smallShadow");
  smallShadow.setAttribute("x", "-40%");
  smallShadow.setAttribute("y", "-40%");
  smallShadow.setAttribute("width", "180%");
  smallShadow.setAttribute("height", "180%");
  const drop2 = document.createElementNS(ns, "feDropShadow");
  drop2.setAttribute("dx", "0");
  drop2.setAttribute("dy", "1");
  drop2.setAttribute("stdDeviation", ".75");
  drop2.setAttribute("flood-color", "#343938");
  drop2.setAttribute("flood-opacity", ".25");
  smallShadow.appendChild(drop2);
  defs.appendChild(smallShadow);

  svg.appendChild(defs);

  function rect(x, y, w, h, fill, extra = {}) {
    const el = document.createElementNS(ns, "rect");
    el.setAttribute("x", x);
    el.setAttribute("y", y);
    el.setAttribute("width", w);
    el.setAttribute("height", h);
    el.setAttribute("fill", fill);
    Object.entries(extra).forEach(([k, v]) => el.setAttribute(k, v));
    svg.appendChild(el);
    return el;
  }

  rect(0, 0, 512, 337, "url(#wall)");
  rect(0, 337, 512, 175, "url(#bench)");
  rect(0, 334, 512, 4, "#c4c7c6");

  rect(27, 28, 458, 284, "#fdfdfc", {
    rx: "3",
    filter: "url(#shadow)",
    stroke: "#d7d9d8",
    "stroke-width": "1.5"
  });
  rect(35, 36, 442, 268, "#ffffff", {
    rx: "1.5",
    stroke: "#f4f4f3",
    "stroke-width": "1"
  });

  // Exactly 48 irregularly scattered green magnets
  const greenMagnets = [
    [66,64],[130,54],[207,72],[276,51],[351,69],[430,49],
    [93,100],[173,116],[245,98],[319,116],[403,103],[458,137],
    [53,151],[131,158],[211,143],[284,162],[364,145],[425,177],
    [92,198],[166,187],[242,209],[326,194],[389,222],[459,211],
    [54,245],[126,236],[202,260],[279,239],[350,266],[423,250],
    [88,283],[157,279],[235,290],[310,278],[382,294],[451,282],
    [112,78],[193,46],[299,85],[383,86],[65,126],[251,132],
    [341,126],[453,81],[126,215],[210,235],[293,219],[382,181]
  ];

  greenMagnets.forEach(([cx, cy]) => {
    const c = document.createElementNS(ns, "circle");
    c.setAttribute("cx", cx);
    c.setAttribute("cy", cy);
    c.setAttribute("r", "8");
    c.setAttribute("fill", "#278c48");
    c.setAttribute("filter", "url(#smallShadow)");
    svg.appendChild(c);
  });

  rect(40, 373, 432, 112, "url(#tray)", {
    rx: "10",
    filter: "url(#shadow)"
  });
  rect(49, 382, 414, 94, "url(#trayInner)", {
    rx: "6",
    stroke: "#838887",
    "stroke-width": "1"
  });
  rect(53, 386, 406, 86, "#a8acab", {
    rx: "4",
    opacity: ".35"
  });

  // Exactly 12 separate flat red discs
  const discs = [
    [84,405], [151,398], [226,414], [305,396],
    [385,407], [438,397], [116,448], [191,442],
    [267,452], [344,438], [414,451], [64,449]
  ];

  discs.forEach(([cx, cy]) => {
    const c = document.createElementNS(ns, "circle");
    c.setAttribute("cx", cx);
    c.setAttribute("cy", cy);
    c.setAttribute("r", "15");
    c.setAttribute("fill", "#d92e2a");
    c.setAttribute("filter", "url(#smallShadow)");
    svg.appendChild(c);
  });

  stage.appendChild(svg);
}
```