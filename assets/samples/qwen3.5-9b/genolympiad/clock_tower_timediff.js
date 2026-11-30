<!-- Container for the generated SVG (512x512) -->
<div id="stage"></div>

<script>
/**
 * Renders a clean travel poster illustration of two clock towers
 * side-by-side (London vs Tokyo) with accurate time offsets.
 */
async function render(stage) {
  // 1. Setup SVG Canvas (512x512)
  const svgNS = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(svgNS, "svg");
  svg.setAttribute("width", "512");
  svg.setAttribute("height", "512");
  svg.setAttribute("viewBox", "0 0 512 512");
  svg.style.fontFamily = '"Georgia", "Times New Roman", serif';
  svg.style.display = "block";
  svg.style.margin = "0 auto";
  svg.style.border = "1px solid #e0e0e0";
  svg.style.borderRadius = "4px";

  stage.appendChild(svg);

  // 2. Define Styles
  const defs = document.createElementNS(svgNS, "defs");
  svg.appendChild(defs);

  const styles = document.createElementNS(svgNS, "style");
  styles.textContent = `
    .poster-bg { fill: #f4f1ea; }
    .tower-base { fill: #d6c8a8; stroke: #bbaa8c; stroke-width: 1; }
    .tower-top { fill: #c4b393; stroke: #a89678; stroke-width: 1; }
    .window { fill: #e6e2d3; stroke: #a89678; stroke-width: 0.5; }
    .roof { fill: #8c3b18; }
    .cloud { fill: #ffffff; opacity: 0.9; }
    .flag { fill: #ffffff; }
    .flag-stripes { fill: #ffffff; stroke: #e74c3c; stroke-width: 2; }
    
    /* Clock Face */
    .clock-bg { fill: #fdfdfd; stroke: #333; stroke-width: 1.5; }
    .clock-ring { fill: none; stroke: #d4af37; stroke-width: 0.8; stroke-dasharray: 4,2; }
    .clock-center { fill: #333; }
    
    /* Hands */
    .hand-hour { fill: #2c3e50; stroke: #2c3e50; stroke-width: 2; stroke-linecap: round; }
    .hand-min { fill: #2c3e50; stroke: #2c3e50; stroke-width: 1.2; stroke-linecap: round; }
    .numeral { font-family: 'Georgia', serif; font-weight: bold; fill: #222; font-size: 14px; }
  `;
  svg.appendChild(styles);

  // 3. Draw Sky Background
  const sky = document.createElementNS(svgNS, "rect");
  sky.setAttribute("class", "poster-bg");
  sky.setAttribute("width", "512");
  sky.setAttribute("height", "512");
  svg.appendChild(sky);

  // 4. Draw Clouds (Background)
  const clouds = [
    { cx: 100, cy: 120, r: 30, ry: 20 },
    { cx: 130, cy: 140, r: 35, ry: 25 },
    { cx: 200, cy: 110, r: 25, ry: 18 },
    { cx: 380, cy: 80, r: 40, ry: 25 },
    { cx: 430, cy: 110, r: 30, ry: 20 }
  ];
  clouds.forEach(c => {
    const g = document.createElementNS(svgNS, "g");
    const circle = document.createElementNS(svgNS, "ellipse");
    circle.setAttribute("cx", c.cx);
    circle.setAttribute("cy", c.cy);
    circle.setAttribute("rx", c.r);
    circle.setAttribute("ry", c.ry);
    circle.setAttribute("class", "cloud");
    g.appendChild(circle);
    svg.appendChild(g);
  });

  // 5. Draw London Tower (Left Side)
  // London Clock: 3:00 PM (15:00) -> 3:00 Position
  // Hour hand at 90deg (3 o'clock). Minute hand at 0deg (12 o'clock).
  
  const towerX = 200;
  const towerW = 150;
  const towerY = 180;
  const roofY = 35;

  // Draw London Tower
  drawTower(svg, towerX, towerY, towerW, towerY - roofY, 'LONDON');
  drawClock(svg, 100, 100, 100, 3 * 30, 12 * 30); // Angle 90, Angle 0

  // 6. Draw Tokyo Tower (Right Side)
  // Tokyo Clock: 3:00 London + 9 hours = 12:00 PM (Noon).
  // Hour hand at 0deg (12 o'clock). Minute hand at 0deg (12 o'clock).
  
  const tokyoX = 362;
  const tokyoY = 180;
  const tokyoW = 150;
  
  // Draw Tokyo Tower
  drawTower(svg, tokyoX, tokyoY, tokyoW, tokyoY - roofY, 'TOKYO');
  drawClock(svg, 250, 100, 100, 12 * 30, 12 * 30); // Angle 0, Angle 0

  // 7. Add decorative travel elements
  addDecorativeElements(svg);
}

