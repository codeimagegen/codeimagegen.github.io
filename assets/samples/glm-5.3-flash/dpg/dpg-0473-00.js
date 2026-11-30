async function render(stage) {
  stage.innerHTML = `
  <svg width="512" height="512" viewBox="0 0 512 512" style="display:block">
    <defs>
      <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#7ec8f0"/>
        <stop offset="1" stop-color="#c9e8f7"/>
      </linearGradient>
      <linearGradient id="water" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#2e8bc0"/>
        <stop offset="1" stop-color="#1a6fa8"/>
      </linearGradient>
      <linearGradient id="wood" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#3a2a1c"/>
        <stop offset="0.5" stop-color="#241811"/>
        <stop offset="1" stop-color="#120b07"/>
      </linearGradient>
      <linearGradient id="wood2" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#463222"/>
        <stop offset="1" stop-color="#1c120a"/>
      </linearGradient>
      <filter id="soft"><feGaussianBlur stdDeviation="2"/></filter>
    </defs>

    <!-- sky -->
    <rect width="512" height="230" fill="url(#sky)"/>
    <circle cx="430" cy="60" r="26" fill="#fff8e0" opacity="0.9" filter="url(#soft)"/>

    <!-- distant trees -->
    <g>
      <ellipse cx="60" cy="205" rx="70" ry="45" fill="#2f6b3a"/>
      <ellipse cx="160" cy="215" rx="80" ry="50" fill="#3a7d44"/>
      <ellipse cx="270" cy="210" rx="75" ry="48" fill="#2c6337"/>
      <ellipse cx="380" cy="212" rx="85" ry="52" fill="#357040"/>
      <ellipse cx="480" cy="208" rx="60" ry="45" fill="#2f6b3a"/>
    </g>

    <!-- shoreline -->
    <rect y="228" width="512" height="14" fill="#5a4a32"/>
    <rect y="236" width="512" height="6" fill="#6b583c"/>

    <!-- lake -->
    <rect y="242" width="512" height="270" fill="url(#water)"/>

    <!-- reflections -->
    <g opacity="0.35">
      <ellipse cx="80" cy="300" rx="90" ry="40" fill="#2f6b3a" filter="url(#soft)"/>
      <ellipse cx="260" cy="310" rx="110" ry="45" fill="#2c6337" filter="url(#soft)"/>
      <ellipse cx="440" cy="300" rx="90" ry="40" fill="#2f6b3a" filter="url(#soft)"/>
      <rect y="242" width="512" height="30" fill="#cdeafb" opacity="0.4" filter="url(#soft)"/>
    </g>

    <!-- ripples -->
    <g stroke="#a8d8f0" stroke-width="1.5" fill="none" opacity="0.5">
      <path d="M40 380 q30 6 60 0 q30 -6 60 0"/>
      <path d="M280 420 q35 6 70 0 q35 -6 70 0"/>
      <path d="M120 460 q40 7 80 0 q40 -7 80 0"/>
      <path d="M330 350 q28 5 56 0"/>
    </g>

    <!-- boat 1 (left, tilted) -->
    <g transform="translate(70,300) rotate(-7)">
      <ellipse cx="0" cy="8" rx="105" ry="16" fill="#0a2540" opacity="0.35" filter="url(#soft)"/>
      <path d="M-100 0 Q-60 30 0 32 Q60 30 100 0 Q60 12 0 14 Q-60 12 -100 0Z" fill="url(#wood)"/>
      <path d="M-100 0 Q-60 14 0 16 Q60 14 100 0 Q60 8 0 10 Q-60 8 -100 0Z" fill="url(#wood2)"/>
      <path d="M-100 0 Q-60 6 0 8 Q60 6 100 0 Q60 -14 0 -16 Q-60 -14 -100 0Z" fill="#3a2a1c"/>
      <path d="M-100 0 Q-60 3 0 5 Q60 3 100 0" fill="none" stroke="#0e0805" stroke-width="3"/>
      <line x1="-70" y1="-6" x2="60" y2="10" stroke="#120b07" stroke-width="5" stroke-linecap="round"/>
      <path d="M30 6 L105 26" stroke="#5a4a32" stroke-width="5" stroke-linecap="round"/>
      <ellipse cx="110" cy="28" rx="10" ry="5" fill="#3a2a1c" transform="rotate(13 110 28)"/>
    </g>

    <!-- boat 2 (middle) -->
    <g transform="translate(255,330)">
      <ellipse cx="0" cy="8" rx="110" ry="17" fill="#0a2540" opacity="0.35" filter="url(#soft)"/>
      <path d="M-105 0 Q-65 32 0 34 Q65 32 105 0 Q65 13 0 15 Q-65 13 -105 0Z" fill="url(#wood)"/>
      <path d="M-105 0 Q-65 15 0 17 Q65 15 105 0 Q65 8 0 10 Q-65 8 -105 0Z" fill="url(#wood2)"/>
      <path d="M-105 0 Q-65 6 0 8 Q65 6 105 0 Q65 -15 0 -17 Q-65 -15 -105 0Z" fill="#42301f"/>
      <path d="M-105 0 Q-65 3 0 5 Q65 3 105 0" fill="none" stroke="#0e0805" stroke-width="3"/>
      <path d="M-105 0 Q-65 10 0 12 Q65 10 105 0" fill="none" stroke="#150d08" stroke-width="2"/>
      <!-- oars tucked inside -->
      <line x1="-80" y1="-2" x2="70" y2="-2" stroke="#1a110a" stroke-width="5" stroke-linecap="round"/>
      <line x1="-60" y1="4" x2="80" y2="4" stroke="#241811" stroke-width="5" stroke-linecap="round"/>
    </g>

    <!-- boat 3 (right, smaller/farther) -->
    <g transform="translate(420,290) scale(0.85) rotate(5)">
      <ellipse cx="0" cy="8" rx="95" ry="14" fill="#0a2540" opacity="0.35" filter="url(#soft)"/>
      <path d="M-90 0 Q-55 27 0 29 Q55 27 90 0 Q55 12 0 13 Q-55 12 -90 0Z" fill="url(#wood)"/>
      <path d="M-90 0 Q-55 13 0 14 Q55 13 90 0 Q55 7 0 8 Q-55 7 -90 0Z" fill="url(#wood2)"/>
      <path d="M-90 0 Q-55 6 0 7 Q55 6 90 0 Q55 -13 0 -14 Q-55 -13 -90 0Z" fill="#3a2a1c"/>
      <path d="M-90 0 Q-55 3 0 4 Q55 3 90 0" fill="none" stroke="#0e0805" stroke-width="3"/>
      <line x1="-60" y1="-4" x2="55" y2="-4" stroke="#1a110a" stroke-width="5" stroke-linecap="round"/>
    </g>

    <!-- foreground water sparkle -->
    <g fill="#d8f0ff" opacity="0.4">
      <ellipse cx="150" cy="480" rx="30" ry="2"/>
      <ellipse cx="360" cy="495" rx="40" ry="2.5"/>
      <ellipse cx="60" cy="340" rx="20" ry="1.5"/>
    </g>
  </svg>`;
}