const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });

const baseUrl = process.env.RENDER_EXTERNAL_URL || process.env.APP_URL || 'http://localhost:3000';

module.exports = {
  accessToken: process.env.MP_ACCESS_TOKEN || '',
  publicKey: process.env.MP_PUBLIC_KEY || '',
  webhookSecret: process.env.MP_WEBHOOK_SECRET || '',
  webhookUrl: process.env.WEBHOOK_URL || `${baseUrl}/api/webhook/mercadopago`,
  backUrls: {
    success: process.env.BACK_URL_SUCCESS || `${baseUrl}/payment-status.html?status=success`,
    pending: process.env.BACK_URL_PENDING || `${baseUrl}/payment-status.html?status=pending`,
    failure: process.env.BACK_URL_FAILURE || `${baseUrl}/payment-status.html?status=failure`
  },
  ordersApiUrl: 'https://api.mercadopago.com/v1/orders'
};
