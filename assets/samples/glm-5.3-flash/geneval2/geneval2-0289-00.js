async function render(stage) {
  stage.innerHTML = `
  <svg viewBox="0 0 512 512" width="512" height="512" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#2b1a4e"/><stop offset="1" stop-color="#6a3fa0"/>
      </linearGradient>
      <radialGradient id="fur" cx="0.5" cy="0.4" r="0.8">
        <stop offset="0" stop-color="#b57ae6"/><stop offset="1" stop-color="#7c3fb0"/>
      </radialGradient>
      <radialGradient id="mane" cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stop-color="#9a4fd8"/><stop offset="1" stop-color="#5e2a91"/>
      </radialGradient>
      <linearGradient id="wood" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#d9a441"/><stop offset="1" stop-color="#a06a1e"/>
      </linearGradient>
    </defs>
    <rect width="512" height="512" fill="url(#sky)"/>
    <circle cx="80" cy="70" r="3" fill="#fff" opacity=".8"/><circle cx="150" cy="40" r="2" fill="#fff" opacity=".7"/>
    <circle cx="420" cy="60" r="3" fill="#fff" opacity=".8"/><circle cx="470" cy="110" r="2" fill="#fff" opacity=".6"/>
    <circle cx="260" cy="30" r="2.5" fill="#fff" opacity=".7"/>
    <ellipse cx="256" cy="500" rx="240" ry="40" fill="#3a1f5e"/>

    <!-- Lion 1 (left) -->
    <g transform="translate(120,250)">
      <g stroke="#5e2a91" stroke-width="10" stroke-linecap="round" fill="none">
        <g transform="rotate(0)"><line x1="0" y1="-62" x2="0" y2="-95"/></g>
        <g transform="rotate(45)"><line x1="0" y1="-62" x2="0" y2="-95"/></g>
        <g transform="rotate(90)"><line x1="0" y1="-62" x2="0" y2="-95"/></g>
        <g transform="rotate(135)"><line x1="0" y1="-62" x2="0" y2="-95"/></g>
        <g transform="rotate(180)"><line x1="0" y1="-62" x2="0" y2="-95"/></g>
        <g transform="rotate(225)"><line x1="0" y1="-62" x2="0" y2="-95"/></g>
        <g transform="rotate(270)"><line x1="0" y1="-62" x2="0" y2="-95"/></g>
        <g transform="rotate(315)"><line x1="0" y1="-62" x2="0" y2="-95"/></g>
      </g>
      <circle r="62" fill="url(#mane)"/>
      <circle r="40" fill="url(#fur)"/>
      <circle cx="-14" cy="-6" r="5" fill="#2a1240"/><circle cx="14" cy="-6" r="5" fill="#2a1240"/>
      <circle cx="-12.5" cy="-7.5" r="1.5" fill="#fff"/><circle cx="15.5" cy="-7.5" r="1.5" fill="#fff"/>
      <ellipse cx="0" cy="10" rx="7" ry="5" fill="#4a1f70"/>
      <path d="M0 14 q-6 8 -12 3 M0 14 q6 8 12 3" stroke="#4a1f70" stroke-width="2" fill="none"/>
      <path d="M-38 4 l-14 -6 M38 4 l14 -6" stroke="#5e2a91" stroke-width="3"/>
      <!-- body -->
      <ellipse cx="10" cy="95" rx="48" ry="55" fill="url(#fur)"/>
      <ellipse cx="10" cy="80" rx="30" ry="28" fill="#c895ee"/>
      <path d="M-30 145 q-15 25 -8 40 M50 145 q15 25 8 40" stroke="#7c3fb0" stroke-width="14" stroke-linecap="round" fill="none"/>
      <ellipse cx="-45" cy="195" rx="12" ry="7" fill="#5e2a91"/>
      <ellipse cx="62" cy="195" rx="12" ry="7" fill="#5e2a91"/>
      <path d="M55 100 q30 -5 25 25 q-4 22 -28 12" fill="none" stroke="#7c3fb0" stroke-width="14" stroke-linecap="round"/>
    </g>

    <!-- Lion 2 (right, darker purple) -->
    <g transform="translate(390,300) scale(-0.85,0.85)">
      <g stroke="#4a1f70" stroke-width="10" stroke-linecap="round" fill="none">
        <g transform="rotate(20)"><line x1="0" y1="-62" x2="0" y2="-95"/></g>
        <g transform="rotate(65)"><line x1="0" y1="-62" x2="0" y2="-95"/></g>
        <g transform="rotate(110)"><line x1="0" y1="-62" x2="0" y2="-95"/></g>
        <g transform="rotate(155)"><line x1="0" y1="-62" x2="0" y2="-95"/></g>
        <g transform="rotate(200)"><line x1="0" y1="-62" x2="0" y2="-95"/></g>
        <g transform="rotate(245)"><line x1="0" y1="-62" x2="0" y2="-95"/></g>
        <g transform="rotate(290)"><line x1="0" y1="-62" x2="0" y2="-95"/></g>
        <g transform="rotate(335)"><line x1="0" y1="-62" x2="0" y2="-95"/></g>
      </g>
      <circle r="62" fill="#4a1f70"/>
      <circle r="40" fill="#8a4cc0"/>
      <circle cx="-14" cy="-6" r="5" fill="#24103a"/><circle cx="14" cy="-6" r="5" fill="#24103a"/>
      <circle cx="-12.5" cy="-7.5" r="1.5" fill="#fff"/><circle cx="15.5" cy="-7.5" r="1.5" fill="#fff"/>
      <ellipse cx="0" cy="10" rx="7" ry="5" fill="#3a1a5c"/>
      <path d="M0 14 q-6 8 -12 3 M0 14 q6 8 12 3" stroke="#3a1a5c" stroke-width="2" fill="none"/>
      <path d="M-38 4 l-14 -6 M38 4 l14 -6" stroke="#4a1f70" stroke-width="3"/>
      <ellipse cx="10" cy="95" rx="48" ry="55" fill="#8a4cc0"/>
      <ellipse cx="10" cy="80" rx="30" ry="28" fill="#a874d6"/>
      <path d="M-30 145 q-15 25 -8 40 M50 145 q15 25 8 40" stroke="#6a33a0" stroke-width="14" stroke-linecap="round" fill="none"/>
      <ellipse cx="-45" cy="195" rx="12" ry="7" fill="#4a1f70"/>
      <ellipse cx="62" cy="195" rx="12" ry="7" fill="#4a1f70"/>
    </g>

    <!-- Guitar 1 (center, leaning) -->
    <g transform="translate(255,330) rotate(-18)">
      <rect x="-7" y="-160" width="14" height="150" rx="4" fill="#5a3210"/>
      <rect x="-8" y="-165" width="16" height="18" rx="3" fill="#3a1f0a"/>
      <circle cx="0" cy="-60" r="8" fill="#2b1a0a"/>
      <path d="M0 -20 C -18 -35 -60 -25 -60 15 C -60 55 -25 70 0 70 C 25 70 60 55 60 15 C 60 -25 18 -35 0 -20 Z" fill="url(#wood)" stroke="#6b4310" stroke-width="3"/>
      <circle cx="0" cy="22" r="20" fill="#3a2408"/>
      <circle cx="0" cy="22" r="16" fill="none" stroke="#e8c46a" stroke-width="2"/>
      <rect x="-38" y="62" width="76" height="12" rx="3" fill="#2b1a0a"/>
      <g stroke="#f0e0c0" stroke-width="1.4">
        <line x1="0" y1="-160" x2="0" y2="62"/>
        <line x1="-4" y1="-160" x2="-4" y2="62" opacity=".7"/>
        <line x1="4" y1="-160" x2="4" y2="62" opacity=".7"/>
        <line x1="-8" y1="-160" x2="-8" y2="62" opacity=".5"/>
        <line x1="8" y1="-160" x2="8" y2="62" opacity=".5"/>
      </g>
      <circle cx="0" cy="-118" r="2" fill="#ddd"/><circle cx="-8" cy="-135" r="2" fill="#ddd"/>
      <circle cx="8" cy="-135" r="2" fill="#ddd"/><circle cx="-6" cy="-150" r="2" fill="#ddd"/>
      <circle cx="6" cy="-150" r="2" fill="#ddd"/>
      <path d="M-20 30 q20 14 40 0" stroke="#8a5a18" stroke-width="2" fill="none" opacity=".6"/>
    </g>

    <!-- Guitar 2 (right, small, held by lion 2) -->
    <g transform="translate(395,395) rotate(12) scale(0.62)">
      <rect x="-7" y="-160" width="14" height="150" rx="4" fill="#4a2a0c"/>
      <rect x="-8" y="-165" width="16" height="18" rx="3" fill="#2b1a0a"/>
      <path d="M0 -20 C -18 -35 -60 -25 -60 15 C -60 55 -25 70 0 70 C 25 70 60 55 60 15 C 60 -25 18 -35 0 -20 Z" fill="#a03a5a" stroke="#6b1e38" stroke-width="3"/>
      <circle cx="0" cy="22" r="20" fill="#2b1018"/>
      <circle cx="0" cy="22" r="16" fill="none" stroke="#e8c46a" stroke-width="2"/>
      <rect x="-38" y="62" width="76" height="12" rx="3" fill="#2b1a0a"/>
      <g stroke="#f0e0c0" stroke-width="1.4">
        <line x1="0" y1="-160" x2="0" y2="62"/>
        <line x1="-4" y1="-160" x2="-4" y2="62" opacity=".7"/>
        <line x1="4" y1="-160" x2="4" y2="62" opacity=".7"/>
        <line x1="-8" y1="-160" x2="-8" y2="62" opacity=".5"/>
        <line x1="8" y1="-160" x2="8" y2="62" opacity=".5"/>
      </g>
      <circle cx="0" cy="-118" r="2" fill="#ddd"/><circle cx="-8" cy="-135" r="2" fill="#ddd"/>
      <circle cx="8" cy="-135" r="2" fill="#ddd"/><circle cx="-6" cy="-150" r="2" fill="#ddd"/>
      <circle cx="6" cy="-150" r="2" fill="#ddd"/>
    </g>
  </svg>`;
}