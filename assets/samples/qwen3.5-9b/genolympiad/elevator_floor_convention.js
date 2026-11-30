<canvas id="stage"></canvas>

<script type="module">
import { createGooeySVG, renderTextSVG } from "https://cdn.jsdelivr.net/npm/epic-spinach/svg@2.1.1/+esm";

/**
 * @type {import('epic-spinach/svg').SVG}
 */
let svg;

let stage;
let canvas;
const width = 512;
const height = 512;
const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);

/**
 * @param {number} x 
 * @param {number} y 
 * @param {number} r 
 */
function createCircle(x, y, r) {
  return `<circle cx="${x}" cy="${y}" r="${r}" fill="${(x + y) % 2 === 0 ? "#fff" : "#eee"}" stroke="${(x + y) % 2 === 0 ? "#ccc" : "#bbb"}" stroke-width="1" />`;
}

async function initStage() {
  stage = document.querySelector("#stage");
  canvas = stage.getContext("2d");
  stage.width = width * pixelRatio;
  stage.height = height * pixelRatio;
  stage.style.width = `${width}px`;
  stage.style.height = `${height}px`;
  stage.style.imageRendering = "pixelated";
  
  const ctx = stage.getContext("2d");
  ctx.imageSmoothingEnabled = false;

  // Generate background grid
  let gridTexts = [];
  const gridSize = 24;
  for (let y = 0; y < height; y += gridSize) {
    for (let x = 0; x < width; x += gridSize) {
      gridTexts.push(createCircle(x, y, 1));
    }
  }

  // Add canvas to DOM to be drawn by SVG
  stage.innerHTML = gridTexts.join("");
  canvas = stage.getContext("2d");

  // Wait a bit for DOM to settle
  await new Promise(resolve => setTimeout(resolve, 50));
  
  // Draw grid to canvas
  canvas.fillStyle = "#333";
  gridTexts.forEach(circle => {
    const circleEl = document.createElementNS("http://www.w3.org/2000/svg", "circle");
    circleEl.innerHTML = circle;
    if (circleEl.children.length > 0) {
       const child = circleEl.firstChild;
       canvas.beginPath();
       canvas.arc(parseFloat(child.getAttribute("cx")), parseFloat(child.getAttribute("cy")), parseFloat(child.getAttribute("r")), 0, 2 * Math.PI);
       canvas.fill();
    }
  });

  svg = await createGooeySVG(stage, { width: width, height: height });

  // Generate background text overlay
  const textStrings = [];
  const textGridSize = 64;
  for (let y = 0; y < height; y += textGridSize) {
    for (let x = 0; x < width; x += textGridSize) {
      const str = renderTextSVG(`0x${(x * 255 + y * 255).toString(16)}`, {
        x, y, width: textGridSize, height: textGridSize,
        rotation: (Math.random() - 0.5) * 10,
        text: `0x${(x * 255 + y * 255).toString(16)}`,
        textOptions: { font: "8px monospace", fill: "black", opacity: 0.15 }
      });
      textStrings.push(str);
    }
  }
  
  stage.innerHTML = textStrings.join("");
  svg = await createGooeySVG(stage, { width: width, height: height });

  // Clear canvas for drawing
  canvas.clearRect(0, 0, width, height);
}

/**
 * @param {number} x 
 * @param {number} y 
 * @param {number} r 
 */
function createSquare(x, y, r) {
  return `<rect x="${x - r}" y="${y - r}" width="${r * 2}" height="${r * 2}" fill="${(x + y) % 2 === 0 ? "#fff" : "#eee"}" stroke="${(x + y) % 2 === 0 ? "#ccc" : "#bbb"}" stroke-width="1" />`;
}

