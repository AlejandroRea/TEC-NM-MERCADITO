/**
 * Script de Inicialización de Base de Datos TecNM Store
 * Lee los archivos schema.sql y seed.sql y los ejecuta secuencialmente sobre MySQL.
 */
const path = require('path');
const fs = require('fs');

// Cargar módulos directamente desde backend/node_modules para portabilidad
const backendModules = path.join(__dirname, '..', 'backend', 'node_modules');
const dotenv = require(path.join(backendModules, 'dotenv'));
dotenv.config({ path: path.join(__dirname, '..', 'backend', '.env') });

const mysql = require(path.join(backendModules, 'mysql2', 'promise'));
const bcrypt = require(path.join(backendModules, 'bcryptjs'));


const dbHost = process.env.DB_HOST || 'localhost';
const dbUser = process.env.DB_USER || 'root';
const dbPassword = process.env.DB_PASSWORD || '';
const dbPort = process.env.DB_PORT || 3306;

async function initDB() {
  console.log('Iniciando conexión a MySQL en', `${dbHost}:${dbPort}...`);
  let connection;
  try {
    // 1. Conexión inicial sin seleccionar base de datos
    connection = await mysql.createConnection({
      host: dbHost,
      user: dbUser,
      password: dbPassword,
      port: dbPort,
      multipleStatements: true
    });
    console.log('✔ Conexión exitosa a MySQL Server.');

    // 2. Leer y ejecutar schema.sql
    const schemaPath = path.join(__dirname, 'schema.sql');
    const schemaSql = fs.readFileSync(schemaPath, 'utf8');
    console.log('Ejecutando schema.sql...');
    await connection.query(schemaSql);
    console.log('✔ Esquema y tablas creadas satisfactoriamente.');

    // 3. Generar hash seguro para admin123
    const adminPassword = process.env.ADMIN_DEFAULT_PASSWORD || 'admin123';
    const salt = await bcrypt.genSalt(10);
    const adminHash = await bcrypt.hash(adminPassword, salt);

    // 4. Leer y preparar seed.sql
    const seedPath = path.join(__dirname, 'seed.sql');
    let seedSql = fs.readFileSync(seedPath, 'utf8');
    // Reemplazar hash para asegurar validez exacta con bcrypt
    seedSql = seedSql.replace(
      /'\$2a\$10\$1yK94hZ2lB98gD\.Fw\/ZtB\.Wk2t8xPzMqmH5I3Yx0dKq9r5Rj5kXqC'/g,
      `'${adminHash}'`
    );

    console.log('Insertando datos semilla (seed.sql)...');
    await connection.query(seedSql);
    console.log('✔ Carreras, categorías, 30 productos y administrador insertados correctamente.');

    // 5. Verificar productos insertados
    const [rows] = await connection.query('SELECT COUNT(*) as total FROM tecnm_store.productos');
    console.log(`\n🎉 Base de datos configurada con éxito: ${rows[0].total} productos cargados.`);
  } catch (error) {
    console.error('❌ Error al inicializar la base de datos:', error.message);
    if (error.code === 'ER_ACCESS_DENIED_ERROR') {
      console.error('Asegúrate de que las credenciales en backend/.env sean correctas.');
    }
    process.exit(1);
  } finally {
    if (connection) await connection.end();
  }
}

initDB();
