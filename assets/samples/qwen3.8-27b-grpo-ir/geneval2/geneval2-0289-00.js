async function render(stage) {
  stage.innerHTML = `
  <svg viewBox="0 0 512 512" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Two purple lions surrounded by two acoustic guitars">
    <defs>
      <radialGradient id="bg" cx="48%" cy="32%" r="80%">
        <stop offset="0" stop-color="#554070"/>
        <stop offset=".5" stop-color="#211b37"/>
        <stop offset="1" stop-color="#090914"/>
      </radialGradient>
      <radialGradient id="glow" cx="50%" cy="40%" r="65%">
        <stop offset="0" stop-color="#d090ff" stop-opacity=".28"/>
        <stop offset="1" stop-color="#7635bb" stop-opacity="0"/>
      </radialGradient>
      <linearGradient id="mane" x1="0" y1="0" x2="1" y2="1">
        <stop stop-color="#2b084a"/>
        <stop offset=".35" stop-color="#7a37a5"/>
        <stop offset=".68" stop-color="#3e1268"/>
        <stop offset="1" stop-color="#170521"/>
      </linearGradient>
      <radialGradient id="face" cx="45%" cy="35%" r="70%">
        <stop stop-color="#c987df"/>
        <stop offset=".42" stop-color="#8f43ae"/>
        <stop offset="1" stop-color="#4a176b"/>
      </radialGradient>
      <linearGradient id="fur" x1="0" y1="0" x2="0" y2="1">
        <stop stop-color="#9e56b7"/>
        <stop offset="1" stop-color="#461665"/>
      </linearGradient>
      <linearGradient id="wood" x1="0" y1="0" x2="1" y2="1">
        <stop stop-color="#f4b66a"/>
        <stop offset=".35" stop-color="#c87937"/>
        <stop offset=".7" stop-color="#87401f"/>
        <stop offset="1" stop-color="#4d1d18"/>
      </linearGradient>
      <linearGradient id="neck" x1="0" y1="0" x2="1" y2="0">
        <stop stop-color="#4a2418"/>
        <stop offset=".5" stop-color="#8d512c"/>
        <stop offset="1" stop-color="#351712"/>
      </linearGradient>
      <radialGradient id="eye">
        <stop stop-color="#fff"/>
        <stop offset=".18" stop-color="#c7ff88"/>
        <stop offset=".55" stop-color="#5ed65b"/>
        <stop offset=".72" stop-color="#176d35"/>
        <stop offset=".76" stop-color="#050505"/>
      </radialGradient>
      <filter id="shadow" x="-50%" y="-50%" width="200%" height="200%">
        <feGaussianBlur stdDeviation="8"/>
      </filter>
      <filter id="soft" x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur stdDeviation="1.1"/>
      </filter>
      <filter id="furNoise" x="-20%" y="-20%" width="140%" height="140%">
        <feTurbulence type="fractalNoise" baseFrequency=".035 .2" numOctaves="2" seed="7" result="n"/>
        <feComposite in="n" in2="SourceGraphic" operator="in" result="texture"/>
        <feBlend in="SourceGraphic" in2="texture" mode="soft-light"/>
      </filter>
      <filter id="vignette">
        <feGaussianBlur stdDeviation="18"/>
      </filter>

      <g id="lion">
        <!-- shadow -->
        <ellipse cx="0" cy="222" rx="98" ry="25" fill="#000" opacity=".42" filter="url(#soft)"/>

        <!-- outer mane -->
        <path d="M-74 139
          C-105 124-98 91-73 75
          C-92 48-69 25-43 34
          C-38 2-9-10 16 4
          C31-21 67-6 70 22
          C103 15 119 48 96 69
          C122 90 105 124 77 126
          C87 155 65 180 40 171
          C30 203-11 202-23 173
          C-55 185-84 167-74 139Z"
          fill="url(#mane)" filter="url(#furNoise)" stroke="#a85ad0" stroke-opacity=".35" stroke-width="2"/>

        <!-- mane locks -->
        <g fill="none" stroke="#c176da" stroke-opacity=".32" stroke-linecap="round">
          <path d="M-64 115 Q-39 96-51 59" stroke-width="7"/>
          <path d="M-50 154 Q-22 130-31 90" stroke-width="8"/>
          <path d="M-23 173 Q-8 138-17 100" stroke-width="7"/>
          <path d="M24 174 Q11 139 25 96" stroke-width="8"/>
          <path d="M54 156 Q35 126 47 86" stroke-width="7"/>
          <path d="M74 119 Q49 101 59 59" stroke-width="6"/>
          <path d="M-71 76 Q-37 82-28 47" stroke-width="6"/>
          <path d="M72 49 Q37 70 27 42" stroke-width="7"/>
        </g>

        <!-- ears -->
        <path d="M-54 45 C-80 11-50 0-31 39Z" fill="#652687" stroke="#be75cd" stroke-width="2"/>
        <path d="M54 45 C79 11 50 0 31 39Z" fill="#652687" stroke="#be75cd" stroke-width="2"/>
        <path d="M-55 35 Q-49 16-37 37" fill="#d28ac6"/>
        <path d="M55 35 Q49 16 37 37" fill="#d28ac6"/>

        <!-- face -->
        <path d="M-57 52
          C-49 17 35 13 58 53
          C76 89 62 143 33 161
          C12 177-16 176-38 159
          C-66 138-75 87-57 52Z"
          fill="url(#face)" filter="url(#furNoise)" stroke="#d394e4" stroke-opacity=".35" stroke-width="1.5"/>

        <!-- brows -->
        <path d="M-48 70 Q-25 47-2 67" fill="none" stroke="#311040" stroke-width="8" stroke-linecap="round"/>
        <path d="M7 67 Q30 47 49 70" fill="none" stroke="#311040" stroke-width="8" stroke-linecap="round"/>

        <!-- eyes -->
        <path d="M-43 76 Q-25 61-5 77 Q-25 91-43 76Z" fill="#08080c"/>
        <ellipse cx="-24" cy="76" rx="11" ry="12" fill="url(#eye)"/>
        <circle cx="-24" cy="77" r="4.5" fill="#050505"/>
        <circle cx="-27" cy="72" r="2.4" fill="#fff" opacity=".85"/>
        <path d="M6 77 Q26 61 44 76 Q26 91 6 77Z" fill="#08080c"/>
        <ellipse cx="26" cy="76" rx="11" ry="12" fill="url(#eye)"/>
        <circle cx="26" cy="77" r="4.5" fill="#050505"/>
        <circle cx="23" cy="72" r="2.4" fill="#fff" opacity=".85"/>

        <!-- muzzle -->
        <ellipse cx="-21" cy="121" rx="31" ry="28" fill="#c185c5"/>
        <ellipse cx="21" cy="121" rx="31" ry="28" fill="#c185c5"/>
        <path d="M-18 102 Q0 90 18 102 Q15 119 0 122 Q-16 118-18 102Z" fill="#24102f"/>
        <path d="M-10 104 Q0 99 10 104 Q0 111-10 104Z" fill="#68406d"/>
        <path d="M0 119 L0 139" stroke="#301235" stroke-width="3"/>
        <path d="M0 139 Q-17 151-28 137 M0 139 Q17 151 28 137"
          fill="none" stroke="#301235" stroke-width="3" stroke-linecap="round"/>
        <path d="M-20 150 Q0 162 21 150" fill="none" stroke="#efafef" stroke-opacity=".5" stroke-width="2"/>

        <!-- whiskers -->
        <g stroke="#f4d8f5" stroke-width="1.4" opacity=".72">
          <path d="M-24 123 Q-66 111-94 114"/>
          <path d="M-23 130 Q-64 128-96 140"/>
          <path d="M24 123 Q66 111 94 114"/>
          <path d="M23 130 Q64 128 96 140"/>
        </g>

        <!-- shoulders and paws -->
        <path d="M-58 164 Q-88 180-91 217 L-52 222 Q-35 193-21 176Z" fill="url(#fur)"/>
        <path d="M58 164 Q88 180 91 217 L52 222 Q35 193 21 176Z" fill="url(#fur)"/>
        <path d="M-59 205 Q-44 197-28 207 L-26 229 L-75 229Z" fill="#793398"/>
        <path d="M59 205 Q44 197 28 207 L26 229 L75 229Z" fill="#793398"/>
        <g stroke="#dfafe8" stroke-width="2" opacity=".45">
          <path d="M-57 222 L-58 211 M-47 222 L-47 209 M47 222 L47 209 M57 222 L58 211"/>
        </g>
      </g>

      <g id="guitar">
        <ellipse cx="0" cy="260" rx="57" ry="14" fill="#000" opacity=".45" filter="url(#soft)"/>
        <!-- neck -->
        <path d="M-9-213 L9-213 L14 91 L-14 91Z" fill="url(#neck)" stroke="#26100b" stroke-width="2"/>
        <path d="M-5-209 L5-209 L6 90 L-6 90Z" fill="#21100d"/>
        <!-- frets -->
        <g stroke="#d4aa66" stroke-width="1.4" opacity=".8">
          <path d="M-8-177H8 M-8-157H8 M-8-137H8 M-8-117H8 M-8-97H8 M-8-77H8 M-8-57H8 M-8-37H8 M-8-17H8 M-8 4H8"/>
        </g>
        <!-- pegbox and pegs -->
        <path d="M-14-213 Q0-234 14-213 L9-194H-9Z" fill="#58271b"/>
        <g stroke="#d6b064" stroke-width="4">
          <path d="M-11-213H-23 M11-213H23 M-10-204H-22 M10-204H22"/>
        </g>
        <g fill="#d8b871">
          <circle cx="-24" cy="-213" r="4"/><circle cx="24" cy="-213" r="4"/>
          <circle cx="-23" cy="-204" r="4"/><circle cx="23" cy="-204" r="4"/>
        </g>
        <!-- body -->
        <path d="M-14 82
          C-52 70-64 104-45 131
          C-68 160-56 216-17 216
          C-6 216-3 205 0 200
          C3 205 6 216 17 216
          C56 216 68 160 45 131
          C64 104 52 70 14 82
          C7 91-7 91-14 82Z"
          fill="url(#wood)" stroke="#2f1412" stroke-width="4"/>
        <!-- binding -->
        <path d="M-10 87 C-40 79-49 105-35 129 C-57 163-43 205-15 207
          C-5 207-3 194 0 186 C3 194 5 207 15 207 C43 205 57 163 35 129
          C49 105 40 79 10 87"
          fill="none" stroke="#f1ca82" stroke-width="2" opacity=".7"/>
        <!-- sound hole and rosette -->
        <circle cx="0" cy="143" r="22" fill="#f2bd70" stroke="#4d2016" stroke-width="3"/>
        <circle cx="0" cy="143" r="17" fill="#160b0c"/>
        <circle cx="0" cy="143" r="13" fill="#020203"/>
        <path d="M-26 138 Q0 117 26 138" fill="none" stroke="#fff0bd" stroke-width="2"/>
        <path d="M-28 150 Q0 171 28 150" fill="none" stroke="#6f2c20" stroke-width="2"/>
        <!-- bridge -->
        <path d="M-21 181 Q0 177 21 181 L20 188 Q0 184-20 188Z" fill="#2e1410"/>
        <path d="M-18 183H18" stroke="#f4dfb7" stroke-width="2"/>
        <!-- strings -->
        <g stroke="#f5e2b4" stroke-width=".65" opacity=".92">
          <path d="M-4-210L-3 184 M-2-210L-1 184 M0-210L1 184 M2-210L3 184 M4-210L5 184 M5-209L7 184"/>
        </g>
        <g stroke="#51231c" stroke-width="2" opacity=".45">
          <path d="M-27 103 Q0 118 28 103 M-37 169 Q0 187 38 169"/>
        </g>
      </g>
    </defs>

    <rect width="512" height="512" fill="url(#bg)"/>
    <ellipse cx="256" cy="205" rx="250" ry="245" fill="url(#glow)"/>
    <g opacity=".22" fill="#dcaaff">
      <circle cx="29" cy="66" r="1"/><circle cx="468" cy="49" r="1.3"/>
      <circle cx="94" cy="25" r=".8"/><circle cx="420" cy="132" r="1"/>
      <circle cx="51" cy="205" r=".7"/><circle cx="355" cy="22" r=".8"/>
      <circle cx="288" cy="43" r="1"/><circle cx="31" cy="371" r="1"/>
    </g>

    <!-- rear guitar -->
    <g transform="translate(137 160) rotate(-18)">
      <use href="#guitar"/>
    </g>

    <!-- lions -->
    <g transform="translate(176 170) scale(.86)">
      <use href="#lion"/>
    </g>
    <g transform="translate(336 170) scale(-.86 .86)">
      <use href="#lion"/>
    </g>

    <!-- foreground guitar -->
    <g transform="translate(367 164) rotate(18)">
      <use href="#guitar"/>
    </g>

    <!-- atmospheric highlights -->
    <path d="M50 434 Q255 461 462 433" fill="none" stroke="#a555d8" stroke-opacity=".12" stroke-width="18" filter="url(#shadow)"/>
    <rect width="512" height="512" fill="none" stroke="#12091d" stroke-width="32" opacity=".5"/>
  </svg>`;
}