const express = require('express');
const router = express.Router();
const WebhookController = require('../controllers/webhookController');

// Endpoint oficial de Mercado Pago Webhook
router.post('/mercadopago', WebhookController.handleMercadoPagoNotification);
// Endpoint para pruebas de simulación local
router.post('/simulate', WebhookController.simulatePaymentSuccess);

module.exports = router;
