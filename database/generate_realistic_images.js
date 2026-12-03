const fs = require('fs');
const path = require('path');

const outputDir = path.join(__dirname, '..', 'frontend', 'assets', 'products');
if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

// Cargar el logotipo oficial descargado en Base64
const logoOfficialPath = path.join(__dirname, '..', 'frontend', 'assets', 'logo', 'tecnm_oficial.png');
const logoBase64 = fs.existsSync(logoOfficialPath) 
  ? `data:image/png;base64,${fs.readFileSync(logoOfficialPath).toString('base64')}`
  : '';

const products = [
  // --- INGENIERÍA INFORMÁTICA ---
  {
    file: 'inf-sudadera',
    category: 'Sudadera Oficial',
    title: 'HOODIE CYAN TECH IT',
    carrera: 'INGENIERÍA INFORMÁTICA',
    color1: '#0F172A', color2: '#0284C7', text: '#38BDF8',
    itemType: 'hoodie',
    features: ['100% Algodón Afelpado', 'Capucha Ergonómica', 'Bordado Oficial TecNM']
  },
  {
    file: 'inf-playera',
    category: 'Playera Dry-Fit',
    title: 'BINARY DEV MATRIX IT',
    carrera: 'INGENIERÍA INFORMÁTICA',
    color1: '#1E293B', color2: '#0EA5E9', text: '#7DD3FC',
    itemType: 'tshirt',
    features: ['Tela Transpirable', 'Patrón Matrix Código', 'Secado Rápido']
  },
  {
    file: 'inf-termo',
    category: 'Termo Inteligente',
    title: 'CODE & COFFEE SMART 500ML',
    carrera: 'INGENIERÍA INFORMÁTICA',
    color1: '#0369A1', color2: '#38BDF8', text: '#E0F2FE',
    itemType: 'thermo',
    features: ['Sensor Táctil LED', 'Acero Inox 304', 'Doble Capa Aislante']
  },
  {
    file: 'inf-mochila',
    category: 'Mochila Antirrobo',
    title: 'TECH BACKPACK 15.6" IT',
    carrera: 'INGENIERÍA INFORMÁTICA',
    color1: '#0F172A', color2: '#0284C7', text: '#BAE6FD',
    itemType: 'backpack',
    features: ['Puerto USB Externo', 'Compartimento Laptop', 'Cierres Ocultos TSA']
  },
  {
    file: 'inf-lapicero',
    category: 'Set Ejecutivo',
    title: 'PLUMAS PRECISIÓN ALUMINIO',
    carrera: 'INGENIERÍA INFORMÁTICA',
    color1: '#1E293B', color2: '#38BDF8', text: '#FFFFFF',
    itemType: 'pen',
    features: ['Aluminio Anodizado', 'Tinta Gel 0.5mm', 'Estuche Rígido TecNM']
  },
  {
    file: 'inf-mousepad',
    category: 'Accesorio Gamer / Dev',
    title: 'DESKMAT XXL DEV EDITION',
    carrera: 'INGENIERÍA INFORMÁTICA',
    color1: '#090D16', color2: '#0284C7', text: '#38BDF8',
    itemType: 'mousepad',
    features: ['90x40 cm', 'Base de Caucho Antideslizante', 'Bordes Reforzados']
  },

  // --- INGENIERÍA EN SISTEMAS COMPUTACIONALES ---
  {
    file: 'isc-sudadera',
    category: 'Sudadera Oficial',
    title: 'HACKER PRO FULL ZIP ISC',
    carrera: 'ING. SISTEMAS COMPUTACIONALES',
    color1: '#172554', color2: '#3B82F6', text: '#93C5FD',
    itemType: 'hoodie',
    features: ['Cierre Completo YKK', 'Interior Térmico Polar', 'Escudo Bordado ISC']
  },
  {
    file: 'isc-playera',
    category: 'Playera Algodón Peinado',
    title: 'FULLSTACK ARCHITECT ISC',
    carrera: 'ING. SISTEMAS COMPUTACIONALES',
    color1: '#1E1B4B', color2: '#2563EB', text: '#BFDBFE',
    itemType: 'tshirt',
    features: ['Algodón 200g', 'Corte Confort', 'Serigrafía Tacto Cero']
  },
  {
    file: 'isc-termo',
    category: 'Vaso Térmico',
    title: 'KERNEL TUMBLER 20OZ ISC',
    carrera: 'ING. SISTEMAS COMPUTACIONALES',
    color1: '#1D4ED8', color2: '#60A5FA', text: '#EFF6FF',
    itemType: 'thermo',
    features: ['20oz / 600ml', 'Tapa Hermética Antifugas', 'Grabado Láser de Precisión']
  },
  {
    file: 'isc-mochila',
    category: 'Mochila Portátil',
    title: 'URBAN SERVER 17" ISC',
    carrera: 'ING. SISTEMAS COMPUTACIONALES',
    color1: '#0B1329', color2: '#2563EB', text: '#93C5FD',
    itemType: 'backpack',
    features: ['Capacidad 32 Litros', 'Bolsillo Antirrobo', 'Espaldera Ergonómica']
  },
  {
    file: 'isc-lapicero',
    category: 'Bolígrafo Multifunción',
    title: 'STYLUS PEN 3 EN 1 ISC',
    carrera: 'ING. SISTEMAS COMPUTACIONALES',
    color1: '#1E3A8A', color2: '#60A5FA', text: '#FFFFFF',
    itemType: 'pen',
    features: ['Puntero Capacitivo Tablet', 'Luz LED Guía', 'Tinta Alemana Fluida']
  },
  {
    file: 'isc-libreta',
    category: 'Cuaderno Inteligente',
    title: 'SMART CLOUD NOTEBOOK ISC',
    carrera: 'ING. SISTEMAS COMPUTACIONALES',
    color1: '#172554', color2: '#3B82F6', text: '#DBEAFE',
    itemType: 'notebook',
    features: ['Hojas Sintéticas Reutilizables', 'Sincronización en Nube', 'Borrado con Calor']
  },

  // --- INGENIERÍA EN INNOVACIÓN AGRÍCOLA SUSTENTABLE ---
  {
    file: 'ias-sudadera',
    category: 'Sudadera Campo',
    title: 'AGROTECH FIELD HOODIE',
    carrera: 'INNOVACIÓN AGRÍCOLA SUSTENTABLE',
    color1: '#14532D', color2: '#22C55E', text: '#86EFAC',
    itemType: 'hoodie',
    features: ['Algodón Repelente al Polvo', 'Refuerzo en Codos', 'Insignia Botánica TecNM']
  },
  {
    file: 'ias-playera',
    category: 'Camisa Polo UV',
    title: 'POLO SOLAR UV UPF 50+ AGRO',
    carrera: 'INNOVACIÓN AGRÍCOLA SUSTENTABLE',
    color1: '#166534', color2: '#4ADE80', text: '#DCFCE7',
    itemType: 'polo',
    features: ['Protección Solar UPF 50+', 'Cuello Reforzado', 'Bordado Institucional']
  },
  {
    file: 'ias-termo',
    category: 'Botella de Hidratación',
    title: 'ECOLIFE BOTTLE 1L AGRO',
    carrera: 'INNOVACIÓN AGRÍCOLA SUSTENTABLE',
    color1: '#15803D', color2: '#86EFAC', text: '#F0FDF4',
    itemType: 'thermo',
    features: ['1000ml de Capacidad', 'Libre de BPA 100%', 'Asa de Agarre Rápido']
  },
  {
    file: 'ias-mochila',
    category: 'Mochila de Campo',
    title: 'CAMPO & BOTÁNICA PACK',
    carrera: 'INNOVACIÓN AGRÍCOLA SUSTENTABLE',
    color1: '#1C3826', color2: '#22C55E', text: '#BBF7D0',
    itemType: 'backpack',
    features: ['Lona Impermeable', 'Base Antilodo Resistente', 'Arnés de Pecho']
  },
  {
    file: 'ias-lapicero',
    category: 'Bolígrafo Ecológico',
    title: 'PACK FIBRA DE TRIGO AGRO',
    carrera: 'INNOVACIÓN AGRÍCOLA SUSTENTABLE',
    color1: '#166534', color2: '#4ADE80', text: '#FFFFFF',
    itemType: 'pen',
    features: ['Cuerpo Biodegradable', 'Tintas Base Agua', 'Caja de Cartón Reciclado']
  },
  {
    file: 'ias-sombrero',
    category: 'Sombrero Técnico',
    title: 'SOMBRERO EXPLORADOR AGRO',
    carrera: 'INNOVACIÓN AGRÍCOLA SUSTENTABLE',
    color1: '#27382B', color2: '#22C55E', text: '#86EFAC',
    itemType: 'hat',
    features: ['Ala Ancha 360°', 'Cordón Cortaviento Ajustable', 'Emblema Bordado']
  },

  // --- INGENIERÍA INDUSTRIAL ---
  {
    file: 'ind-sudadera',
    category: 'Sudadera Trabajo Pesado',
    title: 'SIX SIGMA HEAVY COTTON IND',
    carrera: 'INGENIERÍA INDUSTRIAL',
    color1: '#334155', color2: '#EA580C', text: '#FDBA74',
    itemType: 'hoodie',
    features: ['Alto Gramaje 350g', 'Costuras Dobles Industriales', 'Logo Six Sigma & TecNM']
  },
  {
    file: 'ind-playera',
    category: 'Playera Técnica',
    title: 'LEAN & MANUFACTURING IND',
    carrera: 'INGENIERÍA INDUSTRIAL',
    color1: '#1E293B', color2: '#F97316', text: '#FFEDD5',
    itemType: 'tshirt',
    features: ['Corte Ergonómico', 'Resistente a Lavados Industriales', 'Diseño Minimalista']
  },
  {
    file: 'ind-termo',
    category: 'Termo Titanio',
    title: 'LEAN SERIES FLASK 750ML',
    carrera: 'INGENIERÍA INDUSTRIAL',
    color1: '#C2410C', color2: '#FDBA74', text: '#FFF7ED',
    itemType: 'thermo',
    features: ['750ml / 25oz', 'Pared Doble al Vacío', 'Acabado Rough Antigolpes']
  },
  {
    file: 'ind-mochila',
    category: 'Mochila Balística',
    title: 'MOLLE MODULAR HEAVY DUTY',
    carrera: 'INGENIERÍA INDUSTRIAL',
    color1: '#1E232A', color2: '#EA580C', text: '#FED7AA',
    itemType: 'backpack',
    features: ['Nylon Balístico 1000D', 'Sistema Molle Táctico', 'Soporta EPP y Calzado']
  },
  {
    file: 'ind-lapicero',
    category: 'Rollerball de Precisión',
    title: 'ROLLERBALL TITÁN ZINC IND',
    carrera: 'INGENIERÍA INDUSTRIAL',
    color1: '#475569', color2: '#FB923C', text: '#FFFFFF',
    itemType: 'pen',
    features: ['Aleación de Zinc Sólido', 'Cartucho Recargable', 'Clip Extra Fuerte']
  },
  {
    file: 'ind-flexometro',
    category: 'Herramienta de Medición',
    title: 'FLEXÓMETRO BIMATERIAL 5M IND',
    carrera: 'INGENIERÍA INDUSTRIAL',
    color1: '#EA580C', color2: '#0F172A', text: '#FFFFFF',
    itemType: 'tool',
    features: ['Cinta Ancha 25mm con Freno', 'Carcasa Resistente a Caídas', 'Insignia TecNM']
  },

  // --- INGENIERÍA EN GESTIÓN EMPRESARIAL ---
  {
    file: 'ige-sudadera',
    category: 'Sudadera Ejecutiva',
    title: 'NAVY BLUE EXECUTIVE IGE',
    carrera: 'GESTIÓN EMPRESARIAL',
    color1: '#1E1B4B', color2: '#A855F7', text: '#E9D5FF',
    itemType: 'hoodie',
    features: ['Corte Slim Moderno', 'Detalles en Hilo Dorado', 'Bordado Fine Line TecNM']
  },
  {
    file: 'ige-playera',
    category: 'Polo Piqué Premium',
    title: 'POLO PIQUÉ LIDERAZGO IGE',
    carrera: 'GESTIÓN EMPRESARIAL',
    color1: '#312E81', color2: '#C084FC', text: '#F3E8FF',
    itemType: 'polo',
    features: ['Algodón Piqué Suave', 'Botones Nacarados Grabados', 'Elegancia y Confort']
  },
  {
    file: 'ige-termo',
    category: 'Vaso Ejecutivo',
    title: 'MATTE BLACK BUSINESS 600ML',
    carrera: 'GESTIÓN EMPRESARIAL',
    color1: '#18181B', color2: '#E4E4E7', text: '#FAF5FF',
    itemType: 'thermo',
    features: ['Acabado Negro Mate Soft-Touch', 'Base Silenciosa Antiderrape', 'Tapa Slide Lock']
  },
  {
    file: 'ige-mochila',
    category: 'Maletín / Mochila Slim',
    title: 'SLIM EXECUTIVE PORTFOLIO',
    carrera: 'GESTIÓN EMPRESARIAL',
    color1: '#1C1917', color2: '#9333EA', text: '#E9D5FF',
    itemType: 'briefcase',
    features: ['Convertible a Maletín', 'Organizador de Documentos', 'Herrajes Metálicos']
  },
  {
    file: 'ige-lapicero',
    category: 'Bolígrafo de Firma',
    title: 'PARKER STYLE GOLD LINE IGE',
    carrera: 'GESTIÓN EMPRESARIAL',
    color1: '#27272A', color2: '#F59E0B', text: '#FDE68A',
    itemType: 'pen',
    features: ['Mecanismo de Giro Suave', 'Clip Dorado de 24K PVD', 'Estuche de Regalo']
  },
  {
    file: 'ige-agenda',
    category: 'Agenda Perpetua',
    title: 'AGENDA EJECUTIVA PIEL TECNM',
    carrera: 'GESTIÓN EMPRESARIAL',
    color1: '#1E1B4B', color2: '#A855F7', text: '#F3E8FF',
    itemType: 'notebook',
    features: ['Pasta Dura Piel Sintética', 'Hojas Marfil de 90g', 'Grabado Bajo Relieve']
  }
];

