# TECNM STORE – Tienda Virtual Institucional

Plataforma de comercio electrónico institucional desarrollada desde cero para el **Tecnológico Nacional de México (TecNM)**, destinada a la comercialización de artículos promocionales y souvenirs oficiales distribuidos entre las 5 principales ingenierías.

---

## 1. Tecnologías Utilizadas

- **Frontend**: HTML5 semántico, CSS3 institucional con diseño responsive (Mobile, Tablet y Desktop), JavaScript moderno vanilla reactivo.
- **Backend**: Node.js, Express.js (Arquitectura modular: controladores, rutas, modelos, servicios, utilidades, middlewares de seguridad como Helmet y CORS).
- **Base de Datos**: MySQL 9.0 con conexión mediante `mysql2/promise`, transacciones ACID y consultas parametrizadas anti SQL Injection.
- **Pasarela de Pago**: Mercado Pago Checkout Pro implementando exclusivamente la **Orders API (`POST /v1/orders`)**, cabeceras `X-Idempotency-Key` (UUID) y Webhooks con validación de firmas criptográficas HMAC-SHA256 (`x-signature`).

---

## 2. Catálogo Oficial (30 Productos / 5 Carreras)

El catálogo incluye **exactamente 30 productos** (6 por cada carrera), todos fijados a precio de pruebas de **\$1.00 MXN** validado estrictamente en servidor:

1. **Ingeniería Informática** (6 artículos): Sudaderas, playeras Dry-Fit, termos digitales con pantalla táctil, mochilas antirrobo tech, lapiceros de aluminio y mousepads XXL.
2. **Ingeniería en Sistemas Computacionales** (6 artículos): Sudaderas hacker pro, playeras fullstack, vasos térmicos de acero, mochilas urban server, bolígrafos táctiles y libretas inteligentes reutilizables.
3. **Ingeniería en Innovación Agrícola Sustentable** (6 artículos): Sudaderas agrotech, polos solares UV UPF 50+, termos ecológicos 1L, mochilas de campo impermeables, bolígrafos de fibra de trigo y sombreros técnicos.
4. **Ingeniería Industrial** (6 artículos): Sudaderas Six Sigma, playeras de manufactura lean, termos titan al vacío, mochilas modulares MOLLE, bolígrafos rollerball y flexómetros de 5m.
5. **Ingeniería en Gestión Empresarial** (6 artículos): Sudaderas ejecutivas navy blue, polos de piqué, termos matte black, portafolios ejecutivos slim, bolígrafos dorados y agendas perpetuas de piel sintética.

---

## 3. Estructura del Proyecto

```text
proyectofinal/
├── backend/
│   ├── config/              # Conexión MySQL pool y config de Mercado Pago
│   ├── controllers/         # Lógica de productos, pedidos, webhook y admin
│   ├── middlewares/         # Autenticación JWT y manejador de errores
│   ├── models/              # Consultas parametrizadas (Product, Order, Admin)
│   ├── routes/              # Endpoints API REST
│   ├── services/            # Integración Orders API Mercado Pago
│   ├── utils/               # Validador de firmas criptográficas Webhook
│   ├── .env.example         # Plantilla de variables de entorno
│   ├── .env                 # Variables de entorno reales
│   ├── server.js            # Punto de entrada de la aplicación
│   └── package.json         # Dependencias del servidor
├── database/
│   ├── schema.sql           # DDL con las 8 tablas relacionales
│   ├── seed.sql             # Semilla de carreras, categorías y 30 productos
│   ├── init_db.js           # Script de inicialización automatizada
│   └── generate_product_images.js # Generador de mockups vectoriales
├── frontend/
│   ├── index.html           # Tienda virtual pública
│   ├── admin.html           # Panel de administración institucional
│   ├── payment-status.html  # Pantalla de confirmación y retorno de pago
│   ├── css/                 # Estilos institucionales y responsive
│   ├── js/                  # Lógica de catálogo, carrito y checkout
│   └── assets/              # Logotipos, banners y 30 mockups de productos
├── .gitignore
└── README.md
```

---

## 4. Instalación y Puesta en Marcha

### Requisitos Previos:
- Node.js (v18 o superior).
- MySQL Server (versión 8.0 o 9.0 activa en el puerto 3306).

### Paso 1: Configurar Variables de Entorno
Copia `backend/.env.example` a `backend/.env` y ajusta las credenciales:
```env
PORT=3000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=tu_contraseña_mysql
DB_NAME=tecnm_store
DB_PORT=3306

JWT_SECRET=clave_secreta_jwt_tecnm
ADMIN_DEFAULT_PASSWORD=admin123

MP_ACCESS_TOKEN=TU_TEST_ACCESS_TOKEN_MERCADO_PAGO
MP_PUBLIC_KEY=TU_TEST_PUBLIC_KEY_MERCADO_PAGO
MP_WEBHOOK_SECRET=TU_WEBHOOK_SECRET
```

### Paso 2: Inicializar la Base de Datos
Ejecuta el script para crear las 8 tablas e insertar los 30 productos:
```bash
node database/init_db.js
```

### Paso 3: Iniciar el Servidor
```bash
cd backend
npm start
```

El sistema estará accesible en:
- **Tienda Pública**: `http://localhost:3000`
- **Panel Administrativo**: `http://localhost:3000/admin.html`
  - Usuario: `admin@tecnm.mx`
  - Contraseña inicial: `admin123`
- **Webhook de Mercado Pago**: `http://localhost:3000/api/webhook/mercadopago`

---

## 5. Flujo de Compra y Pruebas con Mercado Pago

1. Abre `http://localhost:3000`, navega por las carreras o filtra por categorías.
2. Agrega uno o varios productos al carrito interactivo (puedes seleccionar tallas en ropa).
3. Haz clic en **Proceder al Pago Seguro**.
4. Completa los datos del comprador.
5. El servidor calcula los precios en MySQL ($1.00 MXN unitario), registra la orden en estado `pendiente` con `X-Idempotency-Key` y crea la orden en la **Orders API de Mercado Pago (`POST /v1/orders`)**.
6. Se te redirige al entorno de Checkout Pro.
7. Al completarse la transacción, Mercado Pago notifica al webhook con la firma `x-signature`, el backend consulta `GET /v1/orders/{id}`, valida la coincidencia de montos y actualiza el pedido a `pagado` en MySQL.
8. Para pruebas locales sin túnel de internet, la pantalla de estado y el endpoint `/api/webhook/simulate` permiten acreditar el pedido en MySQL directamente.
