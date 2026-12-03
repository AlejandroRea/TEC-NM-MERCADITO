/**
 * Lógica Principal del Frontend de TECNM STORE (Estilo E-Commerce + Barra de Anuncios)
 */
let allProducts = [];
let allCarreras = [];
let allCategorias = [];
let currentFilter = {
  carreraId: null,
  categoriaId: null,
  search: ''
};
let selectedProductForModal = null;
let currentModalQty = 1;
let currentModalSize = 'M';

// Anuncios aleatorios variados (tecnología, educación, gadgets, libros, café)
const RANDOM_ADS = [
  {
    tag: 'TECNOLOGÍA',
    icon: '💻',
    brand: 'Cyberpuerta México',
    text: 'Laptops, monitores y tarjetas gráficas con descuento adicional pagando por transferencia.',
    cta: 'Ver ofertas',
    url: 'https://www.cyberpuerta.mx/',
    bg: 'linear-gradient(90deg, #0F172A, #1E3A8A)'
  },
  {
    tag: 'EDUCACIÓN TECH',
    icon: '🚀',
    brand: 'Platzi Cursos Gratis',
    text: 'Aprende JavaScript, HTML, CSS e Inteligencia Artificial 100% gratis con certificado.',
    cta: 'Ir al curso',
    url: 'https://platzi.com/cursos/programacion-basica/',
    bg: 'linear-gradient(90deg, #064E3B, #047857)'
  },
  {
    tag: 'GADGETS',
    icon: '🎧',
    brand: 'Doto México',
    text: 'Audífonos inalámbricos, smartwatches y smartphones libres con envío rápido.',
    cta: 'Explorar',
    url: 'https://www.doto.com.mx/',
    bg: 'linear-gradient(90deg, #4C1D95, #7C3AED)'
  },
  {
    tag: 'HARDWARE GAMER',
    icon: '🎮',
    brand: 'Digitalife',
    text: 'Arma tu PC profesional o workstation de ingeniería con componentes en stock.',
    cta: 'Cotizar PC',
    url: 'https://www.digitalife.com.mx/',
    bg: 'linear-gradient(90deg, #7C2D12, #EA580C)'
  },
  {
    tag: 'CURSOS ONLINE',
    icon: '🎓',
    brand: 'Edutin Academy',
    text: 'Escuela de programación gratuita: Python, C y desarrollo web con acceso libre.',
    cta: 'Aprender hoy',
    url: 'https://edutin.com/',
    bg: 'linear-gradient(90deg, #1E1B4B, #312E81)'
  },
  {
    tag: 'OFERTAS FLASH',
    icon: '📦',
    brand: 'Amazon México',
    text: 'Ofertas del día en audífonos Sony/JBL, SSD NVMe y accesorios para estudiantes.',
    cta: 'Ver Prime',
    url: 'https://www.amazon.com.mx/',
    bg: 'linear-gradient(90deg, #111827, #374151)'
  },
  {
    tag: 'ENVÍOS FULL',
    icon: '⚡',
    brand: 'Mercado Libre',
    text: 'Tiendas oficiales Xiaomi, Samsung y papelería escolar con entregas en 24 horas.',
    cta: 'Visitar',
    url: 'https://www.mercadolibre.com.mx/',
    bg: 'linear-gradient(90deg, #1E293B, #0284C7)'
  },
  {
    tag: 'LECTURA & CAFÉ',
    icon: '☕',
    brand: 'Librerías Gandhi',
    text: 'Manuales de algoritmos, ingeniería y literatura técnica para acompañar tu café.',
    cta: 'Buscar libros',
    url: 'https://www.gandhi.com.mx/',
    bg: 'linear-gradient(90deg, #581C87, #9333EA)'
  }
];

let currentAdIndex = Math.floor(Math.random() * RANDOM_ADS.length);
let adIntervalId = null;

document.addEventListener('DOMContentLoaded', async () => {
  setupCartUI();
  startFlashCountdown();
  initBottomAdBar();
  await loadCarreras();
  await loadCategorias();
  await loadProducts();
  setupEventListeners();
});