async function render(stage) {
  if (stage !== document.querySelector("#stage")) return;
  await initStage();

  // Constants
  const bgColor = "#f0f0f0";
  const metalGradient = [
    { offset: 0.0, color: "#b0b0b0", stop: "black" },
    { offset: 0.3, color: "#ffffff", stop: "black" },
    { offset: 0.5, color: "#808080", stop: "black" },
    { offset: 0.8, color: "#c0c0c0", stop: "black" },
    { offset: 1.0, color: "#909090", stop: "black" }
  ];

  const panelW = 180;
  const panelH = 300;
  const panelX = (width - panelW) / 2;
  const panelY = (height - panelH) / 2 + 40; // Lowered to make room for floor labels

  // Floor configuration
  // US Convention: Ground = 1. 
  // We need 15 floors total. 
  // Buttons 1 through 15. 
  // The prompt asks for "15 above-ground floors" but also "Numbered floor at bottom and higher floors above". 
  // In US, 1 is bottom. 15 is top. 
  // The prompt asks: "lowest floor at bottom... highest floors above".
  // And "Numbering convention... exactly 15 buttons are shown for the 15 served floors."
  // This implies floors 1, 2, 3 ... 15.
  
  // Visual layout
  const gap = 6;
  const radius = 22;
  
  // Arrange buttons in a vertical stack on the left side of the panel
  const buttonContainerX = panelX + 20;
  const buttonContainerY = panelY + 20;
  
  const buttons = [];
  for (let i = 0; i < 15; i++) {
    // Stack them vertically
    const yPos = buttonContainerY + i * (radius * 2 + gap * 2);
    const xPos = buttonContainerX + radius + 25; // Spacing from edge
    buttons.push({ x: xPos, y: yPos, number: i + 1 });
  }

  // Draw Panel
  const panelWGradient = await generateGradient(400, 400, metalGradient);
  const path = `<path d="M${panelX},${panelY} L${panelX + panelW},${panelY} L${panelX + panelW},${panelY + panelH} L${panelX},${panelY + panelH} Z" fill="url(#panelGradient)" stroke="#999" stroke-width="2" />`;
  
  // Add panel to DOM
  stage.innerHTML = `
    <path id="panel" d="${path}" />
    <path id="shadow" d="${path}" fill="black" opacity="0.1" transform="translate(5, 5)" />
  `;
  
  svg = await createGooeySVG(stage, { width: width, height: height });

  // Draw Buttons
  const buttonsContainer = document.createElement("div");
  buttonsContainer.style.cssText = "display: flex; flex-direction: column; gap: 6px; padding-top: 20px;";
  
  for (let btn of buttons) {
    const btnDiv = document.createElement("div");
    btnDiv.style.cssText = `
      display: flex;
      justify-content: center;
      align-items: center;
      width: 44px;
      height: 44px;
      border-radius: 50%;
      background: linear-gradient(135deg, #e0e0e0 0%, #ffffff 50%, #bbbbbb 100%);
      box-shadow: 1px 1px 2px rgba(0,0,0,0.3), inset 1px 1px 2px rgba(255,255,255,0.7);
      border: 1px solid #999;
      margin: 5px;
    `;
    
    const numSpan = document.createElement("span");
    numSpan.textContent = btn.number;
    numSpan.style.cssText = "font-family: monospace; font-size: 18px; font-weight: bold; color: #333; text-shadow: 1px 1px 0 #fff;";
    
    btnDiv.appendChild(numSpan);
    buttonsContainer.appendChild(btnDiv);
  }
  
  // Render buttons as text overlay on top of the panel
  for (let btn of buttons) {
    const str = renderTextSVG(`Floor ${btn.number}`, {
      x: btn.x,
      y: btn.y,
      width: radius * 2,
      height: radius * 2,
      rotation: 0,
      text: `Floor ${btn.number}`,
      textOptions: { 
        font: "18px monospace", 
        fill: "#333", 
        opacity: 1,
        shadow: { color: "#fff", blur: 1, offset: { x: 1, y: 1 } }
      }
    });
    svg.appendChild(str);
  }

  // Draw Panel Labels (Floor 1 at bottom, etc.)
  const labelStr = renderTextSVG(`Floor 1`, {
    x: panelX + 10,
    y: panelY + panelH - 20,
    width: 60,
    height: 20,
    rotation: 0,
    text: "Floor 1",
    textOptions: { font: "12px sans-serif", fill: "#555", opacity: 0.8 }
  });
  svg.appendChild(labelStr);

  const labelStrTop = renderTextSVG(`Floor 15`, {
    x: panelX + 10,
    y: panelY + 40,
    width: 60,
    height: 20,
    rotation: 0,
    text: "Floor 15",
    textOptions: { font: "12px sans-serif", fill: "#555", opacity: 0.8 }
  });
  svg.appendChild(labelStrTop);

  // Draw Title "United States"
  const titleStr = renderTextSVG(`United States`, {
    x: width / 2 - 200,
    y: height - 30,
    width: 400,
    height: 40,
    rotation: 0,
    text: "United States",
    textOptions: { 
      font: "bold 16px sans-serif", 
      fill: "#444", 
      opacity: 1,
      align: "center"
    }
  });
  svg.appendChild(titleStr);

  // Draw Screws on panel
  const screwStr = renderTextSVG(`•`, {
    x: panelX + 5,
    y: panelY + 5,
    width: 8,
    height: 8,
    rotation: 0,
    text: "•",
    textOptions: { font: "10px serif", fill: "#aaa", opacity: 0.5 }
  });
  svg.appendChild(screwStr);

  const screwStr2 = renderTextSVG(`•`, {
    x: panelX + panelW - 5,
    y: panelY + panelH - 5,
    width: 8,
    height: 8,
    rotation: 0,
    text: "•",
    textOptions: { font: "10px serif", fill: "#aaa", opacity: 0.5 }
  });
  svg.appendChild(screwStr2);
}

async function generateGradient(width, height, stops) {
  return new Promise((resolve) => {
    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext("2d");
    
    const grd = ctx.createLinearGradient(0, 0, width, 0);
    stops.forEach(s => {
      grd.addColorStop(s.offset, s.color);
    });
    
    ctx.fillStyle = grd;
    ctx.fillRect(0, 0, width, height);
    resolve(canvas.toDataURL());
  });
}

render();
</script>