const path = require('path');
const backendModules = path.join(__dirname, '..', 'backend', 'node_modules');
const mysql = require(path.join(backendModules, 'mysql2', 'promise'));
const dotenv = require(path.join(backendModules, 'dotenv'));
dotenv.config({ path: path.join(__dirname, '..', 'backend', '.env') });

(async () => {
  const conn = await mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME
  });
  await conn.query("UPDATE productos SET imagen_url = REPLACE(imagen_url, '.png', '.svg')");
  const [rows] = await conn.query('SELECT id, sku, imagen_url FROM productos LIMIT 5');
  console.log('Rutas de productos actualizadas a SVG:');
  console.table(rows);
  await conn.end();
})();