// Temporizador estilo AliExpress para Ofertas Relámpago
function startFlashCountdown() {
  const timerEl = document.getElementById('flashCountdown');
  if (!timerEl) return;

  let remainingSeconds = 2 * 3600 + 47 * 60 + 35; // 02:47:35
  const tick = () => {
    const h = String(Math.floor(remainingSeconds / 3600)).padStart(2, '0');
    const m = String(Math.floor((remainingSeconds % 3600) / 60)).padStart(2, '0');
    const s = String(remainingSeconds % 60).padStart(2, '0');
    timerEl.innerHTML = `<span>${h}</span>:<span>${m}</span>:<span>${s}</span>`;
    remainingSeconds = remainingSeconds > 0 ? remainingSeconds - 1 : 2 * 3600 + 47 * 60;
  };
  tick();
  setInterval(tick, 1000);
}

// Barra inferior de anuncios aleatorios
function initBottomAdBar() {
  renderCurrentAd();
  adIntervalId = setInterval(() => {
    nextRandomAd();
  }, 10000);
}

function renderCurrentAd() {
  const bar = document.getElementById('bottomAdBar');
  if (!bar) return;
  const ad = RANDOM_ADS[currentAdIndex];
  bar.style.background = ad.bg;
  document.getElementById('adBadgeTag').textContent = `ANUNCIO • ${ad.tag}`;
  document.getElementById('adIcon').textContent = ad.icon;
  document.getElementById('adBrand').textContent = ad.brand;
  document.getElementById('adText').textContent = ad.text;
  const link = document.getElementById('adCtaLink');
  link.textContent = ad.cta + ' ↗';
  link.href = ad.url;
}

function nextRandomAd() {
  let nextIdx = Math.floor(Math.random() * RANDOM_ADS.length);
  if (nextIdx === currentAdIndex && RANDOM_ADS.length > 1) {
    nextIdx = (currentAdIndex + 1) % RANDOM_ADS.length;
  }
  currentAdIndex = nextIdx;
  renderCurrentAd();
}

function closeBottomAdBar() {
  const bar = document.getElementById('bottomAdBar');
  if (bar) bar.style.display = 'none';
  if (adIntervalId) clearInterval(adIntervalId);
  document.body.style.paddingBottom = '0';
}

// Metadatos visuales e-commerce por producto (precio tachado, % off, ventas, rating)
function getPromoMeta(product) {
  const realPrice = Number(product.precio) >= 5 ? Number(product.precio) : 5.00;
  const oldPrices = [15, 18, 20, 14, 22, 16];
  const soldCounts = [420, 890, 1240, 315, 670, 530, 950, 280];
  const ratings = ['4.8', '4.9', '5.0', '4.7', '4.9'];

  const idx = product.id || 1;
  const oldPrice = oldPrices[idx % oldPrices.length];
  const discountPct = Math.round(((oldPrice - realPrice) / oldPrice) * 100);
  const sold = soldCounts[idx % soldCounts.length] + (idx * 17);
  const rating = ratings[idx % ratings.length];
  const progressPct = Math.min(94, 58 + ((idx * 7) % 35));

  return { realPrice, oldPrice, discountPct, sold, rating, progressPct };
}

// Cargar Carreras para la Barra de Navegación
async function loadCarreras() {
  try {
    const res = await fetch('/api/products/carreras');
    const json = await res.json();
    if (json.success) {
      allCarreras = json.data;
      renderCareerNav();
    }
  } catch (e) {
    console.error('Error cargando carreras:', e);
  }
}

// Cargar Categorías para los Filtros de Píldora
async function loadCategorias() {
  try {
    const res = await fetch('/api/products/categorias');
    const json = await res.json();
    if (json.success) {
      allCategorias = json.data;
      renderCategoryFilters();
    }
  } catch (e) {
    console.error('Error cargando categorías:', e);
  }
}