/**
 * Draws a stylized clock tower structure
 */
function drawTower(svg, x, y, w, h, label) {
  const rectBase = document.createElementNS("http://www.w3.org/2000/svg", "rect");
  rectBase.setAttribute("x", x);
  rectBase.setAttribute("y", y);
  rectBase.setAttribute("width", w);
  rectBase.setAttribute("height", h);
  rectBase.setAttribute("class", "tower-base");
  svg.appendChild(rectBase);

  // Windows
  const winW = w / 4;
  const winY = y + h / 4;
  const winH = h / 4;
  const winGap = w / 10;
  
  for(let i=1; i<4; i++) {
    const winX = x + (i * (winW + winGap)) - winW/2;
    const rectWin = document.createElementNS("http://www.w3.org/2000/svg", "rect");
    rectWin.setAttribute("x", winX);
    rectWin.setAttribute("y", winY);
    rectWin.setAttribute("width", winW);
    rectWin.setAttribute("height", winH);
    rectWin.setAttribute("class", "window");
    svg.appendChild(rectWin);
  }

  // Roof
  const poly = document.createElementNS("http://www.w3.org/2000/svg", "polygon");
  poly.setAttribute("points", 
    `${x + w/2},${y - roofY/2} ${x},${y - roofY} ${x + w},${y - roofY}`
  );
  poly.setAttribute("class", "roof");
  svg.appendChild(poly);

  // Spire
  const spire = document.createElementNS("http://www.w3.org/2000/svg", "polygon");
  spire.setAttribute("points", 
    `${x + w/2},${y - roofY} ${x + w/2 - 5},${y - roofY - 20} ${x + w/2 + 5},${y - roofY - 20}`
  );
  spire.setAttribute("class", "roof");
  svg.appendChild(spire);

  // Flag (Slightly different for flavor)
  const flagPole = document.createElementNS("http://www.w3.org/2000/svg", "line");
  flagPole.setAttribute("x1", x + w/2);
  flagPole.setAttribute("y1", y - roofY - 20);
  flagPole.setAttribute("x2", x + w/2 + 10);
  flagPole.setAttribute("y2", y - roofY - 20);
  flagPole.setAttribute("stroke", "#333");
  svg.appendChild(flagPole);

  const flag = document.createElementNS("http://www.w3.org/2000/svg", "rect");
  flag.setAttribute("x", x + w/2 + 10);
  flag.setAttribute("y", y - roofY - 22);
  flag.setAttribute("width", 25);
  flag.setAttribute("height", 15);
  flag.setAttribute("class", "flag-stripes"); // Union Jack-ish stripes
  svg.appendChild(flag);

  // Label
  const text = document.createElementNS("http://www.w3.org/2000/svg", "text");
  text.setAttribute("x", x + w/2);
  text.setAttribute("y", y + h/2 + 15);
  text.setAttribute("text-anchor", "middle");
  text.setAttribute("font-weight", "bold");
  text.setAttribute("font-size", "18");
  text.textContent = label;
  svg.appendChild(text);
}

/**
 * Draws an analog clock face
 * @param {SVGElement} svg - The SVG container
 * @param {number} cx - Center X
 * @param {number} cy - Center Y
 * @param {number} r - Radius
 * @param {number} hourAngle - Angle in degrees for hour hand (0 is 12 o'clock)
 * @param {number} minAngle - Angle in degrees for minute hand
 */
