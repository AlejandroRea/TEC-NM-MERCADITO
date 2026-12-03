const crypto = require('crypto');
const mpConfig = require('../config/mercadopago');

/**
 * Valida la firma criptográfica x-signature enviada por Mercado Pago en Webhooks.
 * Documentación oficial:
 * Header formato: ts=1700000000,v1=xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
 * Template a hashear: id:[data.id_url];request-id:[x-request-id];ts:[ts];
 */
function verifyWebhookSignature(req) {
  const xSignature = req.headers['x-signature'];
  const xRequestId = req.headers['x-request-id'];
  const secret = mpConfig.webhookSecret;

  if (!secret || secret === 'your_mercadopago_webhook_secret_here') {
    // Si aún no está configurado el secret real, permitimos en desarrollo con advertencia
    console.warn('⚠ Advertencia: MP_WEBHOOK_SECRET no configurado con valor real. Omitiendo validación estricta de firma en modo pruebas.');
    return true;
  }

  if (!xSignature || !xRequestId) {
    console.error('Firma de webhook ausente o incompleta.');
    return false;
  }

  try {
    const parts = xSignature.split(',');
    let ts = null;
    let hash = null;

    for (const part of parts) {
      const [key, val] = part.trim().split('=');
      if (key === 'ts') ts = val;
      if (key === 'v1') hash = val;
    }

    if (!ts || !hash) return false;

    // Obtener data.id del query o del body
    const dataId = req.query['data.id'] || (req.body && req.body.data && req.body.data.id) || '';
    const manifest = `id:${dataId};request-id:${xRequestId};ts:${ts};`;

    const cpiHmac = crypto.createHmac('sha256', secret);
    cpiHmac.update(manifest);
    const calculatedHash = cpiHmac.digest('hex');

    return calculatedHash === hash;
  } catch (error) {
    console.error('Error calculando validación de firma webhook:', error.message);
    return false;
  }
}

module.exports = {
  verifyWebhookSignature
};