// Cargar Productos desde la API REST
async function loadProducts() {
  try {
    let url = '/api/products?';
    if (currentFilter.carreraId) url += `carrera_id=${currentFilter.carreraId}&`;
    if (currentFilter.categoriaId) url += `categoria_id=${currentFilter.categoriaId}&`;
    if (currentFilter.search) url += `search=${encodeURIComponent(currentFilter.search)}&`;

    const res = await fetch(url);
    const json = await res.json();
    if (json.success) {
      allProducts = json.data;
      renderFlashDeals(allProducts);
      renderProductsGrid(allProducts);
      document.getElementById('productCount').textContent = `(${allProducts.length} artículos en oferta)`;
    }
  } catch (e) {
    console.error('Error cargando productos:', e);
  }
}

// Renderizado de Ofertas Relámpago (Flash Deals estilo AliExpress)
function renderFlashDeals(products) {
  const container = document.getElementById('flashDealsGrid');
  if (!container) return;

  const featured = products.filter(p => p.destacado === 1).slice(0, 5);
  const list = featured.length > 0 ? featured : products.slice(0, 5);

  container.innerHTML = list.map(p => {
    const meta = getPromoMeta(p);
    return `
      <div class="flash-card" onclick="openProductModal(${p.id})">
        <div class="flash-img-box">
          <img src="${p.imagen_url}" alt="${p.nombre}" loading="lazy">
          <span class="flash-badge">-${meta.discountPct}%</span>
        </div>
        <div class="flash-body">
          <div class="flash-price-row">
            <span class="ali-price">$${meta.realPrice.toFixed(2)}</span>
            <span class="ali-old-price">$${meta.oldPrice.toFixed(2)}</span>
          </div>
          <div class="flash-title">${p.nombre}</div>
          <div class="flash-progress-wrap">
            <div class="flash-progress-bar" style="width:${meta.progressPct}%"></div>
          </div>
          <div class="flash-sold-text">🔥 ${meta.progressPct}% reclamado • +${meta.sold} vendidos</div>
        </div>
      </div>
    `;
  }).join('');
}

// Renderizado de Barra de Carreras
function renderCareerNav() {
  const container = document.getElementById('careerNavContainer');
  container.innerHTML = `
    <button class="nav-item ${currentFilter.carreraId === null ? 'active' : ''}" onclick="filterByCareer(null)">
      Todas las Carreras
    </button>
  `;

  allCarreras.forEach(c => {
    const btn = document.createElement('button');
    btn.className = `nav-item ${currentFilter.carreraId === c.id ? 'active' : ''}`;
    btn.textContent = c.nombre;
    btn.onclick = () => filterByCareer(c.id);
    container.appendChild(btn);
  });
}

// Renderizado de Filtros de Categorías
function renderCategoryFilters() {
  const container = document.getElementById('categoryFilters');
  container.innerHTML = `
    <button class="filter-btn ${currentFilter.categoriaId === null ? 'active' : ''}" onclick="filterByCategory(null)">
      Todas las Categorías
    </button>
  `;

  allCategorias.forEach(cat => {
    const btn = document.createElement('button');
    btn.className = `filter-btn ${currentFilter.categoriaId === cat.id ? 'active' : ''}`;
    btn.textContent = cat.nombre;
    btn.onclick = () => filterByCategory(cat.id);
    container.appendChild(btn);
  });
}

