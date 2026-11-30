async function render(stage) {
  stage.innerHTML = `
  <svg viewBox="0 0 512 512" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Two purple lions surrounded by two acoustic guitars">
    <defs>
      <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#271331"/>
        <stop offset=".5" stop-color="#55205f"/>
        <stop offset="1" stop-color="#170d21"/>
      </linearGradient>
      <radialGradient id="halo" cx=".5" cy=".42" r=".58">
        <stop offset="0" stop-color="#b968b8" stop-opacity=".32"/>
        <stop offset=".6" stop-color="#61326d" stop-opacity=".08"/>
        <stop offset="1" stop-color="#000" stop-opacity="0"/>
      </radialGradient>
      <linearGradient id="fur" x1="0" y1="0" x2="1" y2="1">
        <stop stop-color="#bb72c3"/>
        <stop offset=".45" stop-color="#86448f"/>
        <stop offset="1" stop-color="#4b235e"/>
      </linearGradient>
      <linearGradient id="furLight" x1=".2" y1="0" x2=".8" y2="1">
        <stop stop-color="#d79ad2"/>
        <stop offset=".55" stop-color="#9e569f"/>
        <stop offset="1" stop-color="#642d70"/>
      </linearGradient>
      <linearGradient id="mane" x1=".25" y1="0" x2=".75" y2="1">
        <stop stop-color="#8e3b99"/>
        <stop offset=".48" stop-color="#572165"/>
        <stop offset="1" stop-color="#2a123c"/>
      </linearGradient>
      <linearGradient id="guitarPurple" x1="0" y1="0" x2="1" y2="1">
        <stop stop-color="#d39be2"/>
        <stop offset=".3" stop-color="#9248a2"/>
        <stop offset=".72" stop-color="#592468"/>
        <stop offset="1" stop-color="#28142f"/>
      </linearGradient>
      <linearGradient id="guitarGold" x1="0" y1="0" x2="1" y2="1">
        <stop stop-color="#ffe4a5"/>
        <stop offset=".35" stop-color="#d9944f"/>
        <stop offset=".75" stop-color="#864325"/>
        <stop offset="1" stop-color="#35182a"/>
      </linearGradient>
      <linearGradient id="neckWood" x1="0" y1="0" x2="1" y2="0">
        <stop stop-color="#6b3340"/>
        <stop offset=".45" stop-color="#c27a52"/>
        <stop offset=".75" stop-color="#54253a"/>
        <stop offset="1" stop-color="#241225"/>
      </linearGradient>
      <radialGradient id="eye">
        <stop offset="0" stop-color="#fffbd2"/>
        <stop offset=".25" stop-color="#d9ff92"/>
        <stop offset=".6" stop-color="#79bb55"/>
        <stop offset=".82" stop-color="#263d29"/>
        <stop offset="1" stop-color="#050505"/>
      </radialGradient>
      <filter id="shadow" x="-30%" y="-30%" width="160%" height="180%">
        <feGaussianBlur stdDeviation="7"/>
      </filter>
      <filter id="soft" x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur stdDeviation="2"/>
      </filter>
      <filter id="gloss" x="-30%" y="-30%" width="160%" height="160%">
        <feGaussianBlur in="SourceAlpha" stdDeviation="2" result="b"/>
        <feSpecularLighting in="b" surfaceScale="5" specularConstant=".45" specularExponent="20" lighting-color="#fff" result="s">
          <fePointLight x="-90" y="-80" z="180"/>
        </feSpecularLighting>
        <feComposite in="s" in2="SourceAlpha" operator="in" result="si"/>
        <feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="si"/></feMerge>
      </filter>

      <g id="maneShape">
        <path d="M-52,5 C-68,-14-64,-48-40,-54 C-43,-76-17,-91 3,-78 C20,-97 47,-79 43,-59 C66,-58 76,-30 59,-13 C76,5 62,34 41,31 C39,55 8,65-7,48 C-31,62-57,44-48,25 C-68,20-69,-8-52,5Z"
              fill="url(#mane)" stroke="#c36cc1" stroke-opacity=".28" stroke-width="2"/>
        <path d="M-47,5 C-56,-17-45,-38-30,-40 M-17,-65 C-5,-75 7,-70 14,-57 M29,-57 C47,-45 45,-24 34,-17 M45,10 C34,28 14,31 4,24 M-19,43 C-34,34-40,19-31,8"
              fill="none" stroke="#d17cd2" stroke-opacity=".32" stroke-width="5" stroke-linecap="round"/>
      </g>

      <g id="lionHead">
        <use href="#maneShape"/>
        <path d="M-40,-20 C-39,-49-20,-62 1,-61 C27,-60 43,-40 42,-12 L37,22 C31,43 16,54 0,54 C-18,54-35,42-40,21Z"
              fill="url(#furLight)" stroke="#e4a7df" stroke-opacity=".35" stroke-width="1.5"/>
        <path d="M-39,-25 C-53,-43-55,-55-51,-61 C-39,-59-32,-52-27,-38 M40,-25 C53,-43 55,-55 51,-61 C39,-59 32,-52 27,-38"
              fill="#713277" stroke="#ca79c7" stroke-width="2"/>
        <path d="M-41,-29 C-45,-40-44,-47-42,-49 C-34,-44-30,-37-29,-31 M41,-29 C45,-40 44,-47 42,-49 C34,-44 30,-37 29,-31"
              fill="#d99ac5"/>
        <path d="M-30,-22 C-20,-29-10,-27-3,-20 M2,-20 C12,-28 23,-26 31,-19"
              fill="none" stroke="#4f2054" stroke-width="4" stroke-linecap="round"/>
        <ellipse cx="-17" cy="-11" rx="10" ry="7" fill="#211326"/>
        <ellipse cx="17" cy="-11" rx="10" ry="7" fill="#211326"/>
        <ellipse cx="-16" cy="-10" rx="6.5" ry="4.8" fill="url(#eye)"/>
        <ellipse cx="16" cy="-10" rx="6.5" ry="4.8" fill="url(#eye)"/>
        <circle cx="-18" cy="-12" r="2.2" fill="#fff" opacity=".9"/>
        <circle cx="14" cy="-12" r="2.2" fill="#fff" opacity=".9"/>
        <path d="M-8,7 Q0,1 8,7 Q6,17 0,18 Q-6,17-8,7Z" fill="#2b142d"/>
        <path d="M0,17 C0,27-8,29-14,25 M0,17 C1,27 9,29 15,25"
              fill="none" stroke="#30172e" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M-12,30 Q0,37 13,30 Q10,41 0,43 Q-10,41-12,30Z" fill="#552343"/>
        <path d="M-31,-3 L-52,0 M-31,6 L-54,10 M-29,15 L-51,24 M31,-3 L52,0 M31,6 L54,10 M29,15 L51,24"
              stroke="#e4b5e5" stroke-opacity=".55" stroke-width="1.3"/>
        <path d="M-25,26 Q0,43 25,26" fill="none" stroke="#e2a1db" stroke-opacity=".22" stroke-width="2"/>
      </g>

      <g id="purpleGuitar">
        <ellipse cx="0" cy="218" rx="58" ry="13" fill="#08040c" opacity=".52" filter="url(#soft)"/>
        <g transform="rotate(-12 0 120)">
          <path d="M-12,-4 L12,-4 L16,124 L-16,124Z" fill="url(#neckWood)" stroke="#241126" stroke-width="3"/>
          <path d="M-15,123 L15,123 L20,147 L-20,147Z" fill="#3a1d3e"/>
          <path d="M-18,-5 C-31,-24-45,-21-52,-10 C-58,-1-46,8-38,9 C-38,17-53,25-52,43 C-51,64-30,76-18,75
                   C-9,99 9,99 18,75 C30,76 51,64 52,43 C53,25 38,17 38,9 C46,8 58,-1 52,-10 C45,-21 31,-24 18,-5Z"
                   transform="translate(0 95)" fill="url(#guitarPurple)" stroke="#28112f" stroke-width="4" filter="url(#gloss)"/>
          <path d="M-29,156 C-38,138-23,127-8,132 M29,156 C38,138 23,127 8,132"
                fill="none" stroke="#efb1ed" stroke-opacity=".27" stroke-width="4"/>
          <circle cx="0" cy="158" r="19" fill="#251425" stroke="#f1bfdf" stroke-width="3"/>
          <circle cx="0" cy="158" r="13" fill="#120b16"/>
          <path d="M-4,115 L4,115 L5,166 L-5,166Z" fill="#20101d"/>
          <path d="M-13,14 L13,14" stroke="#e7c1d9" stroke-opacity=".35"/>
          <g stroke="#f5e8ef" stroke-width=".8">
            <path d="M-9,-8 L-4,164"/><path d="M-6,-8 L-2,164"/><path d="M-3,-8 L-1,164"/>
            <path d="M3,-8 L1,164"/><path d="M6,-8 L2,164"/><path d="M9,-8 L4,164"/>
          </g>
          <g stroke="#d7a7d2" stroke-width="1">
            <path d="M-13,25H13"/><path d="M-13,39H13"/><path d="M-13,54H13"/><path d="M-13,69H13"/>
            <path d="M-13,84H13"/><path d="M-13,99H13"/><path d="M-13,114H13"/>
          </g>
          <g fill="#c79ac7">
            <circle cx="-18" cy="1" r="3"/><circle cx="18" cy="1" r="3"/>
            <circle cx="-18" cy="12" r="3"/><circle cx="18" cy="12" r="3"/>
            <circle cx="-18" cy="23" r="3"/><circle cx="18" cy="23" r="3"/>
          </g>
        </g>
      </g>

      <g id="goldGuitar">
        <ellipse cx="0" cy="218" rx="57" ry="13" fill="#08040c" opacity=".52" filter="url(#soft)"/>
        <g transform="rotate(12 0 120)">
          <path d="M-12,-4 L12,-4 L16,124 L-16,124Z" fill="url(#neckWood)" stroke="#241126" stroke-width="3"/>
          <path d="M-15,123 L15,123 L20,147 L-20,147Z" fill="#3a1d3e"/>
          <path d="M-18,-5 C-31,-24-45,-21-52,-10 C-58,-1-46,8-38,9 C-38,17-53,25-52,43 C-51,64-30,76-18,75
                   C-9,99 9,99 18,75 C30,76 51,64 52,43 C53,25 38,17 38,9 C46,8 58,-1 52,-10 C45,-21 31,-24 18,-5Z"
                   transform="translate(0 95)" fill="url(#guitarGold)" stroke="#28112f" stroke-width="4" filter="url(#gloss)"/>
          <path d="M-29,156 C-38,138-23,127-8,132 M29,156 C38,138 23,127 8,132"
                fill="none" stroke="#fff0bf" stroke-opacity=".32" stroke-width="4"/>
          <circle cx="0" cy="158" r="19" fill="#4b291e" stroke="#f4d58d" stroke-width="3"/>
          <circle cx="0" cy="158" r="13" fill="#120b16"/>
          <path d="M-4,115 L4,115 L5,166 L-5,166Z" fill="#20101d"/>
          <g stroke="#f5e8ef" stroke-width=".8">
            <path d="M-9,-8 L-4,164"/><path d="M-6,-8 L-2,164"/><path d="M-3,-8 L-1,164"/>
            <path d="M3,-8 L1,164"/><path d="M6,-8 L2,164"/><path d="M9,-8 L4,164"/>
          </g>
          <g stroke="#e2b99c" stroke-width="1">
            <path d="M-13,25H13"/><path d="M-13,39H13"/><path d="M-13,54H13"/><path d="M-13,69H13"/>
            <path d="M-13,84H13"/><path d="M-13,99H13"/><path d="M-13,114H13"/>
          </g>
          <g fill="#d9ad7e">
            <circle cx="-18" cy="1" r="3"/><circle cx="18" cy="1" r="3"/>
            <circle cx="-18" cy="12" r="3"/><circle cx="18" cy="12" r="3"/>
            <circle cx="-18" cy="23" r="3"/><circle cx="18" cy="23" r="3"/>
          </g>
        </g>
      </g>
    </defs>

    <rect width="512" height="512" fill="url(#bg)"/>
    <rect width="512" height="512" fill="url(#halo)"/>
    <path d="M0 406 Q105 376 207 408 T512 395 V512 H0Z" fill="#130b1c" opacity=".64"/>
    <g fill="#e8b4e5" opacity=".35">
      <circle cx="35" cy="57" r="1.4"/><circle cx="92" cy="25" r="1"/>
      <circle cx="465" cy="43" r="1.5"/><circle cx="421" cy="88" r=".9"/>
      <circle cx="255" cy="34" r="1.1"/><circle cx="29" cy="223" r=".8"/>
      <circle cx="486" cy="238" r="1.2"/><circle cx="262" cy="118" r=".8"/>
    </g>

    <ellipse cx="136" cy="375" rx="91" ry="19" fill="#07030a" opacity=".58" filter="url(#shadow)"/>
    <ellipse cx="377" cy="374" rx="91" ry="19" fill="#07030a" opacity=".58" filter="url(#shadow)"/>

    <g transform="translate(132 183) rotate(-5)">
      <use href="#lionHead"/>
    </g>
    <g transform="translate(380 183) rotate(5)">
      <use href="#lionHead"/>
    </g>

    <g transform="translate(27 31)">
      <use href="#purpleGuitar"/>
    </g>
    <g transform="translate(486 31)">
      <use href="#goldGuitar"/>
    </g>

    <path d="M181 434 Q256 411 331 434" fill="none" stroke="#a85aa8" stroke-opacity=".22" stroke-width="3"/>
    <circle cx="256" cy="438" r="4" fill="#d595d0" opacity=".7"/>
    <circle cx="238" cy="438" r="2" fill="#d595d0" opacity=".45"/>
    <circle cx="274" cy="438" r="2" fill="#d595d0" opacity=".45"/>

    <rect x="1" y="1" width="510" height="510" rx="3" fill="none" stroke="#e3a3dd" stroke-opacity=".12" stroke-width="2"/>
  </svg>`;
}