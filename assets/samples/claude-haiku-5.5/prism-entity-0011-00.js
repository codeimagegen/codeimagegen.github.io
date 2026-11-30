async function render(stage) {
  const NS = "http://www.w3.org/2000/svg";
  const el = (tag, attrs = {}, parent) => {
    const e = document.createElementNS(NS, tag);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  };

  stage.innerHTML = "";
  stage.style.width = "512px";
  stage.style.height = "512px";
  stage.style.position = stage.style.position || "relative";
  stage.style.overflow = "hidden";
  stage.style.background = "radial-gradient(circle at 50% 35%, #fdf7f8 0%, #f6e6ea 70%, #efd9df 100%)";

  const svg = el("svg", { viewBox: "0 0 512 512", width: 512, height: 512, xmlns: NS });
  svg.style.display = "block";
  stage.appendChild(svg);

  const defs = el("defs", {}, svg);

  // Body & head plush gradient
  const bodyGrad = el("radialGradient", { id: "bodyGrad", cx: "42%", cy: "35%", r: "65%" }, defs);
  el("stop", { offset: "0%", "stop-color": "#ffe3ea" }, bodyGrad);
  el("stop", { offset: "55%", "stop-color": "#f9c3d0" }, bodyGrad);
  el("stop", { offset: "100%", "stop-color": "#eba3b5" }, bodyGrad);

  const innerGrad = el("radialGradient", { id: "innerGrad", cx: "50%", cy: "40%", r: "60%" }, defs);
  el("stop", { offset: "0%", "stop-color": "#fff4f7" }, innerGrad);
  el("stop", { offset: "100%", "stop-color": "#f6c9d5" }, innerGrad);

  const muzzleGrad = el("radialGradient", { id: "muzzleGrad", cx: "50%", cy: "30%", r: "70%" }, defs);
  el("stop", { offset: "0%", "stop-color": "#fffafb" }, muzzleGrad);
  el("stop", { offset: "100%", "stop-color": "#fbe1e8" }, muzzleGrad);

  // Fur texture filter
  const fur = el("filter", { id: "fur", x: "-10%", y: "-10%", width: "120%", height: "120%" }, defs);
  el("feTurbulence", { type: "fractalNoise", baseFrequency: "0.9", numOctaves: "3", seed: "7", result: "noise" }, fur);
  el("feDiffuseLighting", { in: "noise", surfaceScale: "1.4", "lighting-color": "#ffffff", result: "light" }, fur)
    .appendChild(document.createElementNS(NS, "feDistantLight")).setAttribute("azimuth", "45");
  el("feComposite", { in: "light", in2: "SourceGraphic", operator: "arithmetic", k1: "1.15", k2: "0", k3: "0", k4: "0", result: "lit" }, fur);
  el("feComposite", { in: "lit", in2: "SourceGraphic", operator: "in" }, fur);

  // Soft blur for shadows and blush
  const soft = el("filter", { id: "soft", x: "-50%", y: "-50%", width: "200%", height: "200%" }, defs);
  el("feGaussianBlur", { stdDeviation: "4" }, soft);

  const blurBlush = el("filter", { id: "blush", x: "-50%", y: "-50%", width: "200%", height: "200%" }, defs);
  el("feGaussianBlur", { stdDeviation: "3.5" }, blurBlush);

  // Floor shadow
  el("ellipse", { cx: 256, cy: 446, rx: 130, ry: 20, fill: "#b98a96", opacity: 0.28, filter: "url(#soft)" }, svg);

  // Ears (behind head)
  const earL = el("g", { transform: "rotate(-9 210 120)" }, svg);
  el("ellipse", { cx: 210, cy: 92, rx: 30, ry: 98, fill: "url(#bodyGrad)", filter: "url(#fur)" }, earL);
  el("ellipse", { cx: 210, cy: 96, rx: 17, ry: 80, fill: "url(#innerGrad)", opacity: 0.9 }, earL);

  const earR = el("g", { transform: "rotate(9 302 120)" }, svg);
  el("ellipse", { cx: 302, cy: 92, rx: 30, ry: 98, fill: "url(#bodyGrad)", filter: "url(#fur)" }, earR);
  el("ellipse", { cx: 302, cy: 96, rx: 17, ry: 80, fill: "url(#innerGrad)", opacity: 0.9 }, earR);

  // Body
  const body = el("g", {}, svg);
  el("ellipse", { cx: 256, cy: 345, rx: 116, ry: 96, fill: "url(#bodyGrad)", filter: "url(#fur)" }, body);

  // Belly patch
  el("ellipse", { cx: 256, cy: 360, rx: 62, ry: 58, fill: "url(#innerGrad)", opacity: 0.55, filter: "url(#soft)" }, body);

  // Arms
  const armL = el("g", { transform: "rotate(18 170 330)" }, svg);
  el("ellipse", { cx: 166, cy: 326, rx: 30, ry: 52, fill: "url(#bodyGrad)", filter: "url(#fur)" }, armL);
  const armR = el("g", { transform: "rotate(-18 342 330)" }, svg);
  el("ellipse", { cx: 346, cy: 326, rx: 30, ry: 52, fill: "url(#bodyGrad)", filter: "url(#fur)" }, armR);

  // Feet
  el("ellipse", { cx: 212, cy: 418, rx: 44, ry: 26, fill: "url(#bodyGrad)", filter: "url(#fur)" }, svg);
  el("ellipse", { cx: 300, cy: 418, rx: 44, ry: 26, fill: "url(#bodyGrad)", filter: "url(#fur)" }, svg);
  el("ellipse", { cx: 212, cy: 424, rx: 22, ry: 11, fill: "#f2aabc", opacity: 0.5 }, svg);
  el("ellipse", { cx: 300, cy: 424, rx: 22, ry: 11, fill: "#f2aabc", opacity: 0.5 }, svg);

  // Stitched belly seam
  el("path", {
    d: "M 220 392 Q 256 404 292 392",
    fill: "none", stroke: "#d98ca2", "stroke-width": 2,
    "stroke-linecap": "round", "stroke-dasharray": "4 5", opacity: 0.7
  }, svg);

  // Head
  el("ellipse", { cx: 256, cy: 212, rx: 96, ry: 88, fill: "url(#bodyGrad)", filter: "url(#fur)" }, svg);

  // Cheek blush (bashful)
  el("ellipse", { cx: 190, cy: 240, rx: 18, ry: 10, fill: "#ff7f9e", opacity: 0.55, filter: "url(#blush)" }, svg);
  el("ellipse", { cx: 322, cy: 240, rx: 18, ry: 10, fill: "#ff7f9e", opacity: 0.55, filter: "url(#blush)" }, svg);

  // Muzzle
  el("ellipse", { cx: 256, cy: 246, rx: 40, ry: 28, fill: "url(#muzzleGrad)", filter: "url(#fur)" }, svg);

  // Eyes (looking slightly down, gentle lids)
  const eyeL = el("g", {}, svg);
  el("ellipse", { cx: 222, cy: 210, rx: 8, ry: 10, fill: "#3b2a33" }, eyeL);
  el("circle", { cx: 225, cy: 206, r: 2.8, fill: "#ffffff" }, eyeL);
  el("path", { d: "M 210 206 Q 222 196 234 206", fill: "none", stroke: "#c98a9b", "stroke-width": 2.2, "stroke-linecap": "round" }, eyeL);

  const eyeR = el("g", {}, svg);
  el("ellipse", { cx: 290, cy: 210, rx: 8, ry: 10, fill: "#3b2a33" }, eyeR);
  el("circle", { cx: 293, cy: 206, r: 2.8, fill: "#ffffff" }, eyeR);
  el("path", { d: "M 278 206 Q 290 196 302 206", fill: "none", stroke: "#c98a9b", "stroke-width": 2.2, "stroke-linecap": "round" }, eyeR);

  // Nose
  el("path", {
    d: "M 249 232 Q 256 226 263 232 Q 259 238 256 239 Q 253 238 249 232 Z",
    fill: "#d9657f", stroke: "#b84f68", "stroke-width": 1
  }, svg);

  // Mouth (small, shy smile)
  el("path", {
    d: "M 244 252 Q 250 259 256 252 Q 262 259 268 252",
    fill: "none", stroke: "#8c5566", "stroke-width": 2.2, "stroke-linecap": "round"
  }, svg);

  // Whiskers
  const whisk = "#c99aa6";
  el("path", { d: "M 200 246 L 170 240", stroke: whisk, "stroke-width": 1.4, "stroke-linecap": "round" }, svg);
  el("path", { d: "M 200 252 L 172 254", stroke: whisk, "stroke-width": 1.4, "stroke-linecap": "round" }, svg);
  el("path", { d: "M 312 246 L 342 240", stroke: whisk, "stroke-width": 1.4, "stroke-linecap": "round" }, svg);
  el("path", { d: "M 312 252 L 340 254", stroke: whisk, "stroke-width": 1.4, "stroke-linecap": "round" }, svg);

  // Ear stitching
  el("path", { d: "M 210 40 Q 214 96 210 150", fill: "none", stroke: "#d98ca2", "stroke-width": 1.5, "stroke-dasharray": "3 4", opacity: 0.4 }, svg);
  el("path", { d: "M 302 40 Q 298 96 302 150", fill: "none", stroke: "#d98ca2", "stroke-width": 1.5, "stroke-dasharray": "3 4", opacity: 0.4 }, svg);

  // Label tag hanging from left foot
  const tag = el("g", { transform: "translate(150 412) rotate(-6)" }, svg);
  el("path", { d: "M 0 0 Q -6 -14 4 -18", fill: "none", stroke: "#b8a7ad", "stroke-width": 1.5 }, tag);
  el("rect", { x: -12, y: -4, width: 34, height: 18, rx: 3, fill: "#fffdfd", stroke: "#e2cfd4", "stroke-width": 1 }, tag);
  const t = el("text", { x: 5, y: 8, "font-family": "Georgia, serif", "font-size": 6, "text-anchor": "middle", fill: "#6e4b57" }, tag);
  t.textContent = "JELLYCAT";

  // Subtle plush sheen
  el("ellipse", { cx: 220, cy: 180, rx: 36, ry: 18, fill: "#ffffff", opacity: 0.25, filter: "url(#blush)" }, svg);
  el("ellipse", { cx: 200, cy: 330, rx: 26, ry: 40, fill: "#ffffff", opacity: 0.12, filter: "url(#blush)" }, svg);
}