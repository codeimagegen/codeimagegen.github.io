async function render(stage) {
  stage.innerHTML = '';

  Object.assign(stage.style, {
    position: 'relative',
    width: '512px',
    height: '512px',
    overflow: 'hidden',
    boxSizing: 'border-box',
    fontFamily: 'Arial, Helvetica, sans-serif',
    color: '#111',
    border: '1px solid #8a7a55',
    background: [
      'radial-gradient(ellipse at 22% 18%, rgba(176,132,64,0.22) 0%, rgba(176,132,64,0) 55%)',
      'radial-gradient(ellipse at 85% 92%, rgba(160,110,50,0.20) 0%, rgba(160,110,50,0) 50%)',
      'linear-gradient(rgba(110,140,170,0.20) 1px, transparent 1px)',
      'linear-gradient(90deg, rgba(110,140,170,0.20) 1px, transparent 1px)',
      '#efe6c8'
    ].join(','),
    backgroundSize: '100% 100%, 100% 100%, 12px 12px, 12px 12px, 100% 100%',
    boxShadow: 'inset 0 0 45px rgba(120,80,20,0.35)'
  });

  stage.innerHTML = `
    <div style="position:absolute;left:0;right:0;top:8px;text-align:center;
                font-family:'Arial Black', Arial, Helvetica, sans-serif;
                font-weight:900;font-size:12.5px;letter-spacing:0.6px;
                text-transform:uppercase;">
      Ford Flathead V8 - 1949 Model - Assembly Guide
    </div>
    <div style="position:absolute;left:12px;right:12px;top:26px;height:2px;
                background:#222;"></div>
    <div style="position:absolute;left:12px;right:12px;top:30px;height:1px;
                background:#222;"></div>

    <svg viewBox="0 0 320 260" width="320" height="260"
         style="position:absolute;left:8px;top:40px;">
      <defs>
        <pattern id="fmHatch" width="4" height="4" patternUnits="userSpaceOnUse"
                 patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="4" stroke="#555" stroke-width="0.6"/>
        </pattern>
        <pattern id="fmFins" width="6" height="6" patternUnits="userSpaceOnUse">
          <line x1="0" y1="0" x2="0" y2="6" stroke="#333" stroke-width="0.5"/>
        </pattern>
      </defs>

      <!-- assembly guide lines -->
      <line x1="170" y1="0" x2="170" y2="260" stroke="#777" stroke-width="0.5"
            stroke-dasharray="2 2"/>

      <!-- Cylinder Head (1) -->
      <rect x="80" y="18" width="176" height="42" rx="3" fill="#fff" stroke="#111" stroke-width="1.4"/>
      <rect x="80" y="18" width="176" height="10" fill="url(#fmFins)" stroke="none"/>
      <circle cx="98" cy="40" r="5" fill="none" stroke="#111" stroke-width="0.8"/>
      <circle cx="134" cy="40" r="5" fill="none" stroke="#111" stroke-width="0.8"/>
      <circle cx="170" cy="40" r="5" fill="none" stroke="#111" stroke-width="0.8"/>
      <circle cx="206" cy="40" r="5" fill="none" stroke="#111" stroke-width="0.8"/>
      <circle cx="240" cy="40" r="5" fill="none" stroke="#111" stroke-width="0.8"/>
      <g fill="#111">
        <circle cx="86" cy="24" r="1.6"/><circle cx="250" cy="24" r="1.6"/>
        <circle cx="86" cy="54" r="1.6"/><circle cx="250" cy="54" r="1.6"/>
      </g>

      <!-- Engine Block (4) -->
      <rect x="80" y="62" width="176" height="84" fill="#fff" stroke="#111" stroke-width="1.4"/>
      <rect x="80" y="62" width="176" height="18" fill="url(#fmFins)" stroke="#111" stroke-width="0.8"/>
      <g fill="url(#fmHatch)" stroke="#111" stroke-width="0.8">
        <rect x="92" y="84" width="28" height="56"/>
        <rect x="128" y="84" width="28" height="56"/>
        <rect x="164" y="84" width="28" height="56"/>
        <rect x="200" y="84" width="28" height="56"/>
      </g>

      <!-- Timing Cover (7) -->
      <rect x="46" y="100" width="24" height="96" rx="2" fill="#fff" stroke="#111" stroke-width="1.2"/>
      <circle cx="58" cy="118" r="3" fill="none" stroke="#111" stroke-width="0.8"/>
      <circle cx="58" cy="178" r="3" fill="none" stroke="#111" stroke-width="0.8"/>

      <!-- Pistons and rods (2) -->
      <g stroke="#111" stroke-width="0.9" fill="#fff">
        <rect x="95" y="106" width="22" height="26"/>
        <rect x="131" y="106" width="22" height="26"/>
        <rect x="167" y="106" width="22" height="26"/>
        <rect x="203" y="106" width="22" height="26"/>
        <line x1="95" y1="114" x2="117" y2="114"/>
        <line x1="131" y1="114" x2="153" y2="114"/>
        <line x1="167" y1="114" x2="189" y2="114"/>
        <line x1="203" y1="114" x2="225" y2="114"/>
      </g>
      <g stroke="#111" stroke-width="2.2" stroke-linecap="round">
        <line x1="106" y1="132" x2="106" y2="198"/>
        <line x1="142" y1="132" x2="142" y2="198"/>
        <line x1="178" y1="132" x2="178" y2="198"/>
        <line x1="214" y1="132" x2="214" y2="198"/>
      </g>

      <!-- Crankshaft (3) -->
      <path d="M74 206 H270" stroke="#111" stroke-width="4" fill="none" stroke-linecap="round"/>
      <g fill="#fff" stroke="#111" stroke-width="1">
        <circle cx="106" cy="206" r="6"/>
        <circle cx="142" cy="206" r="6"/>
        <circle cx="178" cy="206" r="6"/>
        <circle cx="214" cy="206" r="6"/>
      </g>

      <!-- Flywheel (6) -->
      <ellipse cx="278" cy="206" rx="9" ry="28" fill="#fff" stroke="#111" stroke-width="1.3"/>
      <ellipse cx="278" cy="206" rx="3" ry="12" fill="none" stroke="#111" stroke-width="0.7"/>

      <!-- Oil Pan (5) -->
      <path d="M74 214 H262 L270 240 H66 Z" fill="#fff" stroke="#111" stroke-width="1.3"/>
      <path d="M66 240 H270" stroke="#111" stroke-width="0.8" fill="none"/>
      <g fill="#111">
        <circle cx="80" cy="227" r="1.4"/><circle cx="256" cy="227" r="1.4"/>
        <circle cx="100" cy="227" r="1.4"/><circle cx="236" cy="227" r="1.4"/>
      </g>

      <!-- Distributor (8) -->
      <rect x="265" y="40" width="8" height="12" fill="#fff" stroke="#111" stroke-width="0.9"/>
      <circle cx="269" cy="30" r="8" fill="#fff" stroke="#111" stroke-width="1.1"/>
      <circle cx="269" cy="30" r="2" fill="#111"/>

      <!-- Leader lines -->
      <g stroke="#111" stroke-width="0.6" fill="none">
        <line x1="80" y1="28" x2="22" y2="22"/>
        <line x1="80" y1="96" x2="22" y2="96"/>
        <line x1="46" y1="165" x2="22" y2="165"/>
        <line x1="74" y1="206" x2="22" y2="204"/>
        <line x1="66" y1="236" x2="22" y2="238"/>
        <line x1="225" y1="118" x2="298" y2="115"/>
        <line x1="282" y1="232" x2="298" y2="240"/>
        <line x1="268" y1="26" x2="298" y2="26"/>
      </g>
      <g fill="#111">
        <circle cx="80" cy="28" r="1.2"/><circle cx="80" cy="96" r="1.2"/>
        <circle cx="46" cy="165" r="1.2"/><circle cx="74" cy="206" r="1.2"/>
        <circle cx="66" cy="236" r="1.2"/><circle cx="225" cy="118" r="1.2"/>
        <circle cx="282" cy="232" r="1.2"/><circle cx="268" cy="26" r="1.2"/>
      </g>

      <!-- Number callouts -->
      <g font-family="Arial, Helvetica, sans-serif" font-size="7.5" font-weight="bold"
         text-anchor="middle" dominant-baseline="middle" fill="#111"
         stroke="#111" stroke-width="0.5">
        <circle cx="14" cy="22" r="7" fill="#fff" stroke-width="0.9"/><text x="14" y="23" stroke="none">1</text>
        <circle cx="14" cy="96" r="7" fill="#fff" stroke-width="0.9"/><text x="14" y="97" stroke="none">4</text>
        <circle cx="14" cy="165" r="7" fill="#fff" stroke-width="0.9"/><text x="14" y="166" stroke="none">7</text>
        <circle cx="14" cy="204" r="7" fill="#fff" stroke-width="0.9"/><text x="14" y="205" stroke="none">3</text>
        <circle cx="14" cy="238" r="7" fill="#fff" stroke-width="0.9"/><text x="14" y="239" stroke="none">5</text>
        <circle cx="305" cy="26" r="7" fill="#fff" stroke-width="0.9"/><text x="305" y="27" stroke="none">8</text>
        <circle cx="305" cy="115" r="7" fill="#fff" stroke-width="0.9"/><text x="305" y="116" stroke="none">2</text>
        <circle cx="305" cy="240" r="7" fill="#fff" stroke-width="0.9"/><text x="305" y="241" stroke="none">6</text>
      </g>
    </svg>

    <div style="position:absolute;left:340px;top:40px;width:164px;height:262px;
                border:2px solid #222;padding:6px 8px;box-sizing:border-box;
                background:rgba(255,253,240,0.5);">
      <div style="font-weight:bold;font-size:11px;text-align:center;
                  border-bottom:1px solid #222;padding-bottom:4px;margin-bottom:6px;
                  text-transform:uppercase;letter-spacing:0.5px;">Component List</div>
      <div style="font-size:9.5px;line-height:1.5;">
        <div>1. Cylinder Head</div>
        <div>2. Piston Assembly</div>
        <div>3. Crankshaft</div>
        <div>4. Engine Block</div>
        <div>5. Oil Pan</div>
        <div>6. Flywheel</div>
        <div>7. Timing Cover</div>
        <div>8. Distributor</div>
      </div>
      <div style="font-size:7.5px;margin-top:10px;border-top:1px dotted #555;padding-top:4px;
                  line-height:1.4;color:#333;">
        Refer to numbered callouts on illustration. Install in reverse order of disassembly.
      </div>
    </div>

    <div style="position:absolute;left:10px;top:312px;width:320px;height:120px;
                border:1.5px solid #222;padding:5px 8px;box-sizing:border-box;
                background:rgba(255,253,240,0.5);">
      <div style="font-weight:bold;font-size:10px;text-align:center;letter-spacing:0.5px;
                  border-bottom:1px solid #222;padding-bottom:3px;margin-bottom:4px;">
        TORQUE SPECIFICATIONS
      </div>
      <table style="width:100%;border-collapse:collapse;font-size:9px;">
        <tr><td style="padding:2px 4px;border-bottom:1px dotted #666;">Head Bolts</td>
            <td style="padding:2px 4px;border-bottom:1px dotted #666;text-align:right;">65-70 ft-lbs</td></tr>
        <tr><td style="padding:2px 4px;border-bottom:1px dotted #666;">Main Bearing Caps</td>
            <td style="padding:2px 4px;border-bottom:1px dotted #666;text-align:right;">90-100 ft-lbs</td></tr>
        <tr><td style="padding:2px 4px;border-bottom:1px dotted #666;">Connecting Rod Nuts</td>
            <td style="padding:2px 4px;border-bottom:1px dotted #666;text-align:right;">35-40 ft-lbs</td></tr>
        <tr><td style="padding:2px 4px;border-bottom:1px dotted #666;">Flywheel Bolts</td>
            <td style="padding:2px 4px;border-bottom:1px dotted #666;text-align:right;">55-60 ft-lbs</td></tr>
        <tr><td style="padding:2px 4px;border-bottom:1px dotted #666;">Intake Manifold Nuts</td>
            <td style="padding:2px 4px;border-bottom:1px dotted #666;text-align:right;">25-30 ft-lbs</td></tr>
        <tr><td style="padding:2px 4px;">Oil Pan Bolts</td>
            <td style="padding:2px 4px;text-align:right;">6-8 ft-lbs</td></tr>
      </table>
    </div>

    <div style="position:absolute;right:6px;bottom:4px;font-size:5.5px;color:#333;
                letter-spacing:0.2px;">
      Manual P/N 49-F-ENG-01, Copyright 1948, Dearborn Motor Company
    </div>
  `;

  return stage;
}