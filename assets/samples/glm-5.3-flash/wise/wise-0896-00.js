<script>
async function render(stage) {
  stage.style.cssText = "width:512px;height:512px;position:relative;overflow:hidden;background:radial-gradient(circle at 35% 30%, #f4f6f8, #c8ccd2 70%, #9aa0a8)";
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", "0 0 512 512");
  svg.setAttribute("width", "512");
  svg.setAttribute("height", "512");
  svg.style.cssText = "position:absolute;inset:0";
  stage.appendChild(svg);
  const defs = `
  <defs>
    <linearGradient id="glassL" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stop-color="#ffffff" stop-opacity="0.75"/>
      <stop offset="0.08" stop-color="#ffffff" stop-opacity="0.25"/>
      <stop offset="0.3" stop-color="#ffffff" stop-opacity="0.05"/>
      <stop offset="0.72" stop-color="#ffffff" stop-opacity="0.05"/>
      <stop offset="0.9" stop-color="#ffffff" stop-opacity="0.3"/>
      <stop offset="1" stop-color="#ffffff" stop-opacity="0.7"/>
    </linearGradient>
    <linearGradient id="liquid" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stop-color="#dfeef2" stop-opacity="0.85"/>
      <stop offset="0.5" stop-color="#c8e4ec" stop-opacity="0.8"/>
      <stop offset="1" stop-color="#b7dbe6" stop-opacity="0.85"/>
    </linearGradient>
    <linearGradient id="meniscus" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stop-color="#ffffff" stop-opacity="0.9"/>
      <stop offset="1" stop-color="#ffffff" stop-opacity="0.4"/>
    </linearGradient>
    <radialGradient id="glare" cx="0.3" cy="0.15" r="0.8">
      <stop offset="0" stop-color="#ffffff" stop-opacity="0.9"/>
      <stop offset="1" stop-color="#ffffff" stop-opacity="0"/>
    </radialGradient>
  </defs>`;
  const beaker = `
  <g>
    <!-- shadow -->
    <ellipse cx="256" cy="470" rx="120" ry="18" fill="#000" opacity="0.18" filter="blur(2px)"/>
    <!-- liquid body -->
    <path d="M136 215 L136 430 Q136 458 256 458 Q376 458 376 430 L376 215 Z" fill="url(#liquid)"/>
    <!-- crystals at bottom -->
    <g fill="#f7fbfd" stroke="#cfe2ea" stroke-width="1">
      <polygon points="160,430 175,418 190,430 178,442 165,442"/>
      <polygon points="200,435 212,424 226,433 218,446 205,445"/>
      <polygon points="240,428 256,416 270,428 262,442 247,441"/>
      <polygon points="285,434 298,424 312,433 305,446 291,445"/>
      <polygon points="325,430 338,420 352,429 344,442 331,441"/>
      <polygon points="150,438 162,432 172,439 164,448 153,447"/>
      <polygon points="360,437 371,431 380,438 372,447 362,446"/>
    </g>
    <!-- suspended crystals -->
    <g fill="#eef7fa" stroke="#d3e6ee" stroke-width="0.8" opacity="0.9">
      <polygon points="200,340 210,332 219,340 212,349 203,348"/>
      <polygon points="295,310 303,303 311,310 306,318 298,318"/>
      <polygon points="250,375 259,368 267,375 262,384 253,383"/>
      <polygon points="230,290 237,285 244,290 240,297 233,296"/>
      <polygon points="320,365 328,359 335,365 331,373 323,372"/>
      <polygon points="180,300 187,295 193,300 189,307 183,306"/>
    </g>
    <!-- liquid surface -->
    <ellipse cx="256" cy="215" rx="120" ry="14" fill="#e6f4f8" opacity="0.9"/>
    <ellipse cx="256" cy="215" rx="120" ry="14" fill="none" stroke="url(#meniscus)" stroke-width="2"/>
    <ellipse cx="220" cy="212" rx="50" ry="6" fill="#ffffff" opacity="0.5"/>
    <!-- beaker glass walls -->
    <path d="M136 120 L136 430 Q136 458 256 458 Q376 458 376 430 L376 120" fill="none" stroke="#9fb3bd" stroke-width="3" opacity="0.6"/>
    <path d="M136 120 L136 430 Q136 458 256 458 Q376 458 376 430 L376 120 L368 120 L368 428 Q368 450 256 450 Q144 450 144 428 L144 120 Z" fill="url(#glassL)" opacity="0.55"/>
    <!-- rim -->
    <ellipse cx="256" cy="120" rx="120" ry="14" fill="none" stroke="#aebfca" stroke-width="4" opacity="0.75"/>
    <ellipse cx="256" cy="120" rx="120" ry="14" fill="none" stroke="#ffffff" stroke-width="1.5" opacity="0.8"/>
    <!-- spout -->
    <path d="M136 118 Q118 112 112 100 Q116 116 130 124 Z" fill="#b9c8d2" opacity="0.7"/>
    <!-- specular highlight -->
    <path d="M155 150 Q150 280 158 400 Q162 425 180 440 L186 440 Q168 420 165 395 Q158 280 163 150 Z" fill="#ffffff" opacity="0.45"/>
    <path d="M360 160 Q366 280 360 400" fill="none" stroke="#ffffff" stroke-width="5" opacity="0.4"/>
    <!-- measurements -->
    <g stroke="#7d93a0" stroke-width="2" opacity="0.5">
      <line x1="150" y1="190" x2="170" y2="190"/>
      <line x1="150" y1="240" x2="170" y2="240"/>
      <line x1="150" y1="290" x2="170" y2="290"/>
      <line x1="150" y1="340" x2="170" y2="340"/>
      <line x1="150" y1="390" x2="170" y2="390"/>
    </g>
    <text x="176" y="244" font-family="Arial" font-size="11" fill="#7d93a0" opacity="0.6">200</text>
    <text x="176" y="344" font-family="Arial" font-size="11" fill="#7d93a0" opacity="0.6">100</text>
  </g>`;
  svg.innerHTML = defs + beaker;
}
</script>