# ==============================================================================
# TECNM STORE - ESQUEMA DE BASE DE DATOS RELACIONAL
# ==============================================================================
CREATE DATABASE IF NOT EXISTS `tecnm_store` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE `tecnm_store`;

-- 1. Tabla de Carreras del TecNM
CREATE TABLE IF NOT EXISTS `carreras` (
    `id` INT AUTO_INCREMENT PRIMARY KEY,
    `codigo` VARCHAR(10) NOT NULL UNIQUE,
    `nombre` VARCHAR(120) NOT NULL,
    `color_distintivo` VARCHAR(20) DEFAULT '#1B396A',
    `descripcion` TEXT,
    `activo` TINYINT(1) DEFAULT 1,
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 2. Tabla de Categorías de Productos
CREATE TABLE IF NOT EXISTS `categorias` (
    `id` INT AUTO_INCREMENT PRIMARY KEY,
    `nombre` VARCHAR(60) NOT NULL UNIQUE,
    `slug` VARCHAR(60) NOT NULL UNIQUE,
    `descripcion` VARCHAR(255),
    `activo` TINYINT(1) DEFAULT 1,
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 3. Tabla de Productos Oficiales TecNM (30 productos)
CREATE TABLE IF NOT EXISTS `productos` (
    `id` INT AUTO_INCREMENT PRIMARY KEY,
    `sku` VARCHAR(50) NOT NULL UNIQUE,
    `carrera_id` INT NOT NULL,
    `categoria_id` INT NOT NULL,
    `nombre` VARCHAR(150) NOT NULL,
    `descripcion` TEXT NOT NULL,
    `precio` DECIMAL(10,2) NOT NULL DEFAULT 5.00,
    `imagen_url` VARCHAR(255) NOT NULL,
    `stock` INT NOT NULL DEFAULT 100,
    `disponible` TINYINT(1) DEFAULT 1,
    `destacado` TINYINT(1) DEFAULT 0,
    `requiere_talla` TINYINT(1) DEFAULT 0,
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    CONSTRAINT `fk_prod_carrera` FOREIGN KEY (`carrera_id`) REFERENCES `carreras` (`id`) ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT `fk_prod_categoria` FOREIGN KEY (`categoria_id`) REFERENCES `categorias` (`id`) ON DELETE RESTRICT ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 4. Tabla de Clientes
CREATE TABLE IF NOT EXISTS `clientes` (
    `id` INT AUTO_INCREMENT PRIMARY KEY,
    `nombre` VARCHAR(80) NOT NULL,
    `apellido` VARCHAR(80) NOT NULL,
    `email` VARCHAR(120) NOT NULL,
    `telefono` VARCHAR(20),
    `direccion` VARCHAR(255),
    `ciudad` VARCHAR(100),
    `estado` VARCHAR(100),
    `codigo_postal` VARCHAR(10),
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 5. Tabla de Pedidos
CREATE TABLE IF NOT EXISTS `pedidos` (
    `id` INT AUTO_INCREMENT PRIMARY KEY,
    `codigo_pedido` VARCHAR(64) NOT NULL UNIQUE,
    `cliente_id` INT NOT NULL,
    `total` DECIMAL(10,2) NOT NULL DEFAULT 0.00,
    `estado` ENUM('pendiente', 'pagado', 'rechazado', 'cancelado', 'reembolsado') NOT NULL DEFAULT 'pendiente',
    `mp_order_id` VARCHAR(100) DEFAULT NULL,
    `mp_preference_id` VARCHAR(100) DEFAULT NULL,
    `checkout_url` TEXT DEFAULT NULL,
    `idempotency_key` VARCHAR(64) NOT NULL UNIQUE,
    `notas` TEXT DEFAULT NULL,
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    CONSTRAINT `fk_pedidos_cliente` FOREIGN KEY (`cliente_id`) REFERENCES `clientes` (`id`) ON DELETE RESTRICT ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 6. Tabla de Detalle del Pedido
CREATE TABLE IF NOT EXISTS `detalle_pedidos` (
    `id` INT AUTO_INCREMENT PRIMARY KEY,
    `pedido_id` INT NOT NULL,
    `producto_id` INT NOT NULL,
    `cantidad` INT NOT NULL DEFAULT 1,
    `precio_unitario` DECIMAL(10,2) NOT NULL DEFAULT 5.00,
    `subtotal` DECIMAL(10,2) NOT NULL DEFAULT 5.00,
    `talla_seleccionada` VARCHAR(20) DEFAULT NULL,
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT `fk_det_pedido` FOREIGN KEY (`pedido_id`) REFERENCES `pedidos` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT `fk_det_producto` FOREIGN KEY (`producto_id`) REFERENCES `productos` (`id`) ON DELETE RESTRICT ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 7. Tabla de Pagos y Notificaciones de Mercado Pago
CREATE TABLE IF NOT EXISTS `pagos` (
    `id` INT AUTO_INCREMENT PRIMARY KEY,
    `pedido_id` INT NOT NULL,
    `mp_payment_id` VARCHAR(100) DEFAULT NULL,
    `mp_order_id` VARCHAR(100) DEFAULT NULL,
    `status` VARCHAR(50) NOT NULL,
    `status_detail` VARCHAR(100) DEFAULT NULL,
    `metodo_pago` VARCHAR(50) DEFAULT NULL,
    `tipo_pago` VARCHAR(50) DEFAULT NULL,
    `monto_pagado` DECIMAL(10,2) NOT NULL,
    `moneda` VARCHAR(10) DEFAULT 'MXN',
    `raw_payload` LONGTEXT DEFAULT NULL,
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT `fk_pagos_pedido` FOREIGN KEY (`pedido_id`) REFERENCES `pedidos` (`id`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 8. Tabla de Usuarios Administradores
CREATE TABLE IF NOT EXISTS `usuarios_administradores` (
    `id` INT AUTO_INCREMENT PRIMARY KEY,
    `nombre` VARCHAR(100) NOT NULL,
    `email` VARCHAR(120) NOT NULL UNIQUE,
    `password_hash` VARCHAR(255) NOT NULL,
    `rol` ENUM('superadmin', 'admin', 'operador') DEFAULT 'admin',
    `activo` TINYINT(1) DEFAULT 1,
    `ultimo_acceso` DATETIME DEFAULT NULL,
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