function generateRealisticMockup(p) {
  let silhouette = '';

  if (p.itemType === 'hoodie') {
    silhouette = `
      <!-- Sudadera realista -->
      <g filter="url(#shadow)">
        <!-- Capucha trasera -->
        <path d="M190,110 C190,65 310,65 310,110 Z" fill="${p.color2}" opacity="0.35"/>
        <path d="M205,115 C205,80 295,80 295,115 Z" fill="${p.color1}"/>
        <!-- Torso principal y mangas -->
        <path d="M165,115 L115,190 L145,210 L175,175 L175,370 L325,370 L325,175 L355,210 L385,190 L335,115 C300,130 200,130 165,115 Z" fill="${p.color1}" stroke="${p.color2}" stroke-width="4"/>
        <!-- Bolsillo canguro con sombras -->
        <path d="M195,275 L305,275 L295,350 L205,350 Z" fill="${p.color2}" opacity="0.2" stroke="${p.color2}" stroke-width="2"/>
        <!-- Agujetas ajustables con puntas metálicas -->
        <line x1="230" y1="125" x2="230" y2="185" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round"/>
        <rect x="227" y="185" width="6" height="12" rx="2" fill="${p.color2}"/>
        <line x1="270" y1="125" x2="270" y2="185" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round"/>
        <rect x="267" y="185" width="6" height="12" rx="2" fill="${p.color2}"/>
      </g>
    `;
  } else if (p.itemType === 'tshirt' || p.itemType === 'polo') {
    silhouette = `
      <g filter="url(#shadow)">
        <path d="M170,120 L115,180 L155,210 L180,175 L180,380 L320,380 L320,175 L345,210 L385,180 L330,120 C300,140 200,140 170,120 Z" fill="${p.color1}" stroke="${p.color2}" stroke-width="4"/>
        ${p.itemType === 'polo' ? `
          <path d="M220,126 L250,165 L280,126 Z" fill="${p.color2}" opacity="0.4"/>
          <line x1="250" y1="165" x2="250" y2="210" stroke="${p.color2}" stroke-width="3"/>
          <circle cx="250" cy="180" r="3.5" fill="#FFF"/>
          <circle cx="250" cy="195" r="3.5" fill="#FFF"/>
        ` : `
          <path d="M210,125 C230,150 270,150 290,125 Z" fill="#0B1329" opacity="0.5"/>
        `}
      </g>
    `;
  } else if (p.itemType === 'thermo') {
    silhouette = `
      <g filter="url(#shadow)">
        <!-- Tapa termo -->
        <rect x="195" y="85" width="110" height="35" rx="10" fill="#1E293B" stroke="${p.color2}" stroke-width="3"/>
        <rect x="205" y="120" width="90" height="20" rx="4" fill="${p.color2}"/>
        <!-- Cuerpo -->
        <rect x="185" y="140" width="130" height="245" rx="28" fill="${p.color1}" stroke="${p.color2}" stroke-width="5"/>
        <path d="M205,150 L220,150 L220,370 L205,370 Z" fill="#FFFFFF" opacity="0.2"/>
        <!-- Indicador de temperatura digital -->
        <circle cx="250" cy="102" r="14" fill="#000" stroke="${p.color2}" stroke-width="2"/>
        <text x="250" y="106" font-family="monospace" font-size="10" fill="${p.text}" font-weight="900" text-anchor="middle">24°C</text>
      </g>
    `;
  } else if (p.itemType === 'backpack' || p.itemType === 'briefcase') {
    silhouette = `
      <g filter="url(#shadow)">
        <!-- Asa superior -->
        <path d="M210,120 C210,85 290,85 290,120" fill="none" stroke="${p.color2}" stroke-width="8" stroke-linecap="round"/>
        <!-- Cuerpo de mochila -->
        <rect x="160" y="120" width="180" height="260" rx="36" fill="${p.color1}" stroke="${p.color2}" stroke-width="4"/>
        <rect x="185" y="215" width="130" height="140" rx="18" fill="${p.color2}" opacity="0.2" stroke="${p.color2}" stroke-width="3"/>
        <line x1="195" y1="205" x2="305" y2="205" stroke="#94A3B8" stroke-width="4" stroke-dasharray="8 4"/>
      </g>
    `;
  } else if (p.itemType === 'pen') {
    silhouette = `
      <g filter="url(#shadow)">
        <rect x="150" y="105" width="200" height="275" rx="20" fill="#0F172A" stroke="${p.color2}" stroke-width="3"/>
        <rect x="170" y="125" width="160" height="235" rx="10" fill="#1E293B"/>
        <rect x="215" y="145" width="20" height="195" rx="8" fill="${p.color2}"/>
        <polygon points="215,340 235,340 225,360" fill="#E2E8F0"/>
        <rect x="265" y="145" width="20" height="195" rx="8" fill="${p.color1}" stroke="${p.color2}" stroke-width="2"/>
        <polygon points="265,340 285,340 275,360" fill="#E2E8F0"/>
      </g>
    `;
  } else if (p.itemType === 'notebook') {
    silhouette = `
      <g filter="url(#shadow)">
        <rect x="165" y="95" width="170" height="290" rx="16" fill="${p.color1}" stroke="${p.color2}" stroke-width="4"/>
        <rect x="165" y="95" width="26" height="290" rx="8" fill="${p.color2}" opacity="0.4"/>
        <rect x="305" y="95" width="14" height="290" fill="${p.color2}" opacity="0.8"/>
      </g>
    `;
  } else if (p.itemType === 'mousepad') {
    silhouette = `
      <g filter="url(#shadow)">
        <rect x="110" y="140" width="280" height="190" rx="20" fill="${p.color1}" stroke="${p.color2}" stroke-width="6"/>
        <rect x="125" y="155" width="250" height="160" rx="12" fill="none" stroke="${p.color2}" stroke-width="2" stroke-dasharray="10 5" opacity="0.6"/>
      </g>
    `;
  } else if (p.itemType === 'hat') {
    silhouette = `
      <g filter="url(#shadow)">
        <ellipse cx="250" cy="275" rx="140" ry="60" fill="${p.color1}" stroke="${p.color2}" stroke-width="4"/>
        <path d="M180,265 C180,150 320,150 320,265 Z" fill="${p.color1}" stroke="${p.color2}" stroke-width="4"/>
        <path d="M182,245 Q250,265 318,245 L318,260 Q250,280 182,260 Z" fill="${p.color2}"/>
      </g>
    `;
  } else {
    // Flexometro
    silhouette = `
      <g filter="url(#shadow)">
        <circle cx="250" cy="240" r="100" fill="${p.color1}" stroke="#0F172A" stroke-width="12"/>
        <circle cx="250" cy="240" r="70" fill="#0F172A"/>
        <rect x="310" y="270" width="55" height="26" fill="#FACC15" stroke="#000" stroke-width="2"/>
      </g>
    `;
  }

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600" width="600" height="600">
  <defs>
    <radialGradient id="studioLighting" cx="50%" cy="30%" r="70%">
      <stop offset="0%" stop-color="#1E293B"/>
      <stop offset="60%" stop-color="#0F172A"/>
      <stop offset="100%" stop-color="#020617"/>
    </radialGradient>
    <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%">
      <feDropShadow dx="0" dy="18" stdDeviation="15" flood-color="#000000" flood-opacity="0.65"/>
    </filter>
  </defs>

  <!-- Fondo de estudio fotográfico -->
  <rect width="600" height="600" fill="url(#studioLighting)"/>

  <!-- Líneas sutiles de estudio de iluminación -->
  <g opacity="0.05" stroke="#FFFFFF" stroke-width="1.5">
    <circle cx="300" cy="300" r="260" fill="none"/>
    <circle cx="300" cy="300" r="220" fill="none" stroke-dasharray="14 10"/>
    <line x1="50" y1="50" x2="550" y2="550"/>
    <line x1="550" y1="50" x2="50" y2="550"/>
  </g>

  <!-- Pedestal con sombra de superficie -->
  <ellipse cx="300" cy="480" rx="200" ry="24" fill="#000000" opacity="0.6" filter="blur(8px)"/>

  <!-- Renderizado del Producto a escala -->
  <g transform="translate(50, 60) scale(1.0)">
    ${silhouette}
  </g>

  <!-- LOGO OFICIAL DEL TECNM INTEGRADO (CENTRO DEL ARTÍCULO) -->
  <g transform="translate(245, 230)">
    ${logoBase64 ? `
      <image href="${logoBase64}" x="-45" y="-30" width="90" height="60" opacity="0.95"/>
    ` : `
      <circle cx="0" cy="0" r="30" fill="none" stroke="${p.color2}" stroke-width="4"/>
      <text y="6" font-family="'Segoe UI', Roboto, sans-serif" font-size="12" font-weight="900" text-anchor="middle" fill="#FFFFFF">TECNM</text>
    `}
  </g>

  <!-- CABECERA SUPERIOR: IDENTIDAD INSTITUCIONAL -->
  <g transform="translate(30, 25)">
    <rect x="0" y="0" width="540" height="46" rx="10" fill="rgba(15, 23, 42, 0.9)" stroke="${p.color2}" stroke-width="1.5"/>
    <circle cx="25" cy="23" r="8" fill="${p.color2}"/>
    <text x="45" y="28" font-family="'Montserrat', sans-serif" font-size="13" font-weight="800" fill="#FFFFFF" letter-spacing="1">${p.carrera}</text>
    <!-- Badge Oficial Precio -->
    <rect x="420" y="8" width="110" height="30" rx="6" fill="${p.color2}"/>
    <text x="475" y="28" font-family="'Montserrat', sans-serif" font-size="14" font-weight="900" fill="#FFFFFF" text-anchor="middle">$5.00 MXN</text>
  </g>

  <!-- TARJETA INFERIOR: ESPECIFICACIONES COMERCIALES -->
  <g transform="translate(30, 505)">
    <rect x="0" y="0" width="540" height="70" rx="12" fill="rgba(15, 23, 42, 0.95)" stroke="rgba(255,255,255,0.12)" stroke-width="1.5"/>
    <text x="20" y="26" font-family="'Montserrat', sans-serif" font-size="11" font-weight="700" fill="${p.color2}" letter-spacing="1">${p.category.toUpperCase()}</text>
    <text x="20" y="48" font-family="'Montserrat', sans-serif" font-size="16" font-weight="800" fill="#FFFFFF">${p.title}</text>
    <text x="520" y="48" font-family="'Montserrat', sans-serif" font-size="11" font-weight="700" fill="#94A3B8" text-anchor="end">${p.features[0]}</text>
  </g>
</svg>
`;
}

// Regenerar los 30 productos con el nuevo diseño y logo oficial
let count = 0;
for (const p of products) {
  const content = generateRealisticMockup(p);
  fs.writeFileSync(path.join(outputDir, `${p.file}.svg`), content, 'utf8');
  fs.writeFileSync(path.join(outputDir, `${p.file}.png`), content, 'utf8');
  count++;
}

console.log(`🎉 ¡Se actualizaron con éxito los ${count} productos con mockups de alta calidad y logotipo oficial TecNM!`);