// Renderizado de la Cuadrícula de Productos Estilo AliExpress
function renderProductsGrid(products) {
  const grid = document.getElementById('productsGrid');
  if (products.length === 0) {
    grid.innerHTML = `
      <div style="grid-column: 1 / -1; text-align: center; padding: 60px 20px; color: #64748B;">
        <h3>No se encontraron productos institucionales</h3>
        <p>Prueba ajustando los filtros de carrera o búsqueda.</p>
      </div>
    `;
    return;
  }

  grid.innerHTML = products.map(p => {
    const meta = getPromoMeta(p);
    return `
      <div class="product-card">
        <div class="card-img-wrapper" onclick="openProductModal(${p.id})">
          <img src="${p.imagen_url}" alt="${p.nombre}" loading="lazy">
          <span class="career-tag" style="border-left: 3px solid ${p.color_distintivo || '#0284C7'}">${p.carrera_codigo}</span>
          <span class="discount-pill">-${meta.discountPct}% OFF</span>
          <span class="choice-pill">Choice TecNM</span>
        </div>
        <div class="card-content">
          <div class="card-category">${p.categoria_nombre} • ${p.carrera_nombre}</div>
          <h3 class="card-title" onclick="openProductModal(${p.id})" style="cursor:pointer;">${p.nombre}</h3>

          <div class="ali-rating-row">
            <span class="ali-stars">★★★★★</span>
            <span>${meta.rating}</span>
            <span class="ali-sold">• +${meta.sold} vendidos</span>
          </div>

          <div class="ali-price-block">
            <span class="ali-currency">MXN</span>
            <span class="ali-price-big">$${meta.realPrice.toFixed(2)}</span>
            <span class="ali-old-price">$${meta.oldPrice.toFixed(2)}</span>
          </div>

          <div class="ali-shipping-badge">🚚 Envío Gratis en Campus • Combo -$1 c/u</div>

          <div class="card-actions">
            <button class="btn-secondary" onclick="openProductModal(${p.id})">Detalle</button>
            <button class="btn-primary ali-buy-btn" onclick="quickAddToCart(${p.id})">🛒 Agregar</button>
          </div>
        </div>
      </div>
    `;
  }).join('');
}

// Filtros
function filterByCareer(id) {
  currentFilter.carreraId = id;
  renderCareerNav();
  loadProducts();
}

function filterByCategory(id) {
  currentFilter.categoriaId = id;
  renderCategoryFilters();
  loadProducts();
}

function applyPromoCoupon() {
  const input = document.getElementById('couponInput');
  const feedback = document.getElementById('couponFeedback');
  if (!input) return;
  const res = window.cart.setCoupon(input.value);
  if (feedback) {
    feedback.textContent = res.message;
    feedback.style.color = res.valid ? '#16A34A' : '#DC2626';
  }
}

function applyQuickCoupon(code) {
  const input = document.getElementById('couponInput');
  if (input) input.value = code;
  applyPromoCoupon();
}

// Configuración de Eventos UI
function setupEventListeners() {
  const searchInput = document.getElementById('searchInput');
  let debounceTimeout;
  searchInput.addEventListener('input', (e) => {
    clearTimeout(debounceTimeout);
    debounceTimeout = setTimeout(() => {
      currentFilter.search = e.target.value;
      loadProducts();
    }, 300);
  });

  document.getElementById('modalCloseBtn').onclick = closeProductModal;
  document.getElementById('modalOverlay').onclick = (e) => {
    if (e.target === document.getElementById('modalOverlay')) closeProductModal();
  };
  document.getElementById('checkoutModalCloseBtn').onclick = () => window.checkoutHandler.closeCheckoutModal();

  document.getElementById('cartOpenBtn').onclick = openCartDrawer;
  document.getElementById('closeDrawerBtn').onclick = closeCartDrawer;
  document.getElementById('cartDrawerOverlay').onclick = closeCartDrawer;
  document.getElementById('btnOpenCheckout').onclick = () => window.checkoutHandler.openCheckoutModal();
}

