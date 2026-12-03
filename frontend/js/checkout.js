/**
 * Módulo de Checkout y Procesamiento con Mercado Pago Orders API
 */
class CheckoutHandler {
  constructor() {
    this.checkoutModal = document.getElementById('checkoutModal');
    this.checkoutForm = document.getElementById('checkoutForm');
    this.btnPay = document.getElementById('btnSubmitOrder');
    this.init();
  }

  init() {
    if (this.checkoutForm) {
      this.checkoutForm.addEventListener('submit', (e) => this.handleOrderSubmission(e));
    }
  }

  openCheckoutModal() {
    if (window.cart.items.length === 0) {
      alert('Tu carrito está vacío. Agrega al menos un artículo promocional para continuar.');
      return;
    }

    const drawer = document.getElementById('cartDrawer');
    const overlay = document.getElementById('cartDrawerOverlay');
    if (drawer) drawer.classList.remove('active');
    if (overlay) overlay.classList.remove('active');

    // Actualizar resumen de pago dentro del modal
    const summaryEl = document.getElementById('checkoutSummaryBox');
    if (summaryEl) {
      const sub = window.cart.getSubtotalAmount().toFixed(2);
      const disc = window.cart.getDiscountAmount().toFixed(2);
      const tot = window.cart.getTotalAmount();
      summaryEl.innerHTML = `
        <div style="display:flex;justify-content:space-between;"><span>Artículos (${window.cart.getTotalCount()}):</span><span>$${sub} MXN</span></div>
        ${Number(disc) > 0 ? `<div style="display:flex;justify-content:space-between;color:#16A34A;font-weight:700;"><span>Ahorro Promo TecNM:</span><span>-$${disc} MXN</span></div>` : ''}
        <div style="display:flex;justify-content:space-between;font-weight:900;color:#1B396A;margin-top:4px;border-top:1px solid #CBD5E1;padding-top:4px;">
          <span>Total a pagar en Mercado Pago:</span><span>$${tot} MXN</span>
        </div>
      `;
    }

    this.checkoutModal.classList.add('active');
  }

  closeCheckoutModal() {
    this.checkoutModal.classList.remove('active');
  }

  async handleOrderSubmission(e) {
    e.preventDefault();

    const client = {
      nombre: document.getElementById('clientName').value.trim(),
      apellido: document.getElementById('clientLastName').value.trim(),
      email: document.getElementById('clientEmail').value.trim(),
      telefono: document.getElementById('clientPhone').value.trim(),
      direccion: document.getElementById('clientAddress').value.trim(),
      ciudad: document.getElementById('clientCity').value.trim(),
      estado: document.getElementById('clientState').value.trim(),
      codigo_postal: document.getElementById('clientZip').value.trim()
    };

    if (!client.nombre || !client.apellido || !client.email) {
      alert('Por favor completa tu nombre, apellidos y correo electrónico.');
      return;
    }

    const items = window.cart.items.map(item => ({
      id: item.id,
      cantidad: item.cantidad,
      talla: item.talla
    }));

    const idempotencyKey = 'IDEM-' + Date.now() + '-' + Math.random().toString(36).substring(2, 9);

    const originalBtnText = this.btnPay.innerHTML;
    this.btnPay.innerHTML = '⏳ Conectando con Mercado Pago...';
    this.btnPay.disabled = true;

    try {
      const response = await fetch('/api/orders/checkout', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Idempotency-Key': idempotencyKey
        },
        body: JSON.stringify({
          client,
          items,
          coupon_code: window.cart.couponCode || '',
          idempotency_key: idempotencyKey,
          notas: 'Pedido institucional TecNM'
        })
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || 'Error al procesar el pedido con Mercado Pago.');
      }

      console.log('✔ Pedido creado exitosamente:', result.data);
      window.cart.clear();

      if (result.data.checkout_url) {
        window.location.href = result.data.checkout_url;
      } else {
        alert('Pedido registrado con código: ' + result.data.orderCode);
        window.location.href = `/payment-status.html?status=pending&order=${result.data.orderCode}`;
      }
    } catch (error) {
      console.error('Error durante checkout:', error);
      alert('Aviso de pago: ' + error.message);
      this.btnPay.innerHTML = originalBtnText;
      this.btnPay.disabled = false;
    }
  }
}

window.checkoutHandler = new CheckoutHandler();
