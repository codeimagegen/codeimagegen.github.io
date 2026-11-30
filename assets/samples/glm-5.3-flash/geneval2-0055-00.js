<style>
  .scene { display:block; width:512px; height:512px; }
</style>
<script>
async function render(stage) {
  stage.innerHTML = `
<svg class="scene" viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#AEDCF0"/>
      <stop offset="0.65" stop-color="#D8EEF2"/>
      <stop offset="1" stop-color="#EDF6E3"/>
    </linearGradient>
    <linearGradient id="ground" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#A5CF74"/>
      <stop offset="1" stop-color="#7BA654"/>
    </linearGradient>
    <linearGradient id="giraffeBody" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#F0C276"/>
      <stop offset="1" stop-color="#D89C4C"/>
    </linearGradient>
    <linearGradient id="legNear" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#E7B264"/>
      <stop offset="1" stop-color="#CE9545"/>
    </linearGradient>
    <linearGradient id="stemGrad" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#79817C"/>
      <stop offset="0.35" stop-color="#CBD1CA"/>
      <stop offset="0.7" stop-color="#A7AFA8"/>
      <stop offset="1" stop-color="#767E78"/>
    </linearGradient>
    <radialGradient id="capGrad" cx="0.4" cy="0.25" r="1">
      <stop offset="0" stop-color="#E6EAE2"/>
      <stop offset="0.5" stop-color="#B4BCB3"/>
      <stop offset="1" stop-color="#848D85"/>
    </radialGradient>
    <filter id="grain" x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="3" seed="7" result="noise"/>
      <feColorMatrix in="noise" type="matrix"
        values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0.55 0.55 0.55 0 0" result="na"/>
      <feComposite in="na" in2="SourceGraphic" operator="in" result="speck"/>
      <feBlend in="SourceGraphic" in2="speck" mode="multiply"/>
    </filter>
    <filter id="soft" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="6"/>
    </filter>
    <clipPath id="giraffeClip">
      <ellipse cx="170" cy="300" rx="55" ry="42"/>
      <path d="M196,286 C210,230 228,180 236,150 L262,158 C252,196 238,240 250,292 Z"/>
      <ellipse cx="256" cy="140" rx="24" ry="18"/>
    </clipPath>
  </defs>

  <!-- sky -->
  <rect x="0" y="0" width="512" height="512" fill="url(#sky)"/>

  <!-- sun -->
  <circle cx="72" cy="76" r="44" fill="#FFF0BC" opacity="0.45"/>
  <circle cx="72" cy="76" r="27" fill="#FFDD80"/>

  <!-- clouds -->
  <g fill="#FFFFFF" opacity="0.85">
    <ellipse cx="360" cy="80" rx="46" ry="15"/>
    <ellipse cx="395" cy="70" rx="32" ry="13"/>
    <ellipse cx="330" cy="72" rx="26" ry="11"/>
  </g>
  <g fill="#FFFFFF" opacity="0.7">
    <ellipse cx="160" cy="140" rx="34" ry="11"/>
    <ellipse cx="185" cy="132" rx="22" ry="9"/>
  </g>

  <!-- hills -->
  <path d="M0,382 Q110,336 240,372 Q380,404 512,362 L512,512 L0,512 Z" fill="#8FBE6C" opacity="0.75"/>
  <path d="M0,396 Q160,362 320,392 Q430,410 512,388 L512,512 L0,512 Z" fill="#9CCB6E"/>

  <!-- ground -->
  <rect x="0" y="392" width="512" height="120" fill="url(#ground)"/>
  <path d="M0,392 Q256,384 512,392 L512,400 Q256,392 0,400 Z" fill="#6E9B4C" opacity="0.5"/>

  <!-- shadows -->
  <ellipse cx="182" cy="446" rx="76" ry="11" fill="#3E5B2A" opacity="0.28" filter="url(#soft)"/>
  <ellipse cx="400" cy="447" rx="92" ry="13" fill="#3E5B2A" opacity="0.28" filter="url(#soft)"/>

  <!-- ================= GIRAFFE ================= -->
  <g>
    <!-- far legs -->
    <rect x="132" y="320" width="12" height="112" rx="5" fill="#D39A48"/>
    <rect x="198" y="320" width="12" height="112" rx="5" fill="#D39A48"/>
    <rect x="130" y="424" width="16" height="16" rx="4" fill="#5E4630"/>
    <rect x="196" y="424" width="16" height="16" rx="4" fill="#5E4630"/>

    <!-- tail -->
    <path d="M222,290 C240,300 244,330 238,362" stroke="#D89C4C" stroke-width="5" fill="none" stroke-linecap="round"/>
    <ellipse cx="238" cy="370" rx="5" ry="11" fill="#7A4A1F"/>

    <!-- near legs -->
    <rect x="152" y="322" width="14" height="116" rx="5" fill="url(#legNear)"/>
    <rect x="216" y="320" width="14" height="118" rx="5" fill="url(#legNear)"/>
    <rect x="149" y="426" width="19" height="15" rx="4" fill="#6B4E33"/>
    <rect x="213" y="426" width="19" height="15" rx="4" fill="#6B4E33"/>

    <!-- body -->
    <ellipse cx="170" cy="300" rx="55" ry="42" fill="url(#giraffeBody)"/>
    <!-- neck -->
    <path d="M196,286 C210,230 228,180 236,150 L262,158 C252,196 238,240 250,292 Z" fill="url(#giraffeBody)"/>
    <!-- head -->
    <g transform="rotate(12 256 140)">
      <ellipse cx="256" cy="140" rx="25" ry="18" fill="url(#giraffeBody)"/>
      <ellipse cx="276" cy="146" rx="14" ry="11" fill="#F0CE96"/>
    </g>
    <!-- ossicones -->
    <path d="M246,124 L241,101" stroke="#8A5A2A" stroke-width="4.5" stroke-linecap="round"/>
    <path d="M259,122 L262,99" stroke="#8A5A2A" stroke-width="4.5" stroke-linecap="round"/>
    <circle cx="240.5" cy="99" r="5" fill="#6B3E18"/>
    <circle cx="262.5" cy="97" r="5" fill="#6B3E18"/>
    <!-- ear -->
    <ellipse cx="236" cy="127" rx="12" ry="6" transform="rotate(-38 236 127)" fill="#E9B661"/>
    <ellipse cx="235" cy="128" rx="7" ry="3" transform="rotate(-38 235 128)" fill="#C98F4B"/>
    <!-- eye -->
    <circle cx="262" cy="136" r="4" fill="#3A2A1A"/>
    <circle cx="263.5" cy="134.5" r="1.3" fill="#FFF"/>
    <!-- nostril & mouth -->
    <ellipse cx="280" cy="143" rx="2.4" ry="3.4" fill="#8A5A2A"/>
    <path d="M270,154 q7,5 14,2" stroke="#8A5A2A" stroke-width="2" fill="none" stroke-linecap="round"/>

    <!-- patches (clipped) -->
    <g clip-path="url(#giraffeClip)" fill="#A9602E" opacity="0.92">
      <polygon points="125,278 145,272 152,292 130,298"/>
      <polygon points="150,280 175,272 185,292 165,302"/>
      <polygon points="190,268 215,266 222,286 200,296 185,288"/>
      <polygon points="135,300 158,296 165,318 142,324"/>
      <polygon points="175,312 198,306 205,328 182,336 168,330"/>
      <polygon points="205,318 222,310 226,332 208,340"/>
      <polygon points="215,240 232,232 238,252 222,258"/>
      <polygon points="228,195 244,190 248,210 234,214"/>
      <polygon points="238,165 252,162 254,178 242,180"/>
    </g>

    <!-- soft shading -->
    <path d="M120,318 Q170,348 224,312 Q180,338 120,318 Z" fill="#B57B33" opacity="0.4"/>
    <path d="M252,166 C246,210 240,250 250,288 L242,288 C236,248 242,208 248,168 Z" fill="#B57B33" opacity="0.35"/>
  </g>

  <!-- ================= STONE MUSHROOM ================= -->
  <g>
    <!-- stem -->
    <path d="M374,442 C371,382 366,332 379,292 L432,292 C443,332 438,382 436,442 Z"
          fill="url(#stemGrad)" filter="url(#grain)"/>
    <path d="M394,302 q7,30 -2,62 q-5,32 3,70" stroke="#6A716C" stroke-width="2" fill="none" opacity="0.5"/>
    <path d="M416,320 q9,26 4,58" stroke="#6A716C" stroke-width="1.6" fill="none" opacity="0.45"/>
    <!-- stem base shade -->
    <ellipse cx="405" cy="440" rx="34" ry="8" fill="#5F6763" opacity="0.35"/>

    <!-- cap -->
    <path d="M288,288 Q296,214 396,203 Q498,214 506,288 Q504,296 492,297 L302,297 Q290,296 288,288 Z"
          fill="url(#capGrad)" filter="url(#grain)"/>
    <!-- underside band -->
    <path d="M296,293 Q400,272 500,293 Q400,280 296,293 Z" fill="#6F7570" opacity="0.55"/>
    <!-- cap outline -->
    <path d="M288,288 Q296,214 396,203 Q498,214 506,288"
          stroke="#68706A" stroke-width="2.5" fill="none" opacity="0.55"/>
    <!-- highlight -->
    <ellipse cx="348" cy="232" rx="56" ry="22" transform="rotate(-14 348 232)" fill="#FFFFFF" opacity="0.18"/>
    <!-- carved-in spots -->
    <g fill="#D7DCD4" stroke="#7A827B" stroke-width="1.6" opacity="0.95">
      <circle cx="330" cy="250" r="14"/>
      <circle cx="396" cy="224" r="18"/>
      <circle cx="452" cy="250" r="12"/>
      <circle cx="364" cy="274" r="9"/>
      <circle cx="432" cy="272" r="10"/>
      <circle cx="306" cy="272" r="7"/>
      <circle cx="482" cy="274" r="7"/>
    </g>
    <g fill="#FFFFFF" opacity="0.35">
      <circle cx="326" cy="245" r="3"/>
      <circle cx="390" cy="217" r="4"/>
      <circle cx="448" cy="245" r="2.6"/>
    </g>
    <!-- cracks on cap -->
    <path d="M360,212 q10,16 4,32" stroke="#6A716C" stroke-width="1.6" fill="none" opacity="0.4"/>
    <path d="M446,220 q-8,14 -2,28" stroke="#6A716C" stroke-width="1.4" fill="none" opacity="0.4"/>
    <!-- lichen -->
    <g fill="#C9D6A8" opacity="0.7">
      <circle cx="316" cy="230" r="5"/><circle cx="470" cy="232" r="4"/>
      <circle cx="416" cy="252" r="4"/><circle cx="342" cy="286" r="3.5"/>
    </g>
    <!-- moss on cap rim -->
    <g fill="#7CA24F" opacity="0.9">
      <circle cx="300" cy="292" r="7"/><circle cx="314" cy="295" r="5"/>
      <circle cx="472" cy="293" r="7"/><circle cx="488" cy="290" r="5"/>
      <circle cx="458" cy="296" r="4.5"/><circle cx="330" cy="296" r="4"/>
    </g>
    <!-- moss at stem base -->
    <g fill="#7CA24F">
      <ellipse cx="376" cy="438" rx="12" ry="6"/>
      <ellipse cx="434" cy="440" rx="11" ry="5.5"/>
      <ellipse cx="404" cy="443" rx="8" ry="4" opacity="0.8"/>
    </g>
  </g>

  <!-- ================= FOREGROUND DETAILS ================= -->
  <g stroke="#4F7A33" stroke-width="2.5" fill="none" stroke-linecap="round">
    <path d="M60,452 q2,-16 4,0 M66,452 q4,-13 6,0 M72,452 q2,-15 4,0"/>
    <path d="M110,458 q2,-14 4,0 M116,458 q4,-12 6,0"/>
    <path d="M268,450 q2,-15 4,0 M274,450 q4,-12 6,0 M280,450 q2,-14 4,0"/>
    <path d="M330,460 q2,-16 4,0 M336,460 q4,-13 6,0"/>
    <path d="M478,456 q2,-15 4,0 M484,456 q4,-12 6,0"/>
    <path d="M36,470 q2,-17 4,0 M42,470 q4,-14 6,0 M48,470 q2,-16 4,0"/>
    <path d="M240,474 q2,-15 4,0 M246,474 q4,-13 6,0"/>
    <path d="M492,472 q2,-16 4,0 M498,472 q4,-13 6,0"/>
  </g>
  <g fill="#5E8C3C">
    <ellipse cx="90" cy="452" rx="3" ry="2"/>
    <ellipse cx="292" cy="458" rx="3" ry="2"/>
    <ellipse cx="452" cy="462" rx="3" ry="2"/>
  </g>
  <!-- small stones -->
  <g>
    <ellipse cx="70" cy="470" rx="14" ry="8" fill="#A9B0A8"/>
    <ellipse cx="66" cy="467" rx="9" ry="5" fill="#C4CBC3"/>
    <ellipse cx="256" cy="466" rx="10" ry="6" fill="#9BA39B"/>
    <ellipse cx="253" cy="463" rx="6" ry="3.5" fill="#BCC3BB"/>
  </g>
  <!-- tiny flowers -->
  <g>
    <circle cx="120" cy="452" r="3.5" fill="#F3E9A8"/><circle cx="120" cy="452" r="1.4" fill="#D9A83C"/>
    <circle cx="200" cy="466" r="3" fill="#E9A8B8"/><circle cx="200" cy="466" r="1.2" fill="#C46A82"/>
    <circle cx="466" cy="470" r="3.5" fill="#F3E9A8"/><circle cx="466" cy="470" r="1.4" fill="#D9A83C"/>
  </g>
</svg>`;
}
</script>