/**
 * Gestión del Carrito Reactivo TECNM STORE (Estilo E-Commerce con Promociones)
 */
class Cart {
  constructor() {
    this.items = JSON.parse(localStorage.getItem('tecnm_cart') || '[]');
    // Sincronizar cualquier ítem antiguo guardado a $1.00 hacia el precio vigente ($5.00 MXN)
    let migrated = false;
    this.items = this.items.map(item => {
      if (Number(item.precio) < 5) {
        migrated = true;
        return { ...item, precio: 5.00 };
      }
      return item;
    });
    this.couponCode = localStorage.getItem('tecnm_coupon') || '';
    this.listeners = [];
    if (migrated) {
      localStorage.setItem('tecnm_cart', JSON.stringify(this.items));
    }
  }

  save() {
    localStorage.setItem('tecnm_cart', JSON.stringify(this.items));
    localStorage.setItem('tecnm_coupon', this.couponCode || '');
    this.notify();
  }

  subscribe(listener) {
    this.listeners.push(listener);
    listener(this.items);
  }

  notify() {
    this.listeners.forEach(fn => fn(this.items));
  }

  addItem(product, cantidad = 1, talla = null) {
    const unitPrice = Number(product.precio) >= 5 ? Number(product.precio) : 5.00;
    const existingIndex = this.items.findIndex(
      item => item.id === product.id && item.talla === talla
    );

    if (existingIndex > -1) {
      this.items[existingIndex].cantidad += cantidad;
      this.items[existingIndex].precio = unitPrice;
    } else {
      this.items.push({
        id: product.id,
        nombre: product.nombre,
        carrera: product.carrera_nombre,
        precio: unitPrice,
        imagen_url: product.imagen_url,
        cantidad: cantidad,
        talla: talla
      });
    }

    this.save();
  }

  updateQuantity(index, cantidad) {
    if (cantidad <= 0) {
      this.removeItem(index);
      return;
    }
    if (this.items[index]) {
      this.items[index].cantidad = cantidad;
      this.save();
    }
  }

  removeItem(index) {
    if (this.items[index]) {
      this.items.splice(index, 1);
      this.save();
    }
  }

  setCoupon(code) {
    const normalized = String(code || '').trim().toUpperCase();
    const valid = ['TECNM1', 'PROMO1', 'ALI5'];
    if (!normalized) {
      this.couponCode = '';
      this.save();
      return { valid: true, message: 'Cupón removido.' };
    }
    if (!valid.includes(normalized)) {
      return { valid: false, message: 'Cupón no válido. Prueba con TECNM1 o PROMO1.' };
    }
    if (this.getSubtotalAfterCombo() < 6.00) {
      return { valid: false, message: 'El cupón aplica en compras de 2 o más artículos (mínimo $5.00 MXN).' };
    }
    this.couponCode = normalized;
    this.save();
    return { valid: true, message: `Cupón ${normalized} aplicado (-$1.00 MXN).` };
  }

  clear() {
    this.items = [];
    this.couponCode = '';
    this.save();
  }

  getTotalCount() {
    return this.items.reduce((acc, item) => acc + item.cantidad, 0);
  }

  getSubtotalAmount() {
    return Number(
      this.items.reduce((acc, item) => acc + (Number(item.precio || 5.00) * item.cantidad), 0).toFixed(2)
    );
  }

  getComboDiscount() {
    const count = this.getTotalCount();
    return count >= 2 ? Number(((count - 1) * 1.00).toFixed(2)) : 0;
  }

  getSubtotalAfterCombo() {
    return Math.max(0, this.getSubtotalAmount() - this.getComboDiscount());
  }

  getCouponDiscount() {
    if (!this.couponCode) return 0;
    const valid = ['TECNM1', 'PROMO1', 'ALI5'];
    if (valid.includes(this.couponCode) && this.getSubtotalAfterCombo() >= 6.00) {
      return 1.00;
    }
    return 0;
  }

  getDiscountAmount() {
    return Number((this.getComboDiscount() + this.getCouponDiscount()).toFixed(2));
  }

  getTotalAmount() {
    if (this.items.length === 0) return '0.00';
    const rawTotal = this.getSubtotalAmount() - this.getDiscountAmount();
    // Garantizar mínimo $5.00 MXN para compatibilidad total con Mercado Pago MXN
    return Math.max(5.00, rawTotal).toFixed(2);
  }
}

window.cart = new Cart();
