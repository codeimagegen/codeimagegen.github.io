async function render(stage) {
  stage.innerHTML = `
  <svg viewBox="0 0 512 512" width="512" height="512" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#7fb3e0"/>
        <stop offset="0.55" stop-color="#b8d6ee"/>
        <stop offset="1" stop-color="#e8f2f8"/>
      </linearGradient>
      <linearGradient id="lake" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#9cc4d8"/>
        <stop offset="1" stop-color="#6d9cb8"/>
      </linearGradient>
      <linearGradient id="tub" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#5a3a22"/>
        <stop offset="1" stop-color="#3a2414"/>
      </linearGradient>
      <radialGradient id="waterGlow" cx="0.5" cy="0.4" r="0.7">
        <stop offset="0" stop-color="#7fd4e8"/>
        <stop offset="1" stop-color="#2e7fa8"/>
      </radialGradient>
      <filter id="blur"><feGaussianBlur stdDeviation="6"/></filter>
      <filter id="soft"><feGaussianBlur stdDeviation="3"/></filter>
    </defs>

    <rect width="512" height="512" fill="url(#sky)"/>

    <!-- sun glow -->
    <circle cx="120" cy="95" r="55" fill="#fff6d8" opacity="0.55" filter="url(#blur)"/>
    <circle cx="120" cy="95" r="26" fill="#fffbe8" opacity="0.9" filter="url(#soft)"/>

    <!-- clouds -->
    <g fill="#ffffff" opacity="0.9" filter="url(#soft)">
      <ellipse cx="330" cy="80" rx="90" ry="26"/>
      <ellipse cx="390" cy="65" rx="65" ry="22"/>
      <ellipse cx="285" cy="68" rx="55" ry="18"/>
      <ellipse cx="120" cy="160" rx="80" ry="18" opacity="0.7"/>
      <ellipse cx="430" cy="150" rx="70" ry="15" opacity="0.6"/>
    </g>

    <!-- distant mountains -->
    <path d="M0,250 L70,180 L130,235 L200,165 L270,240 L340,175 L420,245 L512,190 L512,270 L0,270 Z" fill="#8fa8bd" opacity="0.85"/>
    <path d="M200,165 L230,195 L215,200 L245,215 L200,220 L175,200 Z" fill="#e8f0f6" opacity="0.8"/>
    <path d="M340,175 L365,205 L350,208 L372,220 L330,222 L315,200 Z" fill="#e8f0f6" opacity="0.8"/>
    <!-- nearer hills -->
    <path d="M0,275 L60,240 L140,275 L220,235 L310,280 L400,240 L512,280 L512,300 L0,300 Z" fill="#5c7a5e"/>

    <!-- lake -->
    <rect y="285" width="512" height="70" fill="url(#lake)"/>
    <g stroke="#ffffff" opacity="0.35" stroke-width="1.5">
      <line x1="40" y1="300" x2="130" y2="300"/>
      <line x1="200" y1="312" x2="320" y2="312"/>
      <line x1="90" y1="325" x2="220" y2="325"/>
      <line x1="330" y1="300" x2="430" y2="300"/>
      <line x1="380" y1="330" x2="480" y2="330"/>
    </g>
    <!-- mountain reflection -->
    <path d="M0,287 L70,300 L130,292 L200,302 L270,293 L340,300 L420,292 L512,300 L512,287 Z" fill="#b8d6ee" opacity="0.4"/>

    <!-- forest -->
    <g>
      <rect y="340" width="512" height="50" fill="#2f5a35"/>
      ${Array.from({length:60},(_,i)=>{
        const x=i*9+((i*37)%7), h=22+((i*29)%20);
        return `<path d="M${x},${345} L${x+4},${345-h} L${x+8},${345} Z" fill="${i%3? '#2e5632':'#244528'}"/>`;
      }).join('')}
      <rect y="348" width="512" height="45" fill="#274a2c"/>
    </g>

    <!-- deck -->
    <rect y="385" width="512" height="127" fill="#8a6642"/>
    ${Array.from({length:10},(_,i)=>`<rect y="${388+i*13}" width="512" height="11" fill="${['#94704a','#8a6642','#9c7850','#84603e'][i%4]}"/>`).join('')}
    ${Array.from({length:13},(_,i)=>`<rect x="${i*40+8}" y="388" width="3" height="124" fill="#6e5233" opacity="0.5"/>`).join('')}

    <!-- hot tub -->
    <g>
      <ellipse cx="300" cy="392" rx="105" ry="16" fill="#2b1a0e" opacity="0.35"/>
      <path d="M205,330 L395,330 L385,385 L215,385 Z" fill="url(#tub)"/>
      <path d="M205,330 L395,330 L395,340 L205,340 Z" fill="#6e4626"/>
      <rect x="205" y="326" width="190" height="10" rx="5" fill="#7a4e2c"/>
      <!-- water -->
      <ellipse cx="300" cy="334" rx="90" ry="11" fill="url(#waterGlow)"/>
      <ellipse cx="270" cy="332" rx="18" ry="3.5" fill="#bfeaf5" opacity="0.6"/>
      <ellipse cx="330" cy="337" rx="24" ry="4" fill="#bfeaf5" opacity="0.5"/>
      <!-- jets/bubbles -->
      <g fill="#ffffff" opacity="0.55">
        <circle cx="255" cy="333" r="2"/><circle cx="285" cy="336" r="2.5"/>
        <circle cx="315" cy="331" r="2"/><circle cx="345" cy="335" r="2.5"/>
        <circle cx="300" cy="333" r="1.5"/>
      </g>
      <!-- steam -->
      <g fill="#ffffff" opacity="0.35" filter="url(#blur)">
        <ellipse cx="265" cy="305" rx="20" ry="12"/>
        <ellipse cx="300" cy="285" rx="24" ry="15" opacity="0.7"/>
        <ellipse cx="330" cy="298" rx="18" ry="10" opacity="0.7"/>
        <ellipse cx="290" cy="262" rx="26" ry="14" opacity="0.5"/>
      </g>
      <!-- headrest & control -->
      <rect x="215" y="342" width="30" height="26" rx="8" fill="#c8c2b8" opacity="0.9"/>
      <circle cx="372" cy="352" r="6" fill="#d9d9d9"/>
    </g>

    <!-- deck railing hint -->
    <rect x="0" y="382" width="512" height="4" fill="#5c4327"/>
  </svg>`;
}