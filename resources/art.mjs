// Brand artwork for Noor Kids: a glowing smiling crescent with a hanging lantern on a night-teal sky.
// Used by scripts/render-icons.mjs to produce launcher icons, the splash image and the favicon.

const star = (cx, cy, r, inner = 0.45) => {
  const pts = [];
  for (let i = 0; i < 10; i++) {
    const rad = i % 2 ? r * inner : r;
    const a = (Math.PI / 5) * i - Math.PI / 2;
    pts.push(`${(cx + rad * Math.cos(a)).toFixed(1)},${(cy + rad * Math.sin(a)).toFixed(1)}`);
  }
  return `<polygon points="${pts.join(' ')}"/>`;
};
const sparkle = (cx, cy, r) =>
  `<path d="M${cx} ${cy - r}C${cx + r * 0.15} ${cy - r * 0.15} ${cx + r * 0.15} ${cy - r * 0.15} ${cx + r} ${cy}C${cx + r * 0.15} ${cy + r * 0.15} ${cx + r * 0.15} ${cy + r * 0.15} ${cx} ${cy + r}C${cx - r * 0.15} ${cy + r * 0.15} ${cx - r * 0.15} ${cy + r * 0.15} ${cx - r} ${cy}C${cx - r * 0.15} ${cy - r * 0.15} ${cx - r * 0.15} ${cy - r * 0.15} ${cx} ${cy - r}z"/>`;

const defs = `
  <defs>
    <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#14305a"/>
      <stop offset="0.55" stop-color="#18506f"/>
      <stop offset="1" stop-color="#22868a"/>
    </linearGradient>
    <radialGradient id="moon" cx="0.32" cy="0.62" r="0.75">
      <stop offset="0" stop-color="#fff6c4"/>
      <stop offset="0.55" stop-color="#ffdc72"/>
      <stop offset="1" stop-color="#f3b440"/>
    </radialGradient>
    <radialGradient id="glow" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0" stop-color="#ffe9a0" stop-opacity="0.45"/>
      <stop offset="1" stop-color="#ffe9a0" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="brass" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#f3c26a"/>
      <stop offset="1" stop-color="#c98a2a"/>
    </linearGradient>
    <radialGradient id="lamp" cx="0.5" cy="0.6" r="0.6">
      <stop offset="0" stop-color="#fffbe6"/>
      <stop offset="0.6" stop-color="#ffe3a0"/>
      <stop offset="1" stop-color="#ffc766"/>
    </radialGradient>
    <mask id="cut">
      <rect width="1024" height="1024" fill="#fff"/>
      <circle cx="560" cy="400" r="252" fill="#000"/>
    </mask>
  </defs>`;

/** Moon + lantern + stars, centred in a 1024 box, scaled by `s` around the centre. */
const motif = (s = 1) => `
  <g transform="translate(512 512) scale(${s}) translate(-512 -512)">
    <circle cx="420" cy="520" r="330" fill="url(#glow)"/>
    <g mask="url(#cut)">
      <circle cx="420" cy="520" r="290" fill="url(#moon)" stroke="#e9a93a" stroke-width="10"/>
      <circle cx="250" cy="470" r="22" fill="#eeb04a" opacity="0.55"/>
      <circle cx="300" cy="700" r="30" fill="#eeb04a" opacity="0.45"/>
      <circle cx="220" cy="600" r="15" fill="#eeb04a" opacity="0.55"/>
    </g>
    <path d="M300 560q34-36 68 0" fill="none" stroke="#7a4a12" stroke-width="18" stroke-linecap="round"/>
    <path d="M318 640q48 44 92 4" fill="none" stroke="#7a4a12" stroke-width="18" stroke-linecap="round"/>
    <ellipse cx="270" cy="626" rx="34" ry="22" fill="#ff9fb0" opacity="0.7"/>
    <g>
      <path d="M752 150v120" stroke="#c98a2a" stroke-width="12"/>
      <circle cx="752" cy="150" r="22" fill="none" stroke="#e0a440" stroke-width="12"/>
      <circle cx="752" cy="430" r="150" fill="url(#glow)"/>
      <path d="M690 320h124l-26-44h-72z" fill="url(#brass)"/>
      <path d="M680 320h144l14 210H666z" fill="url(#lamp)" stroke="#c98a2a" stroke-width="12" stroke-linejoin="round"/>
      <path d="M752 320v210M712 320l-10 210M792 320l10 210" stroke="#c98a2a" stroke-width="9"/>
      <path d="M704 360l12 -16 12 16z M776 360l12 -16 12 16z" fill="#4fb8a8"/>
      <path d="M752 395c-22 30-24 58 0 72 24-14 22-42 0-72z" fill="#ff9f43"/>
      <path d="M656 530h192l-28 46H684z" fill="url(#brass)"/>
      <circle cx="752" cy="596" r="16" fill="#c98a2a"/>
    </g>
    <g fill="#fff3b8">
      ${star(170, 250, 34)}
      ${star(640, 690, 30)}
      ${star(870, 720, 22)}
    </g>
    <g fill="#ffffff" opacity="0.9">
      ${sparkle(560, 200, 26)}
      ${sparkle(880, 470, 20)}
      ${sparkle(150, 820, 18)}
    </g>
  </g>`;

const clouds = `
  <g fill="#cfe6f5" opacity="0.85">
    <path d="M120 820a50 50 0 0 1 92-22a40 40 0 0 1 66 30H100a30 30 0 0 1 20-8z"/>
    <path d="M800 300a36 36 0 0 1 66-16a28 28 0 0 1 48 22H786a22 22 0 0 1 14-6z"/>
  </g>`;

export const iconFull = (rounded = true) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024" width="1024" height="1024">${defs}
  <rect width="1024" height="1024" rx="${rounded ? 230 : 0}" fill="url(#sky)"/>
  ${clouds}
  ${motif(0.92)}
</svg>`;

export const iconRound = () => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024" width="1024" height="1024">${defs}
  <circle cx="512" cy="512" r="512" fill="url(#sky)"/>
  ${clouds}
  ${motif(0.82)}
</svg>`;

/** Adaptive-icon foreground: transparent, motif kept inside the 66/108 safe zone. */
export const iconForeground = () => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024" width="1024" height="1024">${defs}
  ${motif(0.6)}
</svg>`;

export const logoWithText = () => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024" width="1024" height="1024">${defs}
  <rect width="1024" height="1024" rx="230" fill="url(#sky)"/>
  ${clouds}
  <g transform="translate(0 -60)">${motif(0.78)}</g>
  <text x="512" y="905" text-anchor="middle" font-family="'Baloo 2', 'Arial Rounded MT Bold', sans-serif" font-weight="800" font-size="150" fill="#ffe9a8" stroke="#c98a2a" stroke-width="6" paint-order="stroke">Noor Kids</text>
</svg>`;