// Interacción del Carrito con Promociones
function setupCartUI() {
  window.cart.subscribe((items) => {
    const badge = document.getElementById('cartBadge');
    badge.textContent = window.cart.getTotalCount();

    const list = document.getElementById('cartItemsList');
    const subtotalEl = document.getElementById('cartSubtotalDisplay');
    const discountRow = document.getElementById('cartDiscountRow');
    const discountEl = document.getElementById('cartDiscountDisplay');
    const totalEl = document.getElementById('cartTotalDisplay');

    const subtotal = window.cart.getSubtotalAmount();
    const discount = window.cart.getDiscountAmount();

    if (subtotalEl) subtotalEl.textContent = `$${subtotal.toFixed(2)} MXN`;
    if (discountRow && discountEl) {
      discountRow.style.display = discount > 0 ? 'flex' : 'none';
      discountEl.textContent = `-$${discount.toFixed(2)} MXN`;
    }
    totalEl.textContent = `$${window.cart.getTotalAmount()} MXN`;

    if (items.length === 0) {
      list.innerHTML = `
        <div class="cart-empty-message">
          <p style="font-size: 2.5rem; margin-bottom: 10px;">🛒</p>
          <h4>Tu carrito está vacío</h4>
          <p>Aprovecha las ofertas flash desde $5.00 MXN.</p>
        </div>
      `;
      document.getElementById('btnOpenCheckout').disabled = true;
      return;
    }

    document.getElementById('btnOpenCheckout').disabled = false;
    list.innerHTML = items.map((item, index) => `
      <div class="cart-item">
        <img class="cart-item-img" src="${item.imagen_url}" alt="${item.nombre}">
        <div class="cart-item-info">
          <div class="cart-item-title">${item.nombre}</div>
          <div class="cart-item-meta">${item.carrera} ${item.talla ? `| Talla: ${item.talla}` : ''}</div>
          <div class="cart-item-price">$${(Number(item.precio) * item.cantidad).toFixed(2)} MXN ($${Number(item.precio).toFixed(2)} c/u)</div>
          <div style="display: flex; align-items: center; gap: 8px; margin-top: 6px;">
            <button class="qty-btn" style="width: 26px; height: 26px; font-size: 0.9rem;" onclick="window.cart.updateQuantity(${index}, ${item.cantidad - 1})">-</button>
            <span style="font-weight: bold; font-size: 0.9rem;">${item.cantidad}</span>
            <button class="qty-btn" style="width: 26px; height: 26px; font-size: 0.9rem;" onclick="window.cart.updateQuantity(${index}, ${item.cantidad + 1})">+</button>
          </div>
        </div>
        <button class="cart-item-remove" onclick="window.cart.removeItem(${index})" title="Eliminar">&times;</button>
      </div>
    `).join('');
  });
}

function openCartDrawer() {
  document.getElementById('cartDrawer').classList.add('active');
  document.getElementById('cartDrawerOverlay').classList.add('active');
}

function closeCartDrawer() {
  document.getElementById('cartDrawer').classList.remove('active');
  document.getElementById('cartDrawerOverlay').classList.remove('active');
}

// Modal de Detalle
function openProductModal(productId) {
  const product = allProducts.find(p => p.id === productId);
  if (!product) return;

  selectedProductForModal = product;
  currentModalQty = 1;
  currentModalSize = 'M';

  const meta = getPromoMeta(product);

  document.getElementById('modalImg').src = product.imagen_url;
  document.getElementById('modalCareer').textContent = product.carrera_nombre;
  document.getElementById('modalTitle').textContent = product.nombre;
  document.getElementById('modalPrice').textContent = `$${meta.realPrice.toFixed(2)} MXN`;
  const oldPriceEl = document.getElementById('modalOldPrice');
  if (oldPriceEl) oldPriceEl.textContent = `$${meta.oldPrice.toFixed(2)} MXN (-${meta.discountPct}%)`;
  document.getElementById('modalDesc').textContent = product.descripcion;
  document.getElementById('modalQty').textContent = currentModalQty;

  const sizeGroup = document.getElementById('sizeGroup');
  if (product.requiere_talla) {
    sizeGroup.style.display = 'block';
    selectModalSize('M');
  } else {
    sizeGroup.style.display = 'none';
  }

  document.getElementById('modalOverlay').classList.add('active');
}

function closeProductModal() {
  document.getElementById('modalOverlay').classList.remove('active');
}

function changeModalQty(delta) {
  currentModalQty = Math.max(1, currentModalQty + delta);
  document.getElementById('modalQty').textContent = currentModalQty;
}

function selectModalSize(size) {
  currentModalSize = size;
  document.querySelectorAll('.size-option').forEach(el => {
    el.classList.toggle('selected', el.dataset.size === size);
  });
}

function addModalProductToCart() {
  if (!selectedProductForModal) return;
  const talla = selectedProductForModal.requiere_talla ? currentModalSize : null;
  window.cart.addItem(selectedProductForModal, currentModalQty, talla);
  closeProductModal();
  openCartDrawer();
}

function quickAddToCart(productId) {
  const product = allProducts.find(p => p.id === productId);
  if (!product) return;
  const talla = product.requiere_talla ? 'M' : null;
  window.cart.addItem(product, 1, talla);
  openCartDrawer();
}
