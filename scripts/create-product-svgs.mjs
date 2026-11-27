import fs from 'fs';
import path from 'path';

const svgs = {
  'thinkpad.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 450" fill="none">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="600" y2="450" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#f8f9fa"/>
      <stop offset="100%" stop-color="#e9ecef"/>
    </linearGradient>
    <linearGradient id="lid" x1="100" y1="50" x2="500" y2="300" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#1c1d1f"/>
      <stop offset="100%" stop-color="#0f1011"/>
    </linearGradient>
    <linearGradient id="screen" x1="120" y1="70" x2="480" y2="280" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#0b1320"/>
      <stop offset="100%" stop-color="#17253b"/>
    </linearGradient>
    <linearGradient id="base" x1="50" y1="300" x2="550" y2="380" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#212224"/>
      <stop offset="100%" stop-color="#141517"/>
    </linearGradient>
    <filter id="shadow" x="30" y="290" width="540" height="120" filterUnits="userSpaceOnUse">
      <feDropShadow dx="0" dy="16" stdDeviation="18" flood-color="#0e1e17" flood-opacity="0.14"/>
    </filter>
  </defs>
  <rect width="600" height="450" rx="20" fill="url(#bg)"/>
  <ellipse cx="300" cy="370" rx="220" ry="16" fill="#000" opacity="0.08"/>
  <!-- Display Lid -->
  <rect x="110" y="55" width="380" height="245" rx="12" fill="url(#lid)" stroke="#343a40" stroke-width="2"/>
  <rect x="126" y="70" width="348" height="215" rx="6" fill="url(#screen)"/>
  <!-- Display Screen Wallpaper / Interface -->
  <path d="M126 210 Q 200 160 300 210 T 474 180 L 474 285 L 126 285 Z" fill="#1b533f" opacity="0.35"/>
  <circle cx="300" cy="62" r="3" fill="#495057"/>
  <!-- ThinkPad Logo on screen / bezel -->
  <text x="440" y="275" font-family="'JetBrains Mono', monospace" font-size="10" font-weight="700" fill="#ced4da" letter-spacing="1">ThinkPad</text>
  <circle cx="456" cy="269" r="1.5" fill="#e03131"/>
  <!-- Base / Keyboard Deck -->
  <path d="M70 300 L 530 300 L 515 355 L 85 355 Z" fill="url(#base)" filter="url(#shadow)" stroke="#343a40" stroke-width="1"/>
  <!-- Keyboard area -->
  <rect x="135" y="306" width="330" height="26" rx="3" fill="#161718"/>
  <!-- Red Trackpoint -->
  <circle cx="300" cy="319" r="3.5" fill="#e03131"/>
  <!-- Trackpad -->
  <rect x="255" y="335" width="90" height="16" rx="3" fill="#1c1d1f" stroke="#2b2d30" stroke-width="1"/>
  <path d="M285 336 L 315 336" stroke="#e03131" stroke-width="1.5"/>
  <!-- Badge -->
  <rect x="495" y="340" width="18" height="8" rx="1" fill="#c69248" opacity="0.8"/>
  <text x="300" y="415" font-family="system-ui, -apple-system, sans-serif" font-size="13" font-weight="700" fill="#495057" text-anchor="middle" letter-spacing="1.5">LENOVO THINKPAD • ENTERPRISE GRADE</text>
</svg>`,

  'dell-latitude.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 450" fill="none">
  <defs>
    <linearGradient id="dell-bg" x1="0" y1="0" x2="600" y2="450" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#f8f9fa"/>
      <stop offset="100%" stop-color="#edf2f7"/>
    </linearGradient>
    <linearGradient id="dell-lid" x1="100" y1="50" x2="500" y2="300" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#2d3748"/>
      <stop offset="100%" stop-color="#1a202c"/>
    </linearGradient>
    <linearGradient id="dell-screen" x1="120" y1="70" x2="480" y2="280" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#0f172a"/>
      <stop offset="100%" stop-color="#1e293b"/>
    </linearGradient>
    <linearGradient id="dell-base" x1="50" y1="300" x2="550" y2="380" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#4a5568"/>
      <stop offset="100%" stop-color="#2d3748"/>
    </linearGradient>
  </defs>
  <rect width="600" height="450" rx="20" fill="url(#dell-bg)"/>
  <ellipse cx="300" cy="370" rx="220" ry="16" fill="#000" opacity="0.08"/>
  <!-- Display Lid -->
  <rect x="110" y="55" width="380" height="245" rx="10" fill="url(#dell-lid)" stroke="#718096" stroke-width="1.5"/>
  <rect x="124" y="68" width="352" height="219" rx="5" fill="url(#dell-screen)"/>
  <!-- Dell Wallpaper / Flow -->
  <circle cx="300" cy="177" r="75" fill="#0284c7" opacity="0.18"/>
  <path d="M124 230 C 220 180, 380 260, 476 200 L 476 287 L 124 287 Z" fill="#0284c7" opacity="0.25"/>
  <circle cx="300" cy="61" r="3" fill="#718096"/>
  <!-- Dell Logo -->
  <circle cx="300" cy="278" r="6" stroke="#94a3b8" stroke-width="1.2" fill="none"/>
  <text x="300" y="281" font-family="system-ui, sans-serif" font-size="7" font-weight="800" fill="#94a3b8" text-anchor="middle">DELL</text>
  <!-- Base -->
  <path d="M70 300 L 530 300 L 515 355 L 85 355 Z" fill="url(#dell-base)" stroke="#718096" stroke-width="1"/>
  <!-- Keyboard & Trackpad -->
  <rect x="135" y="306" width="330" height="26" rx="3" fill="#1a202c"/>
  <rect x="250" y="336" width="100" height="15" rx="3" fill="#2d3748" stroke="#4a5568" stroke-width="1"/>
  <text x="300" y="415" font-family="system-ui, -apple-system, sans-serif" font-size="13" font-weight="700" fill="#475569" text-anchor="middle" letter-spacing="1.5">DELL LATITUDE • BUSINESS ULTRABOOK</text>
</svg>`,

  'hp-elitebook.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 450" fill="none">
  <defs>
    <linearGradient id="hp-bg" x1="0" y1="0" x2="600" y2="450" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#ffffff"/>
      <stop offset="100%" stop-color="#f1f5f9"/>
    </linearGradient>
    <linearGradient id="hp-metal" x1="100" y1="50" x2="500" y2="350" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#e2e8f0"/>
      <stop offset="50%" stop-color="#cbd5e1"/>
      <stop offset="100%" stop-color="#94a3b8"/>
    </linearGradient>
    <linearGradient id="hp-screen" x1="120" y1="70" x2="480" y2="280" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#020617"/>
      <stop offset="100%" stop-color="#0f172a"/>
    </linearGradient>
  </defs>
  <rect width="600" height="450" rx="20" fill="url(#hp-bg)"/>
  <ellipse cx="300" cy="370" rx="220" ry="16" fill="#000" opacity="0.07"/>
  <!-- Display Lid -->
  <rect x="110" y="55" width="380" height="245" rx="12" fill="url(#hp-metal)" stroke="#cbd5e1" stroke-width="1.5"/>
  <rect x="122" y="67" width="356" height="221" rx="6" fill="url(#hp-screen)"/>
  <!-- Screen Glow -->
  <path d="M122 220 Q 250 170 350 210 T 478 190 L 478 288 L 122 288 Z" fill="#0ea5e9" opacity="0.2"/>
  <circle cx="300" cy="61" r="2.5" fill="#64748b"/>
  <!-- HP Minimal Slash Logo -->
  <g transform="translate(294, 276)">
    <line x1="0" y1="8" x2="5" y2="-4" stroke="#64748b" stroke-width="2.2" stroke-linecap="round"/>
    <line x1="5" y1="8" x2="10" y2="-4" stroke="#64748b" stroke-width="2.2" stroke-linecap="round"/>
  </g>
  <!-- Base -->
  <path d="M70 300 L 530 300 L 515 355 L 85 355 Z" fill="url(#hp-metal)" stroke="#cbd5e1" stroke-width="1"/>
  <!-- Keyboard & Glass Trackpad -->
  <rect x="135" y="306" width="330" height="26" rx="3" fill="#334155"/>
  <rect x="250" y="336" width="100" height="15" rx="3" fill="#cbd5e1" stroke="#94a3b8" stroke-width="1"/>
  <text x="300" y="415" font-family="system-ui, -apple-system, sans-serif" font-size="13" font-weight="700" fill="#475569" text-anchor="middle" letter-spacing="1.5">HP ELITEBOOK • PRECISION ALUMINUM</text>
</svg>`,

  'dell-precision.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 450" fill="none">
  <defs>
    <linearGradient id="prec-bg" x1="0" y1="0" x2="600" y2="450" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#f8fafc"/>
      <stop offset="100%" stop-color="#e2e8f0"/>
    </linearGradient>
    <linearGradient id="prec-metal" x1="100" y1="50" x2="500" y2="350" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#334155"/>
      <stop offset="100%" stop-color="#0f172a"/>
    </linearGradient>
    <linearGradient id="prec-screen" x1="120" y1="70" x2="480" y2="280" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#050505"/>
      <stop offset="100%" stop-color="#0f172a"/>
    </linearGradient>
  </defs>
  <rect width="600" height="450" rx="20" fill="url(#prec-bg)"/>
  <ellipse cx="300" cy="370" rx="225" ry="17" fill="#000" opacity="0.1"/>
  <rect x="105" y="52" width="390" height="248" rx="10" fill="url(#prec-metal)" stroke="#475569" stroke-width="1.5"/>
  <rect x="117" y="64" width="366" height="224" rx="4" fill="url(#prec-screen)"/>
  <!-- Workstation Graphic -->
  <path d="M117 210 Q 220 150 320 190 T 483 170 L 483 288 L 117 288 Z" fill="#76b900" opacity="0.3"/>
  <!-- NVIDIA RTX Green accent -->
  <rect x="445" y="270" width="30" height="12" rx="2" fill="#76b900"/>
  <text x="460" y="279" font-family="system-ui, sans-serif" font-size="7" font-weight="900" fill="#000" text-anchor="middle">RTX</text>
  <!-- Base -->
  <path d="M65 300 L 535 300 L 518 358 L 82 358 Z" fill="url(#prec-metal)" stroke="#475569" stroke-width="1.2"/>
  <rect x="130" y="306" width="340" height="27" rx="3" fill="#1e293b"/>
  <rect x="245" y="337" width="110" height="17" rx="3" fill="#334155" stroke="#475569" stroke-width="1"/>
  <text x="300" y="415" font-family="system-ui, -apple-system, sans-serif" font-size="13" font-weight="700" fill="#1e293b" text-anchor="middle" letter-spacing="1.5">DELL PRECISION • MOBILE WORKSTATION</text>
</svg>`,

  'hp-zbook.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 450" fill="none">
  <defs>
    <linearGradient id="zb-bg" x1="0" y1="0" x2="600" y2="450" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#f8fafc"/>
      <stop offset="100%" stop-color="#e2e8f0"/>
    </linearGradient>
    <linearGradient id="zb-metal" x1="100" y1="50" x2="500" y2="350" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#2d3748"/>
      <stop offset="100%" stop-color="#1a202c"/>
    </linearGradient>
  </defs>
  <rect width="600" height="450" rx="20" fill="url(#zb-bg)"/>
  <ellipse cx="300" cy="370" rx="225" ry="17" fill="#000" opacity="0.1"/>
  <rect x="105" y="52" width="390" height="248" rx="10" fill="url(#zb-metal)" stroke="#4a5568" stroke-width="1.5"/>
  <rect x="117" y="64" width="366" height="224" rx="4" fill="#0b0f19"/>
  <!-- Z Logo -->
  <text x="300" y="170" font-family="'JetBrains Mono', monospace" font-size="48" font-weight="900" fill="#38bdf8" opacity="0.3" text-anchor="middle">Z</text>
  <!-- Base -->
  <path d="M65 300 L 535 300 L 518 358 L 82 358 Z" fill="url(#zb-metal)" stroke="#4a5568" stroke-width="1.2"/>
  <rect x="130" y="306" width="340" height="27" rx="3" fill="#111827"/>
  <rect x="245" y="337" width="110" height="17" rx="3" fill="#2d3748" stroke="#4a5568" stroke-width="1"/>
  <text x="300" y="415" font-family="system-ui, -apple-system, sans-serif" font-size="13" font-weight="700" fill="#1e293b" text-anchor="middle" letter-spacing="1.5">HP ZBOOK STUDIO • HIGH-PERFORMANCE WORKSTATION</text>
</svg>`,

  'surface-book.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 450" fill="none">
  <defs>
    <linearGradient id="sb-bg" x1="0" y1="0" x2="600" y2="450" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#fdfdfd"/>
      <stop offset="100%" stop-color="#f0f2f5"/>
    </linearGradient>
    <linearGradient id="sb-mag" x1="100" y1="50" x2="500" y2="350" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#e2e8f0"/>
      <stop offset="100%" stop-color="#cbd5e1"/>
    </linearGradient>
  </defs>
  <rect width="600" height="450" rx="20" fill="url(#sb-bg)"/>
  <ellipse cx="300" cy="370" rx="220" ry="15" fill="#000" opacity="0.08"/>
  <!-- Tablet Display Unit (Detachable) -->
  <rect x="120" y="55" width="360" height="240" rx="14" fill="url(#sb-mag)" stroke="#94a3b8" stroke-width="1.5"/>
  <rect x="134" y="69" width="332" height="212" rx="6" fill="#0f172a"/>
  <!-- Windows Logo on screen -->
  <g transform="translate(292, 165)">
    <rect x="0" y="0" width="7" height="7" fill="#0ea5e9"/>
    <rect x="9" y="0" width="7" height="7" fill="#0ea5e9"/>
    <rect x="0" y="9" width="7" height="7" fill="#0ea5e9"/>
    <rect x="9" y="9" width="7" height="7" fill="#0ea5e9"/>
  </g>
  <!-- Fulcrum Hinge -->
  <rect x="230" y="293" width="140" height="8" rx="3" fill="#64748b"/>
  <!-- Base Keyboard -->
  <path d="M75 300 L 525 300 L 512 355 L 88 355 Z" fill="url(#sb-mag)" stroke="#94a3b8" stroke-width="1.2"/>
  <rect x="138" y="306" width="324" height="26" rx="3" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
  <rect x="250" y="336" width="100" height="15" rx="3" fill="#ffffff" stroke="#cbd5e1" stroke-width="1"/>
  <text x="300" y="415" font-family="system-ui, -apple-system, sans-serif" font-size="13" font-weight="700" fill="#475569" text-anchor="middle" letter-spacing="1.5">MICROSOFT SURFACE BOOK 2 • DETACHABLE 2-IN-1</text>
</svg>`,

  'macbook-pro.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 450" fill="none">
  <defs>
    <linearGradient id="mbp-bg" x1="0" y1="0" x2="600" y2="450" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#ffffff"/>
      <stop offset="100%" stop-color="#f3f4f6"/>
    </linearGradient>
    <linearGradient id="mbp-spacegray" x1="100" y1="50" x2="500" y2="350" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#4b5563"/>
      <stop offset="100%" stop-color="#374151"/>
    </linearGradient>
    <linearGradient id="mbp-screen" x1="120" y1="70" x2="480" y2="280" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#000000"/>
      <stop offset="100%" stop-color="#111827"/>
    </linearGradient>
  </defs>
  <rect width="600" height="450" rx="20" fill="url(#mbp-bg)"/>
  <ellipse cx="300" cy="370" rx="225" ry="16" fill="#000" opacity="0.08"/>
  <!-- Display Lid -->
  <rect x="110" y="52" width="380" height="248" rx="14" fill="url(#mbp-spacegray)" stroke="#6b7280" stroke-width="1.2"/>
  <rect x="120" y="62" width="360" height="228" rx="6" fill="url(#mbp-screen)"/>
  <!-- Wallpaper Gradient Curve -->
  <path d="M120 200 C 220 140, 360 260, 480 180 L 480 290 L 120 290 Z" fill="#6366f1" opacity="0.35"/>
  <path d="M120 240 C 200 190, 320 270, 480 220 L 480 290 L 120 290 Z" fill="#ec4899" opacity="0.25"/>
  <!-- Camera notch -->
  <rect x="286" y="62" width="28" height="8" rx="3" fill="#000"/>
  <circle cx="300" cy="66" r="2" fill="#1f2937"/>
  <!-- Base Unibody -->
  <path d="M65 300 L 535 300 C 535 300 528 355 515 355 L 85 355 C 72 355 65 300 65 300 Z" fill="url(#mbp-spacegray)" stroke="#6b7280" stroke-width="1"/>
  <!-- Keyboard area -->
  <rect x="135" y="306" width="330" height="25" rx="4" fill="#111827"/>
  <!-- Giant Force Touch Trackpad -->
  <rect x="235" y="335" width="130" height="17" rx="3" fill="#4b5563" stroke="#6b7280" stroke-width="0.8"/>
  <!-- Thumb notch -->
  <rect x="285" y="300" width="30" height="3" rx="1.5" fill="#374151"/>
  <text x="300" y="415" font-family="system-ui, -apple-system, sans-serif" font-size="13" font-weight="700" fill="#374151" text-anchor="middle" letter-spacing="1.5">APPLE MACBOOK PRO • RETINA PRO WORKFLOW</text>
</svg>`,

  'macbook-air.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 450" fill="none">
  <defs>
    <linearGradient id="mba-bg" x1="0" y1="0" x2="600" y2="450" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#ffffff"/>
      <stop offset="100%" stop-color="#f8fafc"/>
    </linearGradient>
    <linearGradient id="mba-silver" x1="100" y1="50" x2="500" y2="350" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#e5e7eb"/>
      <stop offset="100%" stop-color="#d1d5db"/>
    </linearGradient>
  </defs>
  <rect width="600" height="450" rx="20" fill="url(#mba-bg)"/>
  <ellipse cx="300" cy="370" rx="220" ry="15" fill="#000" opacity="0.07"/>
  <!-- Lid -->
  <rect x="110" y="52" width="380" height="248" rx="14" fill="url(#mba-silver)" stroke="#9ca3af" stroke-width="1"/>
  <rect x="120" y="62" width="360" height="228" rx="6" fill="#030712"/>
  <path d="M120 220 C 220 160, 360 270, 480 200 L 480 290 L 120 290 Z" fill="#06b6d4" opacity="0.3"/>
  <circle cx="300" cy="66" r="2.2" fill="#374151"/>
  <!-- Slim Tapered Base -->
  <path d="M68 300 L 532 300 L 515 352 L 85 352 Z" fill="url(#mba-silver)" stroke="#9ca3af" stroke-width="1"/>
  <rect x="135" y="306" width="330" height="25" rx="4" fill="#1f2937"/>
  <rect x="240" y="334" width="120" height="16" rx="3" fill="#e5e7eb" stroke="#9ca3af" stroke-width="0.8"/>
  <text x="300" y="415" font-family="system-ui, -apple-system, sans-serif" font-size="13" font-weight="700" fill="#4b5563" text-anchor="middle" letter-spacing="1.5">APPLE MACBOOK AIR • ULTRA-THIN SILICON</text>
</svg>`,

  'ipad.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 450" fill="none">
  <defs>
    <linearGradient id="ipad-bg" x1="0" y1="0" x2="600" y2="450" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#ffffff"/>
      <stop offset="100%" stop-color="#f8fafc"/>
    </linearGradient>
    <linearGradient id="ipad-screen" x1="170" y1="50" x2="430" y2="370" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#090d16"/>
      <stop offset="100%" stop-color="#1e293b"/>
    </linearGradient>
  </defs>
  <rect width="600" height="450" rx="20" fill="url(#ipad-bg)"/>
  <ellipse cx="300" cy="385" rx="140" ry="14" fill="#000" opacity="0.08"/>
  <!-- Tablet Frame -->
  <rect x="175" y="45" width="250" height="330" rx="22" fill="#374151" stroke="#6b7280" stroke-width="1.5"/>
  <rect x="187" y="57" width="226" height="306" rx="14" fill="url(#ipad-screen)"/>
  <!-- Wallpaper Art -->
  <circle cx="300" cy="200" r="70" fill="#f43f5e" opacity="0.25"/>
  <circle cx="260" cy="240" r="50" fill="#8b5cf6" opacity="0.25"/>
  <circle cx="300" cy="51" r="2.5" fill="#6b7280"/>
  <!-- Home Indicator Bar -->
  <rect x="270" y="352" width="60" height="3" rx="1.5" fill="#ffffff" opacity="0.6"/>
  <text x="300" y="420" font-family="system-ui, -apple-system, sans-serif" font-size="13" font-weight="700" fill="#374151" text-anchor="middle" letter-spacing="1.5">APPLE iPAD • PORTABLE RETINA DISPLAY</text>
</svg>`,
};

for (const [filename, content] of Object.entries(svgs)) {
  fs.writeFileSync(path.join('public/product-images', filename), content.trim(), 'utf8');
  console.log(`Created public/product-images/${filename}`);
}
