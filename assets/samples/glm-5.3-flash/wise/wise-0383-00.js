async function render(stage) {
  stage.innerHTML = `
  <div style="width:512px;height:512px;background:radial-gradient(circle at 50% 30%, #4a5a6a, #1c2228 75%);display:flex;flex-direction:column;align-items:center;justify-content:center;font-family:Georgia,serif;position:relative;overflow:hidden;">
    <div style="position:absolute;inset:0;background:radial-gradient(ellipse at 50% 20%, rgba(255,255,255,0.08), transparent 60%);"></div>
    <svg width="360" height="380" viewBox="0 0 360 380" style="position:relative;filter:drop-shadow(0 18px 30px rgba(0,0,0,0.6));">
      <defs>
        <radialGradient id="lungL" cx="35%" cy="35%" r="75%">
          <stop offset="0%" stop-color="#f2a0a0"/>
          <stop offset="45%" stop-color="#d97b7b"/>
          <stop offset="80%" stop-color="#a85151"/>
          <stop offset="100%" stop-color="#7d3535"/>
        </radialGradient>
        <radialGradient id="lungR" cx="65%" cy="35%" r="75%">
          <stop offset="0%" stop-color="#f2a0a0"/>
          <stop offset="45%" stop-color="#d97b7b"/>
          <stop offset="80%" stop-color="#a85151"/>
          <stop offset="100%" stop-color="#7d3535"/>
        </radialGradient>
        <linearGradient id="trachea" x1="0" x2="1">
          <stop offset="0%" stop-color="#e8b8b0"/>
          <stop offset="50%" stop-color="#c98f88"/>
          <stop offset="100%" stop-color="#e8b8b0"/>
        </linearGradient>
        <filter id="soft"><feGaussianBlur stdDeviation="1.5"/></filter>
      </defs>
      <!-- trachea -->
      <path d="M180 30 L180 120" stroke="url(#trachea)" stroke-width="26" stroke-linecap="round" fill="none"/>
      <g stroke="#a86860" stroke-width="2" opacity="0.6">
        <line x1="168" y1="45" x2="192" y2="45"/>
        <line x1="168" y1="58" x2="192" y2="58"/>
        <line x1="168" y1="71" x2="192" y2="71"/>
        <line x1="168" y1="84" x2="192" y2="84"/>
        <line x1="168" y1="97" x2="192" y2="97"/>
      </g>
      <!-- bronchi -->
      <path d="M180 118 C160 135, 140 150, 120 165" stroke="url(#trachea)" stroke-width="16" fill="none" stroke-linecap="round"/>
      <path d="M180 118 C200 135, 220 150, 240 165" stroke="url(#trachea)" stroke-width="16" fill="none" stroke-linecap="round"/>
      <!-- left lung (viewer left) -->
      <path d="M120 160 C70 175, 40 230, 42 290 C44 345, 70 372, 110 372 C150 372, 172 350, 174 300 C175 245, 168 185, 130 162 C126 159, 123 159, 120 160 Z" fill="url(#lungL)"/>
      <!-- right lung -->
      <path d="M240 160 C290 175, 322 225, 320 285 C318 340, 292 372, 252 372 C215 372, 190 352, 188 302 C186 245, 194 185, 232 162 C235 159, 238 159, 240 160 Z" fill="url(#lungR)"/>
      <!-- bronchial tree highlights -->
      <g stroke="#8f4444" stroke-width="3" fill="none" opacity="0.55" filter="url(#soft)">
        <path d="M125 168 C105 200, 95 240, 92 290"/>
        <path d="M118 190 C100 215, 88 250, 85 300"/>
        <path d="M235 168 C255 200, 265 240, 268 290"/>
        <path d="M242 190 C260 215, 272 250, 275 300"/>
      </g>
      <!-- sheen -->
      <ellipse cx="85" cy="235" rx="30" ry="55" fill="rgba(255,255,255,0.14)" transform="rotate(-18 85 235)"/>
      <ellipse cx="278" cy="235" rx="30" ry="55" fill="rgba(255,255,255,0.14)" transform="rotate(18 278 235)"/>
    </svg>
    <div style="color:#e8dcd6;font-size:26px;letter-spacing:4px;margin-top:18px;text-shadow:0 2px 8px rgba(0,0,0,0.7);">THE LUNGS</div>
    <div style="color:#a99a94;font-size:13px;letter-spacing:2px;margin-top:6px;font-style:italic;">gas exchange with every breath</div>
  </div>`;
}