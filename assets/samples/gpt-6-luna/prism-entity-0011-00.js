async function render(stage) {
  stage.innerHTML = "";
  stage.style.position = "relative";
  stage.style.width = "512px";
  stage.style.height = "512px";
  stage.style.overflow = "hidden";
  stage.style.background = "radial-gradient(ellipse at 50% 43%, #fffaf9 0%, #f9f2f1 72%, #f4e9e8 100%)";

  stage.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512" role="img" aria-label="A soft blush-pink plush bunny">
      <defs>
        <radialGradient id="fur" cx="37%" cy="27%" r="78%">
          <stop offset="0" stop-color="#ffe4e3"/>
          <stop offset=".48" stop-color="#f5c5c7"/>
          <stop offset="1" stop-color="#d9959e"/>
        </radialGradient>
        <radialGradient id="headfur" cx="36%" cy="26%" r="78%">
          <stop offset="0" stop-color="#ffe9e6"/>
          <stop offset=".53" stop-color="#f6c9ca"/>
          <stop offset="1" stop-color="#dfa0a7"/>
        </radialGradient>
        <linearGradient id="earfur" x1="0" y1="0" x2="1" y2="1">
          <stop stop-color="#f9d4d4"/>
          <stop offset=".55" stop-color="#eaaeb4"/>
          <stop offset="1" stop-color="#d58e98"/>
        </linearGradient>
        <linearGradient id="earinner" x1="0" y1="0" x2=".85" y2="1">
          <stop stop-color="#efb9bd"/>
          <stop offset=".55" stop-color="#e7a4ad"/>
          <stop offset="1" stop-color="#d98f9a"/>
        </linearGradient>
        <radialGradient id="paw" cx="35%" cy="25%" r="80%">
          <stop stop-color="#ffe4e1"/>
          <stop offset=".65" stop-color="#f3c2c4"/>
          <stop offset="1" stop-color="#dc9da5"/>
        </radialGradient>
        <radialGradient id="nose" cx="35%" cy="25%" r="75%">
          <stop stop-color="#f9c3c5"/>
          <stop offset=".55" stop-color="#d77e8b"/>
          <stop offset="1" stop-color="#a95768"/>
        </radialGradient>
        <filter id="shadow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="9"/>
        </filter>
        <filter id="soft" x="-25%" y="-25%" width="150%" height="150%">
          <feGaussianBlur stdDeviation="2.2"/>
        </filter>
        <filter id="texture" x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency=".72" numOctaves="2" seed="8" result="n"/>
          <feColorMatrix in="n" type="saturate" values="0" result="gray"/>
          <feComponentTransfer>
            <feFuncA type="table" tableValues="0 .08"/>
          </feComponentTransfer>
          <feBlend in="SourceGraphic" mode="soft-light"/>
        </filter>
      </defs>

      <ellipse cx="257" cy="463" rx="139" ry="20" fill="#b88186" opacity=".22" filter="url(#shadow)"/>

      <!-- floppy ears -->
      <g filter="url(#texture)">
        <path d="M194 183C163 151 113 113 87 133c-26 20-9 92 16 137 19 34 46 51 70 39 31-16 38-79 21-126Z"
              fill="url(#earfur)" stroke="#d998a0" stroke-width="2"/>
        <path d="M177 190c-25-25-63-53-77-42-15 12 5 62 20 91 15 29 34 43 49 35 19-10 23-49 8-84Z"
              fill="url(#earinner)" opacity=".82"/>
        <path d="M323 175c-9-42-12-101 14-113 29-13 72 43 88 91 15 43 10 77-16 90-31 16-71-22-86-68Z"
              fill="url(#earfur)" stroke="#d998a0" stroke-width="2"/>
        <path d="M338 165c-6-35-7-70 8-76 17-7 46 35 58 68 11 30 8 52-8 60-20 10-48-19-58-52Z"
              fill="url(#earinner)" opacity=".8"/>
        <path d="M112 148c23 4 47 29 66 49M344 111c13 11 28 33 38 54" fill="none"
              stroke="#ffe8e5" stroke-width="4" stroke-linecap="round" opacity=".48"/>
      </g>

      <!-- seated body -->
      <path d="M188 315c14-27 43-41 72-41 35 0 65 18 81 49 17 34 19 76 5 105-13 26-43 36-88 36-48 0-81-11-94-39-13-28 1-79 24-110Z"
            fill="url(#fur)" stroke="#d99ba2" stroke-width="2" filter="url(#texture)"/>
      <ellipse cx="247" cy="356" rx="43" ry="59" fill="#ffe4e1" opacity=".28" filter="url(#soft)"/>

      <!-- legs and feet -->
      <path d="M196 395c-22 6-42 23-47 43-5 20 9 30 37 31 28 1 54-7 58-24 4-19-18-47-48-50Z"
            fill="url(#paw)" stroke="#d998a0" stroke-width="2" filter="url(#texture)"/>
      <path d="M311 395c24 4 45 20 51 40 6 20-8 32-36 34-28 2-55-5-60-22-6-20 15-48 45-52Z"
            fill="url(#paw)" stroke="#d998a0" stroke-width="2" filter="url(#texture)"/>
      <path d="M165 448c18 5 42 4 58-2M304 449c17 5 39 4 55-2"
            fill="none" stroke="#d58f98" stroke-width="2" opacity=".55" stroke-linecap="round"/>

      <!-- arms -->
      <path d="M191 305c-25 1-50 21-61 47-10 24-3 48 16 52 17 4 33-11 44-30l24-43Z"
            fill="url(#paw)" stroke="#d998a0" stroke-width="2" filter="url(#texture)"/>
      <path d="M321 305c25 1 50 21 61 47 10 24 3 48-16 52-17 4-33-11-44-30l-24-43Z"
            fill="url(#paw)" stroke="#d998a0" stroke-width="2" filter="url(#texture)"/>
      <path d="M145 382c8 6 17 8 26 5M368 382c-8 6-17 8-26 5"
            fill="none" stroke="#d58f98" stroke-width="2" opacity=".48" stroke-linecap="round"/>

      <!-- head -->
      <g filter="url(#texture)">
        <path d="M160 194c2-54 44-93 99-95 56-2 102 36 108 91 7 62-31 119-91 128-61 9-119-42-116-124Z"
              fill="url(#headfur)" stroke="#db9ca4" stroke-width="2"/>
        <ellipse cx="218" cy="152" rx="40" ry="24" fill="#fff1ee" opacity=".28" filter="url(#soft)"/>
        <ellipse cx="200" cy="237" rx="20" ry="11" fill="#ef9da8" opacity=".18"/>
        <ellipse cx="316" cy="237" rx="20" ry="11" fill="#ef9da8" opacity=".18"/>
      </g>

      <!-- gentle face -->
      <ellipse cx="224" cy="208" rx="5.4" ry="7" fill="#49343a"/>
      <ellipse cx="288" cy="208" rx="5.4" ry="7" fill="#49343a"/>
      <circle cx="222.5" cy="205.5" r="1.7" fill="#fff" opacity=".9"/>
      <circle cx="286.5" cy="205.5" r="1.7" fill="#fff" opacity=".9"/>
      <path d="M246 222c3-4 10-4 13 0l-2 7c-2 4-8 4-10 0Z" fill="url(#nose)"/>
      <path d="M252 230c0 7-5 11-12 12M252 230c0 7 5 11 12 12"
            fill="none" stroke="#80535a" stroke-width="2" stroke-linecap="round"/>
      <path d="M211 226c5 3 10 4 15 3M278 229c5 1 10 0 15-3"
            fill="none" stroke="#fff0ed" stroke-width="2" opacity=".62" stroke-linecap="round"/>

      <!-- soft plush highlights -->
      <path d="M181 275c7 16 19 27 33 34M329 270c-6 16-17 28-31 36"
            fill="none" stroke="#fff0ec" stroke-width="4" opacity=".3" stroke-linecap="round"/>
    </svg>`;
}