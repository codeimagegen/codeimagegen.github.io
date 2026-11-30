async function render(stage) {
  const NS = "http://www.w3.org/2000/svg";
  stage.innerHTML = "";
  stage.style.width = "512px";
  stage.style.height = "512px";
  stage.style.overflow = "hidden";

  const svg = document.createElementNS(NS, "svg");
  svg.setAttribute("width", "512");
  svg.setAttribute("height", "512");
  svg.setAttribute("viewBox", "0 0 512 512");
  stage.appendChild(svg);

  svg.innerHTML = `
    <defs>
      <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#8fd3f4"/>
        <stop offset="0.7" stop-color="#d9f1ff"/>
      </linearGradient>
      <linearGradient id="grass" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#7cc45a"/>
        <stop offset="1" stop-color="#4f9a3a"/>
      </linearGradient>
      <radialGradient id="water" cx="0.5" cy="0.4" r="0.6">
        <stop offset="0" stop-color="#7fd0e8"/>
        <stop offset="1" stop-color="#2d8fb5"/>
      </radialGradient>
      <radialGradient id="pigBody" cx="0.4" cy="0.35" r="0.7">
        <stop offset="0" stop-color="#ffd6df"/>
        <stop offset="1" stop-color="#f09ab0"/>
      </radialGradient>

      <g id="flamingo">
        <!-- reflection hint -->
        <ellipse cx="0" cy="104" rx="26" ry="4" fill="#ffffff" opacity="0.25"/>
        <!-- legs -->
        <path d="M-4 52 L-6 100 M4 52 L6 100" stroke="#e8837f" stroke-width="3" stroke-linecap="round"/>
        <!-- tail -->
        <path d="M-20 40 L-38 30 L-24 50 Z" fill="#ff6f9c"/>
        <!-- body -->
        <ellipse cx="0" cy="42" rx="24" ry="13" transform="rotate(-18 0 42)" fill="#ff8fb3"/>
        <!-- wing -->
        <path d="M-10 38 Q6 20 20 40 Q4 48 -10 38 Z" fill="#ff4f7b"/>
        <!-- neck -->
        <path d="M14 36 Q30 10 18 -8" stroke="#ff8fb3" stroke-width="7" fill="none" stroke-linecap="round"/>
        <!-- head -->
        <circle cx="18" cy="-12" r="6.5" fill="#ff8fb3"/>
        <!-- bent beak -->
        <path d="M22 -14 Q36 -10 28 2 Q25 -5 20 -8 Z" fill="#f7b3c7"/>
        <path d="M28 2 Q25 -5 24 -4 Q27 -4 28 2 Z" fill="#222"/>
        <!-- eye -->
        <circle cx="20" cy="-14" r="1.4" fill="#111"/>
      </g>

      <g id="pig">
        <!-- tail -->
        <path d="M50 -6 q14 -8 10 -18 q-4 -8 -12 -2" stroke="#f09ab0" stroke-width="4" fill="none" stroke-linecap="round"/>
        <!-- back legs -->
        <rect x="-38" y="26" width="13" height="36" rx="5" fill="#eb8ea6"/>
        <rect x="26" y="26" width="13" height="36" rx="5" fill="#eb8ea6"/>
        <rect x="-38" y="56" width="13" height="6" rx="2" fill="#7a4a55"/>
        <rect x="26" y="56" width="13" height="6" rx="2" fill="#7a4a55"/>
        <!-- front legs -->
        <rect x="-18" y="26" width="13" height="38" rx="5" fill="#f5a6b9"/>
        <rect x="6" y="26" width="13" height="38" rx="5" fill="#f5a6b9"/>
        <rect x="-18" y="58" width="13" height="6" rx="2" fill="#7a4a55"/>
        <rect x="6" y="58" width="13" height="6" rx="2" fill="#7a4a55"/>
        <!-- body -->
        <ellipse cx="0" cy="0" rx="52" ry="36" fill="url(#pigBody)"/>
        <!-- ear -->
        <path d="M-64 -30 L-50 -52 L-38 -26 Z" fill="#f09ab0"/>
        <!-- head -->
        <circle cx="-56" cy="-6" r="28" fill="url(#pigBody)"/>
        <!-- snout -->
        <ellipse cx="-84" cy="-2" rx="11" ry="9" fill="#f7a9bc"/>
        <circle cx="-88" cy="-3" r="2" fill="#c96b82"/>
        <circle cx="-80" cy="-3" r="2" fill="#c96b82"/>
        <!-- eye -->
        <circle cx="-62" cy="-14" r="3.2" fill="#2a1a1f"/>
        <circle cx="-61" cy="-15" r="1" fill="#fff"/>
        <!-- cheek blush -->
        <ellipse cx="-66" cy="2" rx="5" ry="3" fill="#ff9fb5" opacity="0.6"/>
      </g>
    </defs>

    <!-- sky -->
    <rect x="0" y="0" width="512" height="340" fill="url(#sky)"/>
    <!-- sun -->
    <circle cx="460" cy="70" r="36" fill="#fff3b0" opacity="0.9"/>
    <!-- distant hills -->
    <path d="M0 300 Q90 250 190 300 T380 290 T512 300 L512 340 L0 340 Z" fill="#a8d88a"/>
    <!-- grass -->
    <rect x="0" y="340" width="512" height="172" fill="url(#grass)"/>
    <!-- pond -->
    <ellipse cx="370" cy="455" rx="170" ry="52" fill="url(#water)"/>
    <ellipse cx="330" cy="448" rx="30" ry="3" fill="#ffffff" opacity="0.35"/>
    <ellipse cx="410" cy="466" rx="40" ry="2.5" fill="#ffffff" opacity="0.3"/>

    <!-- pig on the left -->
    <use href="#pig" transform="translate(120 300)"/>

    <!-- five flamingos on the right -->
    <use href="#flamingo" transform="translate(275 372) scale(0.95)"/>
    <use href="#flamingo" transform="translate(320 366) scale(1.05)"/>
    <use href="#flamingo" transform="translate(365 374) scale(1)"/>
    <use href="#flamingo" transform="translate(410 368) scale(1.08)"/>
    <use href="#flamingo" transform="translate(455 376) scale(0.97)"/>
  `;
}