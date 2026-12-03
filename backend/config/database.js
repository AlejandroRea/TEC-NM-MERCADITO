const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const mysql = require('mysql2/promise');

const dbConfig = {
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'tecnm_store',
  port: parseInt(process.env.DB_PORT, 10) || 3306,
  waitForConnections: true,
  connectionLimit: 15,
  queueLimit: 0,
  enableKeepAlive: true,
  keepAliveInitialDelay: 0,
  multipleStatements: true
};

if (process.env.DB_SSL === 'true') {
  dbConfig.ssl = { rejectUnauthorized: false };
}

const pool = mysql.createPool(dbConfig);

pool.getConnection()
  .then(connection => {
    console.log('✔ Pool de conexiones MySQL conectado exitosamente a:', process.env.DB_NAME || 'tecnm_store');
    connection.release();
  })
  .catch(err => {
    console.error('❌ Error fatal al conectar pool MySQL:', err.message);
  });

module.exports = pool;
