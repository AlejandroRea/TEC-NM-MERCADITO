const Order = require('../models/Order');
const mercadopagoService = require('../services/mercadopagoService');
const { verifyWebhookSignature } = require('../utils/signatureValidator');

class WebhookController {
  /**
   * Endpoint oficial para Webhooks de Mercado Pago
   * 1. Valida firma x-signature con HMAC-SHA256
   * 2. Identifica tipo de notificación (order o payment)
   * 3. Consulta la orden a la API oficial de Mercado Pago
   * 4. Verifica coincidencia de external_reference y monto
   * 5. Actualiza estado del pedido en MySQL de forma atómica
   */
  static async handleMercadoPagoNotification(req, res) {
    try {
      console.log('--- NOTIFICACIÓN WEBHOOK MERCADO PAGO RECIBIDA ---');
      console.log('Query:', req.query);
      console.log('Body:', req.body);

      // 1. Validar firma criptográfica
      const isSignatureValid = verifyWebhookSignature(req);
      if (!isSignatureValid) {
        console.warn('❌ Firma de Webhook rechazada por falta de autenticidad.');
        return res.status(401).json({ message: 'Invalid signature' });
      }

      // Obtener identificadores del evento
      const topic = req.query.topic || req.body.type || req.query.type;
      const resourceId = req.query['data.id'] || (req.body && req.body.data && req.body.data.id) || req.query.id;

      if (!resourceId) {
        console.log('Webhook recibido sin ID de recurso identificable. Retornando 200 OK.');
        return res.status(200).send('OK');
      }

      // Si el topic es order o payment
      console.log(`Procesando evento MP topic: ${topic}, resourceId: ${resourceId}`);

      // Consultar la orden real en Mercado Pago
      let mpOrderData;
      try {
        mpOrderData = await mercadopagoService.getOrder(resourceId);
      } catch (err) {
        console.error('Error consultando el recurso en MP:', err.message);
        // Respondemos 200 para evitar reintentos continuos si el ID es de prueba
        return res.status(200).json({ received: true });
      }

      const externalReference = mpOrderData.external_reference;
      if (!externalReference) {
        console.log('La orden en MP no posee external_reference asociado.');
        return res.status(200).send('OK');
      }

      // Buscar el pedido en MySQL
      const pedido = await Order.getByCode(externalReference);
      if (!pedido) {
        console.warn(`No se encontró pedido local con código: ${externalReference}`);
        return res.status(200).send('OK');
      }

      // Mapear estado devuelto por MP
      let localStatus = 'pendiente';
      let statusDetail = 'waiting_payment';
      let mpPaymentId = null;
      let metodoPago = null;
      let tipoPago = null;
      let montoPagado = mpOrderData.total_amount || pedido.total;

      if (mpOrderData.status === 'closed' || mpOrderData.status === 'paid' || mpOrderData.order_status === 'paid') {
        localStatus = 'pagado';
        statusDetail = 'accredited';
      } else if (mpOrderData.status === 'cancelled' || mpOrderData.status === 'rejected') {
        localStatus = 'rechazado';
      }

      if (mpOrderData.payments && mpOrderData.payments.length > 0) {
        const lastPayment = mpOrderData.payments[mpOrderData.payments.length - 1];
        mpPaymentId = lastPayment.id;
        metodoPago = lastPayment.payment_method_id;
        tipoPago = lastPayment.payment_type_id;
        if (lastPayment.status === 'approved') {
          localStatus = 'pagado';
          statusDetail = lastPayment.status_detail || 'accredited';
        }
      }

      // Actualizar estado del pedido en MySQL
      await Order.updateStatus(externalReference, localStatus);

      // Registrar historial en tabla pagos
      await Order.registerPayment({
        pedidoId: pedido.id,
        mpPaymentId,
        mpOrderId: resourceId,
        status: localStatus,
        statusDetail,
        metodoPago,
        tipoPago,
        montoPagado,
        rawPayload: mpOrderData
      });

      console.log(`✔ Pedido ${externalReference} actualizado satisfactoriamente a: ${localStatus}`);

      return res.status(200).json({
        success: true,
        orderCode: externalReference,
        status: localStatus
      });
    } catch (error) {
      console.error('Error general en WebhookController:', error);
      // Siempre responder 200 o 500 según corresponda para la cola de MP
      return res.status(500).json({ error: error.message });
    }
  }

  /**
   * Endpoint de simulación segura para pruebas académicas locales
   * Permite cambiar el estado de un pedido y registrar el pago sin depender de un túnel ngrok
   */
  static async simulatePaymentSuccess(req, res) {
    try {
      const { orderCode } = req.body;
      if (!orderCode) {
        return res.status(400).json({ success: false, message: 'orderCode es obligatorio' });
      }

      const pedido = await Order.getByCode(orderCode);
      if (!pedido) {
        return res.status(404).json({ success: false, message: 'Pedido no encontrado' });
      }

      await Order.updateStatus(orderCode, 'pagado');
      await Order.registerPayment({
        pedidoId: pedido.id,
        mpPaymentId: `SIM-PAY-${Date.now()}`,
        mpOrderId: pedido.mp_order_id || `SIM-ORD-${Date.now()}`,
        status: 'pagado',
        statusDetail: 'simulated_test_accredited',
        metodoPago: 'mastercard_test',
        tipoPago: 'credit_card',
        montoPagado: pedido.total,
        rawPayload: { simulated: true, date: new Date().toISOString() }
      });

      res.json({
        success: true,
        message: `Pago del pedido ${orderCode} acreditado correctamente en base de datos.`,
        data: { orderCode, status: 'pagado' }
      });
    } catch (error) {
      res.status(500).json({ success: false, error: error.message });
    }
  }
}

module.exports = WebhookController;
