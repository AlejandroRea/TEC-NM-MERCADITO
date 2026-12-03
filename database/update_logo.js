const fs = require('fs');
const path = require('path');

const pngPath = path.join(__dirname, '..', 'frontend', 'assets', 'logo', 'tecnm_oficial.png');
const pngBase64 = fs.readFileSync(pngPath).toString('base64');

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 520 120" width="520" height="120">
  <!-- Escudo Oficial TecNM -->
  <image href="data:image/png;base64,${pngBase64}" x="10" y="10" width="110" height="100" preserveAspectRatio="xMidYMid meet"/>
  
  <!-- Tipografía Oficial TecNM STORE -->
  <text x="135" y="55" font-family="'Montserrat', 'Segoe UI', sans-serif" font-size="34" font-weight="900" fill="#1B396A" letter-spacing="1.5">TECNM</text>
  <text x="285" y="55" font-family="'Montserrat', 'Segoe UI', sans-serif" font-size="34" font-weight="900" fill="#0284C7" letter-spacing="1.5">STORE</text>

  <!-- Leyenda Institucional -->
  <text x="137" y="78" font-family="'Montserrat', 'Segoe UI', sans-serif" font-size="11.5" font-weight="700" fill="#475569" letter-spacing="1.5">TECNOLÓGICO NACIONAL DE MÉXICO</text>
  <text x="137" y="98" font-family="'Montserrat', 'Segoe UI', sans-serif" font-size="10.5" font-weight="600" fill="#0284C7" letter-spacing="1">TIENDA VIRTUAL OFICIAL DE ARTÍCULOS Y SOUVENIRS</text>
</svg>`;

const outputPath = path.join(__dirname, '..', 'frontend', 'assets', 'logo', 'tecnm-logo.svg');
fs.writeFileSync(outputPath, svg, 'utf8');
console.log('✔ Logo tecnm-logo.svg actualizado con escudo oficial de alta fidelidad.');
