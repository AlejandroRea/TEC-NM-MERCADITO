const fs = require('fs');
const path = require('path');

const outputDir = path.join(__dirname, 'frontend', 'assets', 'products');
if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

// Logo TecNM simplificado vectorizado para mockups
const tecnmEmblemSvg = `
  <g transform="translate(250, 160) scale(0.85)">
    <!-- Engranaje institucional exterior -->
    <circle cx="0" cy="0" r="48" fill="none" stroke="currentColor" stroke-width="8" stroke-dasharray="14 10" />
    <circle cx="0" cy="0" r="38" fill="none" stroke="currentColor" stroke-width="4" />
    <!-- Antorcha y libro central -->
    <path d="M-15,10 Q0,-5 15,10 Q0,5 -15,10 Z" fill="currentColor" opacity="0.9"/>
    <path d="M-4,5 L-4,-20 L4,-20 L4,5 Z" fill="currentColor"/>
    <path d="M-6,-20 Q0,-38 6,-20 Q0,-25 -6,-20 Z" fill="#F59E0B"/>
    <!-- Leyenda circular -->
    <text y="68" font-family="'Segoe UI', Roboto, sans-serif" font-size="14" font-weight="900" text-anchor="middle" fill="currentColor" letter-spacing="3">TECNM</text>
  </g>
`;