function drawClock(svg, cx, cy, r, hourAngle, minAngle) {
  // Face Group
  const g = document.createElementNS("http://www.w3.org/2000/svg", "g");
  
  // Background Circle
  const circle = document.createElementNS("http://www.w3.org/2000/svg", "circle");
  circle.setAttribute("cx", cx);
  circle.setAttribute("cy", cy);
  circle.setAttribute("r", r);
  circle.setAttribute("class", "clock-bg");
  g.appendChild(circle);

  // Inner Ring
  const ring = document.createElementNS("http://www.w3.org/2000/svg", "circle");
  ring.setAttribute("cx", cx);
  ring.setAttribute("cy", cy);
  ring.setAttribute("r", r - 10);
  ring.setAttribute("class", "clock-ring");
  g.appendChild(ring);

  // Numbers 1-12
  for (let i = 1; i <= 12; i++) {
    const angle = i * 30;
    const rad = angle * Math.PI / 180;
    // Slightly smaller radius for numbers
    const rx = cx + (r - 35) * Math.cos(rad);
    const ry = cy + (r - 35) * Math.sin(rad);
    
    const text = document.createElementNS("http://www.w3.org/2000/svg", "text");
    text.setAttribute("x", rx);
    text.setAttribute("y", ry);
    text.setAttribute("text-anchor", "middle");
    text.setAttribute("dominant-baseline", "middle");
    text.setAttribute("class", "numeral");
    text.textContent = i;
    g.appendChild(text);
  }

  // Hour Hand
  const handH = document.createElementNS("http://www.w3.org/2000/svg", "line");
  handH.setAttribute("x1", cx);
  handH.setAttribute("y1", cy);
  // Convert SVG angle (0 is East) to Clock angle (0 is North, CCW is negative in SVG, but we want standard clock)
  // Standard Clock: 12 is top (270 deg in SVG math). 3 is right (0 deg).
  // Input is 0..360 where 0 is 12.
  // SVG Angle = 270 - inputAngle
  const svgHourAngle = 270 - hourAngle;
  const handLenH = r * 0.5;
  const hEndX = cx + Math.cos(svgHourAngle * Math.PI / 180) * handLenH;
  const hEndY = cy + Math.sin(svgHourAngle * Math.PI / 180) * handLenH;
  
  handH.setAttribute("x2", hEndX);
  handH.setAttribute("y2", hEndY);
  handH.setAttribute("class", "hand-hour");
  g.appendChild(handH);

  // Minute Hand
  const handM = document.createElementNS("http://www.w3.org/2000/svg", "line");
  const svgMinAngle = 270 - minAngle;
  const handLenM = r * 0.7;
  const mEndX = cx + Math.cos(svgMinAngle * Math.PI / 180) * handLenM;
  const mEndY = cy + Math.sin(svgMinAngle * Math.PI / 180) * handLenM;

  handM.setAttribute("x1", cx);
  handM.setAttribute("y1", cy);
  handM.setAttribute("x2", mEndX);
  handM.setAttribute("y2", mEndY);
  handM.setAttribute("class", "hand-min");
  g.appendChild(handM);

  // Center Cap
  const centerCap = document.createElementNS("http://www.w3.org/2000/svg", "circle");
  centerCap.setAttribute("cx", cx);
  centerCap.setAttribute("cy", cy);
  centerCap.setAttribute("r", 5);
  centerCap.setAttribute("class", "clock-center");
  g.appendChild(centerCap);

  svg.appendChild(g);
}

/**
 * Adds decorative elements to enhance the travel poster feel
 */
function addDecorativeElements(svg) {
  // Decorative Frame Line
  const rect = document.createElementNS("http://www.w3.org/2000/svg", "rect");
  rect.setAttribute("x", 10);
  rect.setAttribute("y", 10);
  rect.setAttribute("width", "492");
  rect.setAttribute("height", "492");
  rect.setAttribute("fill", "none");
  rect.setAttribute("stroke", "#d4af37");
  rect.setAttribute("stroke-width", "4");
  rect.setAttribute("stroke-dasharray", "15,5");
  svg.appendChild(rect);

  // Text: "WORLD TIME"
  const textTitle = document.createElementNS("http://www.w3.org/2000/svg", "text");
  textTitle.setAttribute("x", 512/2);
  textTitle.setAttribute("y", 45);
  textTitle.setAttribute("text-anchor", "middle");
  textTitle.setAttribute("font-weight", "bold");
  textTitle.setAttribute("font-size", "28");
  textTitle.setAttribute("fill", "#555");
  textTitle.textContent = "WORLD TIME";
  svg.appendChild(textTitle);

  // Small Icons in corners
  // Bottom Left: Airplane
  const plane = document.createElementNS("http://www.w3.org/2000/svg", "path");
  plane.setAttribute("d", "M 20 380 L 50 350 L 20 340 L 30 330 L 40 350 L 25 350 Z"); // Abstract plane
  plane.setAttribute("fill", "#555");
  svg.appendChild(plane);

  // Bottom Right: Compass Rose (Abstract)
  const compass = document.createElementNS("http://www.w3.org/2000/svg", "circle");
  compass.setAttribute("cx", 480);
  compass.setAttribute("cy", 380);
  compass.setAttribute("r", 30);
  compass.setAttribute("fill", "none");
  compass.setAttribute("stroke", "#d4af37");
  compass.setAttribute("stroke-width", 2);
  svg.appendChild(compass);

  const n = document.createElementNS("http://www.w3.org/2000/svg", "text");
  n.setAttribute("x", 480);
  n.setAttribute("y", 360);
  n.setAttribute("text-anchor", "middle");
  n.setAttribute("font-size", "14");
  n.setAttribute("font-weight", "bold");
  n.setAttribute("fill", "#d4af37");
  n.textContent = "N";
  svg.appendChild(n);
}