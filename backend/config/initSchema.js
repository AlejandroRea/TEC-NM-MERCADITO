const fs = require('fs');
const path = require('path');
const bcrypt = require('bcryptjs');
const db = require('./database');

/**
 * Inicializa automáticamente las tablas y los 30 productos si la base de datos remota está vacía.
 * Permite desplegar fácilmente en Render / Railway / Koyeb con MySQL en la nube (Aiven, Clever Cloud, Filess.io).
 */
async function ensureDatabaseReady() {
  try {
    const [tables] = await db.query("SHOW TABLES LIKE 'productos'");
    if (tables.length > 0) {
      const [countRows] = await db.query('SELECT COUNT(*) AS total FROM productos');
      if (countRows[0].total > 0) {
        return; // Ya inicializada
      }
    }

    console.log('⚙️ Base de datos vacía o nueva detectada. Ejecutando auto-inicialización...');

    const schemaPath = path.join(__dirname, '..', '..', 'database', 'schema.sql');
    const seedPath = path.join(__dirname, '..', '..', 'database', 'seed.sql');

    let schemaSql = fs.readFileSync(schemaPath, 'utf8')
      .replace(/CREATE DATABASE IF NOT EXISTS `tecnm_store`[^;]*;/gi, '')
      .replace(/USE `tecnm_store`;/gi, '');

    await db.query(schemaSql);

    const adminPassword = process.env.ADMIN_DEFAULT_PASSWORD || 'admin123';
    const salt = await bcrypt.genSalt(10);
    const adminHash = await bcrypt.hash(adminPassword, salt);

    let seedSql = fs.readFileSync(seedPath, 'utf8')
      .replace(/USE `tecnm_store`;/gi, '')
      .replace(/SET FOREIGN_KEY_CHECKS\s*=\s*[01];/gi, '')
      .replace(/TRUNCATE TABLE `[^`]+`;/gi, '')
      .replace(
        /'\$2a\$10\$1yK94hZ2lB98gD\.Fw\/ZtB\.Wk2t8xPzMqmH5I3Yx0dKq9r5Rj5kXqC'/g,
        `'${adminHash}'`
      );

    await db.query(seedSql);
    console.log('✔ Tablas y 30 productos inicializados automáticamente en la base de datos.');
  } catch (error) {
    console.error('⚠ No se pudo verificar/auto-inicializar la base de datos:', error.message);
  }
}

module.exports = { ensureDatabaseReady };
