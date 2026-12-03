const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '.env') });
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');

const errorHandler = require('./middlewares/errorHandler');
const { ensureDatabaseReady } = require('./config/initSchema');
const productsRoutes = require('./routes/productsRoutes');
const ordersRoutes = require('./routes/ordersRoutes');
const webhookRoutes = require('./routes/webhookRoutes');
const adminRoutes = require('./routes/adminRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

// Configuración de Seguridad y Middlewares Globales
app.use(helmet({
  contentSecurityPolicy: false, // Permitir carga de SVG locales y scripts del frontend
  crossOriginEmbedderPolicy: false
}));

app.use(cors({
  origin: '*',
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With', 'X-Idempotency-Key', 'x-signature', 'x-request-id']
}));

app.use(morgan('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Servir estáticos del Frontend
const frontendPath = path.join(__dirname, '..', 'frontend');
app.use(express.static(frontendPath));

// Rutas de la API REST
app.use('/api/products', productsRoutes);
app.use('/api/orders', ordersRoutes);
app.use('/api/webhook', webhookRoutes);
app.use('/api/admin', adminRoutes);

// Ruta de Salud de la API
app.get('/api/health', (req, res) => {
  res.json({
    status: 'online',
    system: 'TECNM STORE API',
    version: '1.0.0',
    timestamp: new Date().toISOString()
  });
});

// Manejo Centralizado de Errores
app.use(errorHandler);

// Iniciar Servidor HTTP tras verificar BD
app.listen(PORT, async () => {
  await ensureDatabaseReady();
  console.log(`====================================================`);
  console.log(`🚀 TECNM STORE Backend iniciado en puerto: ${PORT}`);
  console.log(`🌐 Acceso Frontend: http://localhost:${PORT}`);
  console.log(`🛡️ Panel Admin: http://localhost:${PORT}/admin.html`);
  console.log(`📦 Mercado Pago Orders API Webhook: http://localhost:${PORT}/api/webhook/mercadopago`);
  console.log(`====================================================`);
});
