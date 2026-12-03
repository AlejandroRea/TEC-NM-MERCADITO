const Order = require('../models/Order');
const mercadopagoService = require('../services/mercadopagoService');
const { v4: uuidv4 } = require('uuid');

class OrdersController {
  /**
   * Proceso Checkout:
   * 1. Valida datos de comprador e items del carrito.
   * 2. Calcula subtotales, promociones y total server-side con MySQL (mínimo $5.00 MXN).
   * 3. Registra el pedido en MySQL en estado 'pendiente'.
   * 4. Solicita la Order a Mercado Pago (POST /v1/orders) con X-Idempotency-Key.
   * 5. Retorna checkout_url y código de pedido para redirección.
   */
  static async createOrder(req, res, next) {
    try {
      const { client, items, idempotency_key, coupon_code, notas } = req.body;

      if (!client || !client.nombre || !client.apellido || !client.email) {
        return res.status(400).json({
          success: false,
          message: 'Los datos del comprador (nombre, apellido, email) son obligatorios.'
        });
      }

      if (!items || !Array.isArray(items) || items.length === 0) {
        return res.status(400).json({
          success: false,
          message: 'El carrito no contiene productos válidos.'
        });
      }

      const sellerEmail = (process.env.MP_SELLER_EMAIL || 'rea1720ale@gmail.com').toLowerCase();
      if (client.email.trim().toLowerCase() === sellerEmail) {
        return res.status(400).json({
          success: false,
          message: 'Mercado Pago bloquea el botón de pagar si el correo del comprador es el mismo del vendedor. Ingresa un correo electrónico diferente para completar el cobro.'
        });
      }

      const safeIdempotencyKey = idempotency_key || uuidv4();

      // Registro seguro del pedido en BD con cálculo server-side
      const orderResult = await Order.createOrderWithClientAndDetails({
        clientData: client,
        cartItems: items,
        idempotencyKey: safeIdempotencyKey,
        couponCode: coupon_code,
        notas
      });

      // Si la orden ya existía por idempotencia, reutilizamos
      if (orderResult.isExisting) {
        return res.json({
          success: true,
          message: 'Pedido previamente registrado',
          data: {
            orderCode: orderResult.order.codigo_pedido,
            total: orderResult.order.total,
            checkout_url: orderResult.order.checkout_url
          }
        });
      }

      // Crear Order en Mercado Pago vía Checkout Pro Orders API
      const mpOrder = await mercadopagoService.createOrder({
        orderCode: orderResult.orderCode,
        items: orderResult.items,
        totalAmount: orderResult.total,
        payer: client,
        idempotencyKey: safeIdempotencyKey
      });

      // Guardar MP order_id y checkout_url
      await Order.updateMercadoPagoInfo(orderResult.orderCode, {
        mpOrderId: mpOrder.id,
        checkoutUrl: mpOrder.checkout_url
      });

      res.status(201).json({
        success: true,
        message: 'Pedido institucional generado exitosamente',
        data: {
          orderCode: orderResult.orderCode,
          subtotalOriginal: orderResult.subtotalOriginal,
          descuento: orderResult.descuento,
          total: orderResult.total,
          checkout_url: mpOrder.checkout_url,
          mp_order_id: mpOrder.id
        }
      });
    } catch (error) {
      console.error('Error en OrdersController.createOrder:', error);
      next(error);
    }
  }

  static async getByCode(req, res, next) {
    try {
      const { code } = req.params;
      const order = await Order.getByCode(code);
      if (!order) {
        return res.status(404).json({
          success: false,
          message: 'Pedido no encontrado'
        });
      }
      res.json({
        success: true,
        data: order
      });
    } catch (error) {
      next(error);
    }
  }
}

module.exports = OrdersController;
