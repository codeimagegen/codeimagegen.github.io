async function render(stage) {
  const width = 512;
  const height = 512;

  // Create a temporary canvas to render the SVG to an image data
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');

  // SVG Data representing the Lungs and Heart
  const svgString = `
    <svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <!-- Lungs Gradient -->
        <linearGradient id="lungGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style="stop-color:#E0F7FA;stop-opacity:1" />
          <stop offset="50%" style="stop-color:#B2EBF2;stop-opacity:1" />
          <stop offset="100%" style="stop-color:#80DEEA;stop-opacity:1" />
        </linearGradient>
        
        <!-- Heart Gradient -->
        <linearGradient id="heartGradient" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" style="stop-color:#FFCDD2;stop-opacity:1" />
          <stop offset="100%" style="stop-color:#EF9A9A;stop-opacity:1" />
        </linearGradient>
        
        <!-- Rib Cages -->
        <linearGradient id="ribGradient" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" style="stop-color:#E3F2FD;stop-opacity:1" />
          <stop offset="100%" style="stop-color:#BBDEFB;stop-opacity:1" />
        </linearGradient>
      </defs>

      <!-- Background -->
      <rect width="${width}" height="${height}" fill="#F5F5F5" />
      
      <!-- Title -->
      <text x="${width/2}" y="60" font-family="sans-serif" font-size="24" text-anchor="middle" fill="#333">
        The Lungs
      </text>
      <text x="${width/2}" y="90" font-family="sans-serif" font-size="14" text-anchor="middle" fill="#666">
        Primary Organ for Gas Exchange
      </text>

      <!-- Rib Cage Backgrounds -->
      <!-- Left Side (Viewing Right Lung) -->
      <path d="M80,80 Q50,150 80,250 L100,380 Q70,400 40,380 Z" fill="url(#ribGradient)" opacity="0.3" />
      <path d="M80,80 Q50,150 80,250 L100,380 Q70,400 40,380 Z" stroke="#90CAF9" stroke-width="1" fill="none" opacity="0.5" />

      <!-- Right Side (Viewing Left Lung) -->
      <path d="M430,80 Q460,150 430,250 L410,380 Q440,400 470,380 Z" fill="url(#ribGradient)" opacity="0.3" />
      <path d="M430,80 Q460,150 430,250 L410,380 Q440,400 470,380 Z" stroke="#90CAF9" stroke-width="1" fill="none" opacity="0.5" />

      <!-- Bronchial Tubes (Left Side - Right Lung) -->
      <path d="M110,250 Q130,250 150,250 L150,280" stroke="#546E7A" stroke-width="4" fill="none" stroke-linecap="round" />
      <path d="M110,255 Q130,255 150,255 L150,285" stroke="#546E7A" stroke-width="4" fill="none" stroke-linecap="round" />

      <!-- Bronchial Tubes (Right Side - Left Lung) -->
      <path d="M400,250 Q380,250 360,250 L360,280" stroke="#546E7A" stroke-width="4" fill="none" stroke-linecap="round" />
      <path d="M400,255 Q380,255 360,255 L360,285" stroke="#546E7A" stroke-width="4" fill="none" stroke-linecap="round" />

      <!-- Left Lung (Viewed from right side) -->
      <path d="M80,80 Q40,150 80,250 L100,380 Q70,400 40,380 Z" fill="url(#lungGradient)" />
      <!-- Texture for Left Lung -->
      <g opacity="0.2">
         <path d="M80,100 Q60,130 80,160 L100,250 Q70,280 80,350 Z" fill="none" stroke="#006064" stroke-width="2" />
         <path d="M80,120 Q60,150 80,180 L100,270 Q70,300 80,370 Z" fill="none" stroke="#004D40" stroke-width="2" />
         <path d="M80,140 Q60,170 80,200 L100,290 Q70,320 80,390 Z" fill="none" stroke="#003325" stroke-width="2" />
      </g>

      <!-- Right Lung (Viewed from left side) -->
      <path d="M430,80 Q470,150 430,250 L410,380 Q440,400 470,380 Z" fill="url(#lungGradient)" />
      <!-- Texture for Right Lung -->
      <g opacity="0.2">
         <path d="M430,100 Q450,130 430,160 L410,250 Q440,280 430,350 Z" fill="none" stroke="#006064" stroke-width="2" />
         <path d="M430,120 Q450,150 430,180 L410,270 Q440,300 430,370 Z" fill="none" stroke="#004D40" stroke-width="2" />
         <path d="M430,140 Q450,170 430,200 L410,290 Q440,320 430,390 Z" fill="none" stroke="#003325" stroke-width="2" />
      </g>

      <!-- The Heart (Centered between lungs, slightly lower) -->
      <path d="M220,200 C180,200 160,240 160,280 C160,320 180,360 220,360 C280,360 300,320 300,280 C300,240 280,200 220,200 Z" fill="url(#heartGradient)" />
      
      <!-- Heart Chambers Detail -->
      <path d="M190,240 Q220,240 230,270" fill="none" stroke="#B71C1C" stroke-width="3" stroke-linecap="round" />
      <path d="M250,240 Q280,240 270,270" fill="none" stroke="#B71C1C" stroke-width="3" stroke-linecap="round" />

      <!-- Label Arrows -->
      <line x1="250" y1="150" x2="250" y2="180" stroke="#333" stroke-width="2" marker-end="url(#arrow)" />
      <text x="280" y="150" font-family="sans-serif" font-size="14" fill="#333">Left Lung</text>

      <line x1="260" y1="320" x2="290" y2="320" stroke="#333" stroke-width="2" marker-end="url(#arrow)" />
      <text x="300" y="335" font-family="sans-serif" font-size="14" fill="#333">Right Lung</text>
      <text x="300" y="365" font-family="sans-serif" font-size="12" fill="#666">*(Alveoli site)*</text>
      
      <!-- Arrow Marker Definition -->
      <marker id="arrow" markerWidth="10" markerHeight="10" refX="0" refY="3" orient="auto" markerUnits="strokeWidth">
        <path d="M0,0 L0,6 L9,3 z" fill="#333" />
      </marker>
    </svg>
  `;

  const img = new Image();
  img.src = 'data:image/svg+xml;base64,' + btoa(svgString);

  img.onload = function() {
    ctx.drawImage(img, 0, 0, width, height);
    
    // Remove canvas, add to stage
    stage.replaceChildren();
    stage.appendChild(canvas);
  };
}