const products = [
  // 1. INF
  { file: 'inf-sudadera.svg', type: 'hoodie', name: 'HOODIE CYAN TECH', carrera: 'INGENIERÍA INFORMÁTICA', color: '#0F172A', accent: '#0284C7', text: '#38BDF8' },
  { file: 'inf-playera.svg', type: 'tshirt', name: 'DEV BINARY MATRIX', carrera: 'INGENIERÍA INFORMÁTICA', color: '#1E293B', accent: '#0EA5E9', text: '#7DD3FC' },
  { file: 'inf-termo.svg', type: 'thermo', name: 'SMART DIGITAL LED 500ML', carrera: 'INGENIERÍA INFORMÁTICA', color: '#0369A1', accent: '#38BDF8', text: '#E0F2FE' },
  { file: 'inf-mochila.svg', type: 'backpack', name: 'TECH BACKPACK 15.6"', carrera: 'INGENIERÍA INFORMÁTICA', color: '#0F172A', accent: '#0284C7', text: '#BAE6FD' },
  { file: 'inf-lapicero.svg', type: 'pen', name: 'SET PLUMAS ALUMINIO', carrera: 'INGENIERÍA INFORMÁTICA', color: '#1E293B', accent: '#38BDF8', text: '#FFFFFF' },
  { file: 'inf-mousepad.svg', type: 'mousepad', name: 'DESKMAT DEV EDITION', carrera: 'INGENIERÍA INFORMÁTICA', color: '#090D16', accent: '#0284C7', text: '#38BDF8' },

  // 2. ISC
  { file: 'isc-sudadera.svg', type: 'hoodie', name: 'HACKER PRO FULL ZIP', carrera: 'ING. SISTEMAS COMPUTACIONALES', color: '#172554', accent: '#3B82F6', text: '#93C5FD' },
  { file: 'isc-playera.svg', type: 'tshirt', name: 'FULLSTACK ARCHITECT', carrera: 'ING. SISTEMAS COMPUTACIONALES', color: '#1E1B4B', accent: '#2563EB', text: '#BFDBFE' },
  { file: 'isc-termo.svg', type: 'thermo', name: 'KERNEL TUMBLER 20OZ', carrera: 'ING. SISTEMAS COMPUTACIONALES', color: '#1D4ED8', accent: '#60A5FA', text: '#EFF6FF' },
  { file: 'isc-mochila.svg', type: 'backpack', name: 'URBAN SERVER 17"', carrera: 'ING. SISTEMAS COMPUTACIONALES', color: '#0B1329', accent: '#2563EB', text: '#93C5FD' },
  { file: 'isc-lapicero.svg', type: 'pen', name: 'STYLUS PEN 3 EN 1', carrera: 'ING. SISTEMAS COMPUTACIONALES', color: '#1E3A8A', accent: '#60A5FA', text: '#FFFFFF' },
  { file: 'isc-libreta.svg', type: 'notebook', name: 'SMART CLOUD NOTEBOOK', carrera: 'ING. SISTEMAS COMPUTACIONALES', color: '#172554', accent: '#3B82F6', text: '#DBEAFE' },

  // 3. IAS
  { file: 'ias-sudadera.svg', type: 'hoodie', name: 'AGROTECH FIELD HOODIE', carrera: 'INNOVACIÓN AGRÍCOLA SUSTENTABLE', color: '#14532D', accent: '#22C55E', text: '#86EFAC' },
  { file: 'ias-playera.svg', type: 'polo', name: 'POLO SOLAR UV UPF 50+', carrera: 'INNOVACIÓN AGRÍCOLA SUSTENTABLE', color: '#166534', accent: '#4ADE80', text: '#DCFCE7' },
  { file: 'ias-termo.svg', type: 'thermo', name: 'ECOLIFE BOTTLE 1L', carrera: 'INNOVACIÓN AGRÍCOLA SUSTENTABLE', color: '#15803D', accent: '#86EFAC', text: '#F0FDF4' },
  { file: 'ias-mochila.svg', type: 'backpack', name: 'CAMPO & BOTÁNICA PACK', carrera: 'INNOVACIÓN AGRÍCOLA SUSTENTABLE', color: '#1C3826', accent: '#22C55E', text: '#BBF7D0' },
  { file: 'ias-lapicero.svg', type: 'pen', name: 'PACK FIBRA DE TRIGO', carrera: 'INNOVACIÓN AGRÍCOLA SUSTENTABLE', color: '#166534', accent: '#4ADE80', text: '#FFFFFF' },
  { file: 'ias-sombrero.svg', type: 'hat', name: 'SOMBRERO TÉCNICO AGRO', carrera: 'INNOVACIÓN AGRÍCOLA SUSTENTABLE', color: '#27382B', accent: '#22C55E', text: '#86EFAC' },

  // 4. IND
  { file: 'ind-sudadera.svg', type: 'hoodie', name: 'SIX SIGMA HEAVY COTTON', carrera: 'INGENIERÍA INDUSTRIAL', color: '#334155', accent: '#EA580C', text: '#FDBA74' },
  { file: 'ind-playera.svg', type: 'tshirt', name: 'LEAN & MANUFACTURING', carrera: 'INGENIERÍA INDUSTRIAL', color: '#1E293B', accent: '#F97316', text: '#FFEDD5' },
  { file: 'ind-termo.svg', type: 'thermo', name: 'TITAN THERMAL FLASK 750ML', carrera: 'INGENIERÍA INDUSTRIAL', color: '#C2410C', accent: '#FDBA74', text: '#FFF7ED' },
  { file: 'ind-mochila.svg', type: 'backpack', name: 'MOLLE MODULAR HEAVY DUTY', carrera: 'INGENIERÍA INDUSTRIAL', color: '#1E232A', accent: '#EA580C', text: '#FED7AA' },
  { file: 'ind-lapicero.svg', type: 'pen', name: 'ROLLERBALL TITÁN ZINC', carrera: 'INGENIERÍA INDUSTRIAL', color: '#475569', accent: '#FB923C', text: '#FFFFFF' },
  { file: 'ind-flexometro.svg', type: 'tool', name: 'FLEXÓMETRO BIMATERIAL 5M', carrera: 'INGENIERÍA INDUSTRIAL', color: '#EA580C', accent: '#0F172A', text: '#FFFFFF' },

  // 5. IGE
  { file: 'ige-sudadera.svg', type: 'hoodie', name: 'NAVY BLUE EXECUTIVE', carrera: 'GESTIÓN EMPRESARIAL', color: '#1E1B4B', accent: '#A855F7', text: '#E9D5FF' },
  { file: 'ige-playera.svg', type: 'polo', name: 'POLO PIQUÉ LIDERAZGO', carrera: 'GESTIÓN EMPRESARIAL', color: '#312E81', accent: '#C084FC', text: '#F3E8FF' },
  { file: 'ige-termo.svg', type: 'thermo', name: 'MATTE BLACK BUSINESS 600ML', carrera: 'GESTIÓN EMPRESARIAL', color: '#18181B', accent: '#E4E4E7', text: '#FAF5FF' },
  { file: 'ige-mochila.svg', type: 'briefcase', name: 'SLIM EXECUTIVE PORTFOLIO', carrera: 'GESTIÓN EMPRESARIAL', color: '#1C1917', accent: '#9333EA', text: '#E9D5FF' },
  { file: 'ige-lapicero.svg', type: 'pen', name: 'PARKER STYLE GOLD LINE', carrera: 'GESTIÓN EMPRESARIAL', color: '#27272A', accent: '#F59E0B', text: '#FDE68A' },
  { file: 'ige-agenda.svg', type: 'notebook', name: 'AGENDA EJECUTIVA PERPETUA', carrera: 'GESTIÓN EMPRESARIAL', color: '#1E1B4B', accent: '#A855F7', text: '#F3E8FF' }
];

