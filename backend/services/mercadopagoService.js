const mpConfig = require('../config/mercadopago');
const { v4: uuidv4 } = require('uuid');

class MercadoPagoService {
  /**
   * Ajusta la lista de ítems para que la suma exacta (unit_price * quantity)
   * coincida al centavo con totalAmount, evitando el error order_items_total_amount_mismatch.
   */
  buildOrderItems(items, totalAmount) {
    const targetCents = Math.round(Number(totalAmount) * 100);
    const rawItems = items.map(item => ({
      title: String(item.title).slice(0, 120),
      unit_price_cents: Math.round(Number(item.unit_price) * 100),
      quantity: parseInt(item.quantity, 10)
    }));

    const currentCents = rawItems.reduce(
      (sum, it) => sum + it.unit_price_cents * it.quantity,
      0
    );

    if (currentCents === targetCents) {
      return rawItems.map(it => ({
        title: it.title,
        unit_price: (it.unit_price_cents / 100).toFixed(2),
        quantity: it.quantity
      }));
    }

    // Si existe descuento promocional, consolidamos la orden o ajustamos líneas
    // para que sum(unit_price * quantity) === total_amount en Mercado Pago Orders API
    const totalUnits = rawItems.reduce((sum, it) => sum + it.quantity, 0);
    if (totalUnits === 1 || rawItems.length === 1) {
      return [{
        title: rawItems[0].title + (currentCents > targetCents ? ' (Promo Aplicada)' : ''),
        unit_price: (targetCents / 100 / rawItems[0].quantity).toFixed(2),
        quantity: rawItems[0].quantity
      }];
    }

    // Si hay múltiples ítems con descuento, enviamos 1 línea resumida exacta para evitar redondeos inválidos
    const summaryTitles = rawItems.map(it => `${it.quantity}x ${it.title}`).join(', ').slice(0, 110);
    return [{
      title: `TECNM STORE (${totalUnits} art. c/ Promo): ${summaryTitles}`.slice(0, 120),
      unit_price: (targetCents / 100).toFixed(2),
      quantity: 1
    }];
  }

  /**
   * Crea una Order en Mercado Pago Checkout Pro utilizando Orders API (POST /v1/orders)
   */
  async createOrder({ orderCode, items, totalAmount, payer, idempotencyKey }) {
    if (!mpConfig.accessToken || mpConfig.accessToken.startsWith('TEST-00000000')) {
      console.warn('⚠ Usando token dummy de Mercado Pago. Se generará un enlace de checkout simulado.');
      return {
        id: `mock-order-${Date.now()}`,
        status: 'opened',
        external_reference: orderCode,
        total_amount: totalAmount,
        checkout_url: `${mpConfig.backUrls.success}&order=${orderCode}&mock=true`,
        is_mock: true
      };
    }

    const formattedItems = this.buildOrderItems(items, totalAmount);

    const payload = {
      type: 'online',
      processing_mode: 'manual',
      external_reference: orderCode,
      total_amount: Number(totalAmount).toFixed(2),
      items: formattedItems,
      payer: {
        email: payer.email,
        first_name: payer.nombre || 'Estudiante',
        last_name: payer.apellido || 'TecNM'
      },
      config: {
        online: {
          callback_url: `${mpConfig.backUrls.success.split('?')[0]}?order=${orderCode}`,
          success_url: `${mpConfig.backUrls.success}&order=${orderCode}`,
          pending_url: `${mpConfig.backUrls.pending}&order=${orderCode}`,
          failure_url: `${mpConfig.backUrls.failure}&order=${orderCode}`
        }
      }
    };

    const finalIdempotencyKey = idempotencyKey || uuidv4();

    console.log('--- ENVIANDO A MERCADO PAGO ORDERS API ---');
    console.log('Payload:', JSON.stringify(payload, null, 2));

    const response = await fetch(mpConfig.ordersApiUrl, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${mpConfig.accessToken}`,
        'Content-Type': 'application/json',
        'X-Idempotency-Key': finalIdempotencyKey
      },
      body: JSON.stringify(payload)
    });

    const data = await response.json();

    if (!response.ok) {
      console.error('Error respuesta Mercado Pago Orders API:', data);
      throw new Error(data.message || (data.errors && data.errors[0]?.message) || 'Error al comunicarse con Mercado Pago Orders API');
    }

    console.log('✔ Order creada en Mercado Pago con éxito:', data.id);
    console.log('✔ Checkout URL:', data.checkout_url);

    return {
      id: data.id,
      status: data.status,
      external_reference: data.external_reference,
      total_amount: data.total_amount,
      checkout_url: data.checkout_url,
      raw: data
    };
  }

  /**
   * Consulta los datos reales de una Order en Mercado Pago por ID
   * GET /v1/orders/{id}
   */
  async getOrder(orderId) {
    if (!orderId) throw new Error('ID de orden requerido');

    const response = await fetch(`${mpConfig.ordersApiUrl}/${orderId}`, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${mpConfig.accessToken}`,
        'Content-Type': 'application/json'
      }
    });

    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.message || 'Error al consultar la orden en Mercado Pago');
    }

    return data;
  }
}

module.exports = new MercadoPagoService();