function generateProductSvg(p) {
  let silhouette = '';
  
  if (p.type === 'hoodie') {
    silhouette = `
      <!-- Capucha -->
      <path d="M190,110 C190,70 310,70 310,110 Z" fill="${p.accent}" opacity="0.3" />
      <path d="M210,115 C210,85 290,85 290,115 Z" fill="${p.color}" />
      <!-- Cuerpo Sudadera -->
      <path d="M165,115 L120,190 L150,210 L175,175 L175,370 L325,370 L325,175 L350,210 L380,190 L335,115 C305,125 195,125 165,115 Z" fill="${p.color}" stroke="${p.accent}" stroke-width="4" filter="drop-shadow(0 15px 25px rgba(0,0,0,0.5))" />
      <!-- Bolsillo canguro -->
      <path d="M200,280 L300,280 L290,345 L210,345 Z" fill="${p.accent}" opacity="0.25" stroke="${p.accent}" stroke-width="2" />
      <!-- Agujetas capucha -->
      <line x1="235" y1="125" x2="235" y2="180" stroke="#E2E8F0" stroke-width="4" stroke-linecap="round"/>
      <line x1="265" y1="125" x2="265" y2="180" stroke="#E2E8F0" stroke-width="4" stroke-linecap="round"/>
    `;
  } else if (p.type === 'tshirt' || p.type === 'polo') {
    silhouette = `
      <!-- Playera / Polo -->
      <path d="M170,120 L115,180 L155,210 L180,175 L180,380 L320,380 L320,175 L345,210 L385,180 L330,120 C300,140 200,140 170,120 Z" fill="${p.color}" stroke="${p.accent}" stroke-width="4" filter="drop-shadow(0 15px 25px rgba(0,0,0,0.5))" />
      ${p.type === 'polo' ? `
        <path d="M220,128 L250,165 L280,128 Z" fill="${p.accent}" opacity="0.4"/>
        <line x1="250" y1="165" x2="250" y2="210" stroke="${p.accent}" stroke-width="3"/>
        <circle cx="250" cy="180" r="3" fill="#FFF"/>
        <circle cx="250" cy="195" r="3" fill="#FFF"/>
      ` : `
        <path d="M210,125 C230,150 270,150 290,125 Z" fill="#0F172A" opacity="0.5"/>
      `}
    `;
  } else if (p.type === 'thermo') {
    silhouette = `
      <!-- Termo Metálico -->
      <rect x="195" y="90" width="110" height="35" rx="10" fill="#334155" stroke="${p.accent}" stroke-width="3"/>
      <rect x="205" y="125" width="90" height="20" rx="4" fill="${p.accent}"/>
      <rect x="185" y="145" width="130" height="235" rx="28" fill="${p.color}" stroke="${p.accent}" stroke-width="5" filter="drop-shadow(0 15px 30px rgba(0,0,0,0.5))"/>
      <!-- Brillo metálico -->
      <path d="M205,155 L220,155 L220,370 L205,370 Z" fill="#FFFFFF" opacity="0.15"/>
      <!-- Pantalla táctil digital si aplica -->
      <circle cx="250" cy="107" r="12" fill="#000" stroke="${p.accent}" stroke-width="2"/>
      <text x="250" y="111" font-family="monospace" font-size="9" fill="${p.accent}" font-weight="bold" text-anchor="middle">24°C</text>
    `;
  } else if (p.type === 'backpack' || p.type === 'briefcase') {
    silhouette = `
      <!-- Asa superior -->
      <path d="M210,120 C210,90 290,90 290,120" fill="none" stroke="${p.accent}" stroke-width="8" stroke-linecap="round"/>
      <!-- Cuerpo Mochila -->
      <rect x="160" y="120" width="180" height="260" rx="36" fill="${p.color}" stroke="${p.accent}" stroke-width="4" filter="drop-shadow(0 20px 30px rgba(0,0,0,0.6))"/>
      <!-- Compartimento exterior -->
      <rect x="185" y="220" width="130" height="135" rx="18" fill="${p.accent}" opacity="0.2" stroke="${p.accent}" stroke-width="3"/>
      <!-- Cierres -->
      <line x1="195" y1="210" x2="305" y2="210" stroke="#94A3B8" stroke-width="4" stroke-dasharray="8 4"/>
      <line x1="200" y1="235" x2="300" y2="235" stroke="#94A3B8" stroke-width="3" stroke-dasharray="6 3"/>
    `;
  } else if (p.type === 'pen') {
    silhouette = `
      <!-- Estuche y Bolígrafo -->
      <rect x="150" y="110" width="200" height="270" rx="20" fill="#0F172A" stroke="${p.accent}" stroke-width="3" filter="drop-shadow(0 15px 30px rgba(0,0,0,0.5))"/>
      <rect x="170" y="130" width="160" height="230" rx="10" fill="#1E293B"/>
      <!-- Pluma 1 -->
      <rect x="215" y="150" width="20" height="190" rx="8" fill="${p.accent}"/>
      <polygon points="215,340 235,340 225,360" fill="#E2E8F0"/>
      <rect x="222" y="160" width="6" height="50" fill="#F8FAFC"/>
      <!-- Pluma 2 -->
      <rect x="265" y="150" width="20" height="190" rx="8" fill="${p.color}" stroke="${p.accent}" stroke-width="2"/>
      <polygon points="265,340 285,340 275,360" fill="#E2E8F0"/>
      <rect x="272" y="160" width="6" height="50" fill="${p.accent}"/>
    `;
  } else if (p.type === 'notebook') {
    silhouette = `
      <!-- Libreta / Agenda -->
      <rect x="165" y="100" width="170" height="280" rx="16" fill="${p.color}" stroke="${p.accent}" stroke-width="4" filter="drop-shadow(0 20px 30px rgba(0,0,0,0.6))"/>
      <!-- Lomo y banda elástica -->
      <rect x="165" y="100" width="24" height="280" rx="8" fill="${p.accent}" opacity="0.4"/>
      <rect x="305" y="100" width="14" height="280" fill="${p.accent}" opacity="0.8"/>
    `;
  } else if (p.type === 'mousepad') {
    silhouette = `
      <!-- Mousepad XXL -->
      <rect x="110" y="140" width="280" height="190" rx="20" fill="${p.color}" stroke="${p.accent}" stroke-width="6" filter="drop-shadow(0 15px 35px rgba(0,0,0,0.7))"/>
      <rect x="125" y="155" width="250" height="160" rx="12" fill="none" stroke="${p.accent}" stroke-width="2" stroke-dasharray="10 5" opacity="0.6"/>
    `;
  } else if (p.type === 'hat') {
    silhouette = `
      <!-- Ala ancha -->
      <ellipse cx="250" cy="270" rx="140" ry="60" fill="${p.color}" stroke="${p.accent}" stroke-width="4" filter="drop-shadow(0 20px 30px rgba(0,0,0,0.6))"/>
      <!-- Corona del sombrero -->
      <path d="M180,260 C180,150 320,150 320,260 Z" fill="${p.color}" stroke="${p.accent}" stroke-width="4"/>
      <!-- Listón distintivo -->
      <path d="M182,240 Q250,260 318,240 L318,255 Q250,275 182,255 Z" fill="${p.accent}"/>
    `;
  } else {
    // Flexometro o herramienta
    silhouette = `
      <!-- Flexómetro redondo -->
      <circle cx="250" cy="240" r="100" fill="${p.color}" stroke="#0F172A" stroke-width="12" filter="drop-shadow(0 20px 30px rgba(0,0,0,0.6))"/>
      <circle cx="250" cy="240" r="70" fill="#0F172A"/>
      <!-- Cinta que sale -->
      <rect x="310" y="270" width="55" height="26" fill="#FACC15" stroke="#000" stroke-width="2"/>
      <line x1="330" y1="270" x2="330" y2="286" stroke="#000" stroke-width="2"/>
      <line x1="345" y1="270" x2="345" y2="296" stroke="#000" stroke-width="2"/>
    `;
  }

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 500" width="500" height="500">
  <defs>
    <radialGradient id="bgGrad" cx="50%" cy="35%" r="65%">
      <stop offset="0%" stop-color="#1E293B"/>
      <stop offset="100%" stop-color="#090D16"/>
    </radialGradient>
    <linearGradient id="badgeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${p.accent}"/>
      <stop offset="100%" stop-color="${p.color}"/>
    </linearGradient>
  </defs>

  <!-- Fondo de estudio fotográfico profesional -->
  <rect width="500" height="500" fill="url(#bgGrad)"/>
  
  <!-- Patrón de rejilla sutil institucional -->
  <g opacity="0.04" stroke="#FFF" stroke-width="1">
    <line x1="0" y1="100" x2="500" y2="100"/>
    <line x1="0" y1="200" x2="500" y2="200"/>
    <line x1="0" y1="300" x2="500" y2="300"/>
    <line x1="0" y1="400" x2="500" y2="400"/>
    <line x1="100" y1="0" x2="100" y2="500"/>
    <line x1="200" y1="0" x2="200" y2="500"/>
    <line x1="300" y1="0" x2="300" y2="500"/>
    <line x1="400" y1="0" x2="400" y2="500"/>
  </g>

  <!-- Base / Sombra de mesa -->
  <ellipse cx="250" cy="430" rx="180" ry="22" fill="#000000" opacity="0.5" filter="blur(10px)"/>

  <!-- Modelo del Producto -->
  <g>
    ${silhouette}
  </g>

  <!-- Insignia TecNM y Carrera centrada sobre el producto -->
  <g fill="${p.text}">
    ${tecnmEmblemSvg}
  </g>

  <!-- Etiquetas comerciales profesionales superior e inferior -->
  <!-- Badge de carrera superior -->
  <rect x="25" y="25" width="450" height="36" rx="8" fill="rgba(15, 23, 42, 0.85)" stroke="${p.accent}" stroke-width="1.5" />
  <circle cx="45" cy="43" r="6" fill="${p.accent}"/>
  <text x="62" y="48" font-family="'Segoe UI', Roboto, sans-serif" font-size="12" font-weight="800" fill="${p.text}" letter-spacing="1.5">${p.carrera}</text>
  
  <!-- Etiqueta de precio institucional oficial -->
  <g transform="translate(390, 30)">
    <rect x="-10" y="0" width="85" height="26" rx="6" fill="${p.accent}"/>
    <text x="32" y="18" font-family="'Segoe UI', Roboto, sans-serif" font-size="13" font-weight="900" fill="#FFFFFF" text-anchor="middle">$1.00 MXN</text>
  </g>

  <!-- Barra de pie con nombre comercial del producto -->
  <rect x="25" y="440" width="450" height="38" rx="8" fill="rgba(15, 23, 42, 0.9)" stroke="rgba(255,255,255,0.1)" stroke-width="1"/>
  <text x="45" y="464" font-family="'Segoe UI', Roboto, sans-serif" font-size="14" font-weight="bold" fill="#F8FAFC">${p.name}</text>
  <text x="455" y="464" font-family="'Segoe UI', Roboto, sans-serif" font-size="11" font-weight="bold" fill="${p.accent}" text-anchor="end">TECNM STORE OFICIAL</text>
</svg>
`;
}

// Generar cada uno de los 30 archivos SVG y sus contrapartes en formato imagen
let count = 0;
for (const p of products) {
  const svgContent = generateProductSvg(p);
  const svgFilename = p.file;
  const pngEquivalent = p.file.replace('.svg', '.png');

  // Guardamos como SVG
  fs.writeFileSync(path.join(outputDir, svgFilename), svgContent, 'utf8');
  // También guardamos una copia con extensión .png (como SVG plano) para satisfacer de inmediato la ruta configurada en la BD
  fs.writeFileSync(path.join(outputDir, pngEquivalent), svgContent, 'utf8');
  count++;
}

console.log(`✔ Se generaron con éxito los ${count} mockups visuales en: ${outputDir}`);
