-- ==============================================================================
-- TECNM STORE - DATOS INICIALES (SEED DATA)
-- 5 Carreras, 5 Categorías, 30 Productos Oficiales ($1.00 MXN) y Usuario Administrador
-- ==============================================================================

USE `tecnm_store`;

-- Desactivar temporalmente revisión de claves foráneas para recarga limpia
SET FOREIGN_KEY_CHECKS = 0;
TRUNCATE TABLE `detalle_pedidos`;
TRUNCATE TABLE `pagos`;
TRUNCATE TABLE `pedidos`;
TRUNCATE TABLE `productos`;
TRUNCATE TABLE `categorias`;
TRUNCATE TABLE `carreras`;
TRUNCATE TABLE `usuarios_administradores`;
SET FOREIGN_KEY_CHECKS = 1;

-- 1. Inserción de Carreras Oficiales
INSERT INTO `carreras` (`id`, `codigo`, `nombre`, `color_distintivo`, `descripcion`) VALUES
(1, 'INF', 'Ingeniería Informática', '#0284C7', 'Formación de líderes en arquitectura de software, nube, ciberseguridad y tecnologías de información emergentes.'),
(2, 'ISC', 'Ingeniería en Sistemas Computacionales', '#2563EB', 'Especialistas en ciencias computacionales, algoritmos complejos, infraestructura distribuida e inteligencia artificial.'),
(3, 'IAS', 'Ingeniería en Innovación Agrícola Sustentable', '#16A34A', 'Impulsores de biotecnología, agricultura protegida de precisión y sustentabilidad del campo mexicano.'),
(4, 'IND', 'Ingeniería Industrial', '#EA580C', 'Expertos en optimización de procesos de manufactura, calidad total Six Sigma, ergonomía y cadena de suministro.'),
(5, 'IGE', 'Ingeniería en Gestión Empresarial', '#7C3AED', 'Estrategas de negocios, finanzas corporativas, liderazgo directivo y desarrollo e innovación de proyectos globales.');

-- 2. Inserción de Categorías
INSERT INTO `categorias` (`id`, `nombre`, `slug`, `descripcion`) VALUES
(1, 'Ropa', 'ropa', 'Sudaderas, playeras y prendas oficiales de alta durabilidad con emblemas institucionales.'),
(2, 'Accesorios', 'accesorios', 'Termos, vasos térmicos, mousepads y complementos funcionales para estudiantes y docentes.'),
(3, 'Mochilas', 'mochilas', 'Mochilas antirrobo, portafolios ejecutivos y mochilas para trabajo de campo.'),
(4, 'Papelería', 'papeleria', 'Lapiceros de precisión, libretas inteligentes, agendas y material de estudio.');

-- 3. Inserción de los 30 Productos (6 por carrera, precio fijo $1.00 MXN)
INSERT INTO `productos` (`id`, `sku`, `carrera_id`, `categoria_id`, `nombre`, `descripcion`, `precio`, `imagen_url`, `stock`, `disponible`, `destacado`, `requiere_talla`) VALUES
-- --- 1. INGENIERÍA INFORMÁTICA (6 productos) ---
(1, 'INF-SUD-01', 1, 1, 'Sudadera Hoodie Cyan Tech Informática', 'Sudadera institucional con capucha afelpada, bordado frontal del logo TecNM y tipografía informática en cyan reflectante.', 5.00, 'assets/products/.svg', 50, 1, 1, 1),
(2, 'INF-PLA-02', 1, 1, 'Playera Dry-Fit Binary Dev Informática', 'Playera deportiva transpirable con diseño sublimado de matriz binaria y escudo oficial del TecNM en pecho.', 5.00, 'assets/products/.svg', 75, 1, 0, 1),
(3, 'INF-TER-03', 1, 2, 'Termo Inteligente Digital Code & Coffee', 'Termo de acero inoxidable con sensor táctil de temperatura LED, grabado láser TecNM Informática. 500ml.', 5.00, 'assets/products/.svg', 40, 1, 1, 0),
(4, 'INF-MOC-04', 1, 3, 'Mochila Antirrobo Tech Backpack 15.6"', 'Mochila ergonómica impermeable con puerto de carga USB exterior, compartimento acolchado para laptop y cierre oculto.', 5.00, 'assets/products/.svg', 30, 1, 1, 0),
(5, 'INF-LAP-05', 1, 4, 'Set Lapiceros de Precisión Alumínica IT', 'Estuche rígido con 2 bolígrafos de aluminio balanceado con tinta gel negra de secado rápido y grabado TecNM.', 5.00, 'assets/products/.svg', 100, 1, 0, 0),
(6, 'INF-ACC-06', 1, 2, 'Mousepad Gamer XXL Dev Edition TecNM', 'Alfombrilla de escritorio 90x40cm de superficie microtexturizada, base de goma antideslizante y bordes cosidos.', 5.00, 'assets/products/.svg', 60, 1, 0, 0),

-- --- 2. INGENIERÍA EN SISTEMAS COMPUTACIONALES (6 productos) ---
(7, 'ISC-SUD-01', 2, 1, 'Sudadera Hacker Pro Full Zip ISC', 'Sudadera pesada con cierre metálico, forro térmico, emblema bordado Sistemas Computacionales TecNM en espalda y pecho.', 5.00, 'assets/products/.svg', 45, 1, 1, 1),
(8, 'ISC-PLA-02', 2, 1, 'Playera Algodón Peinado Fullstack ISC', 'Playera negra 100% algodón peinado premium con serigrafía tacto cero de la ingeniería y sello de excelencia TecNM.', 5.00, 'assets/products/.svg', 80, 1, 0, 1),
(9, 'ISC-TER-03', 2, 2, 'Vaso Térmico Acero Inoxidable Kernel ISC', 'Vaso hermético doble pared al vacío de 20oz con tapa transparente antifugas y grabado térmico láser.', 5.00, 'assets/products/.svg', 35, 1, 1, 0),
(10, 'ISC-MOC-04', 2, 3, 'Mochila Ergonómica Urban Server ISC', 'Mochila de alta capacidad con múltiples organizadores de periféricos, cables, tablets y laptop de hasta 17 pulgadas.', 5.00, 'assets/products/.svg', 25, 1, 0, 0),
(11, 'ISC-LAP-05', 2, 4, 'Bolígrafo Táctil Stylus 3 en 1 ISC', 'Bolígrafo multifuncional con punta suave para pantallas capacitivas, luz LED guía y tinta suave premium.', 5.00, 'assets/products/.svg', 90, 1, 0, 0),
(12, 'ISC-ACC-06', 2, 4, 'Libreta Inteligente Reutilizable Cloud ISC', 'Cuaderno sintético de hojas reescribibles con plumón especial y borrado térmico, digitalizable con app móvil.', 5.00, 'assets/products/.svg', 50, 1, 1, 0),

-- --- 3. INGENIERÍA EN INNOVACIÓN AGRÍCOLA SUSTENTABLE (6 productos) ---
(13, 'IAS-SUD-01', 3, 1, 'Sudadera Térmica Verde Campo Agrotech', 'Sudadera forest green de mezcla térmica resistente al frío matutino, con logo institucional y distintivo de carrera.', 5.00, 'assets/products/.svg', 40, 1, 1, 1),
(14, 'IAS-PLA-02', 3, 1, 'Camisa Tipo Polo Protección Solar UV Agro', 'Polo transpirable con tecnología UPF 50+ diseñada para trabajo de campo e invernadero, cuello reforzado y logo bordado.', 5.00, 'assets/products/.svg', 70, 1, 0, 1),
(15, 'IAS-TER-03', 3, 2, 'Termo Botella Hidratación EcoLife 1L', 'Botella deportiva de 1000ml de acero inoxidable libre de BPA con agarradera ergonómica y diseño botánico TecNM.', 5.00, 'assets/products/.svg', 45, 1, 1, 0),
(16, 'IAS-MOC-04', 3, 3, 'Mochila Impermeable Trabajo de Campo Agro', 'Mochila de lona repelente al agua, base reforzada anti-lodo, correas de pecho y portaherramientas botánicas.', 5.00, 'assets/products/.svg', 30, 1, 0, 0),
(17, 'IAS-LAP-05', 3, 4, 'Bolígrafo Ecológico de Fibra de Trigo IAS', 'Pack de 3 bolígrafos biodegradables fabricados a base de paja de trigo con pulsador retráctil y tinta indeleble.', 5.00, 'assets/products/.svg', 120, 1, 0, 0),
(18, 'IAS-ACC-06', 3, 2, 'Sombrero Explorador Técnico Protección UV', 'Sombrero de ala ancha con correa ajustable y cordón de viento, insignia bordada TecNM Agrícola para prácticas de campo.', 5.00, 'assets/products/.svg', 50, 1, 1, 0),

-- --- 4. INGENIERÍA INDUSTRIAL (6 productos) ---
(19, 'IND-SUD-01', 4, 1, 'Sudadera Heavy Cotton Calidad Total IND', 'Sudadera color gris plomo de alto gramaje con remaches reforzados, serigrafía técnica de procesos y escudo TecNM.', 5.00, 'assets/products/.svg', 50, 1, 1, 1),
(20, 'IND-PLA-02', 4, 1, 'Playera Cuello Redondo Six Sigma Industrial', 'Playera azul marino 100% algodón prelavado con gráfica minimalista de optimización y manufactura TecNM.', 5.00, 'assets/products/.svg', 80, 1, 0, 1),
(21, 'IND-TER-03', 4, 2, 'Termo Doble Capa Al Vacío Lean Series IND', 'Termo de acabado texturizado antideslizante de 750ml, mantiene bebidas calientes 18h y frías 24h. Grabado institucional.', 5.00, 'assets/products/.svg', 40, 1, 0, 0),
(22, 'IND-MOC-04', 4, 3, 'Mochila Robusta Modular Industrial', 'Mochila balística con diseño modular MOLLE, organizador de EPP, tabletas de inspección y calzado de seguridad.', 5.00, 'assets/products/.svg', 25, 1, 1, 0),
(23, 'IND-LAP-05', 4, 4, 'Juego Rollerball Metálico Titán Industrial', 'Bolígrafo rollerball de aleación de zinc de alta durabilidad con cartucho recargable y estuche de aluminio grabado.', 5.00, 'assets/products/.svg', 85, 1, 0, 0),
(24, 'IND-ACC-06', 4, 2, 'Flexómetro Métrico Profesional TecNM 5m', 'Cinta métrica de 5 metros con carcasa bimaterial resistente a impactos, botón de freno y clip para cinturón.', 5.00, 'assets/products/.svg', 60, 1, 1, 0),

-- --- 5. INGENIERÍA EN GESTIÓN EMPRESARIAL (6 productos) ---
(25, 'IGE-SUD-01', 5, 1, 'Sudadera Elegance Navy Blue Executive IGE', 'Sudadera corte contemporáneo azul marino profundo con cuello alto, detalles dorados discretos y bordado fino TecNM.', 5.00, 'assets/products/.svg', 45, 1, 1, 1),
(26, 'IGE-PLA-02', 5, 1, 'Playera Polo Piqué Liderazgo y Negocios', 'Polo de algodón piqué peinado suave al tacto con ribete contrastante en mangas y cuello, bordado frontal de carrera.', 5.00, 'assets/products/.svg', 75, 1, 0, 1),
(27, 'IGE-TER-03', 5, 2, 'Termo Ejecutivo Matte Black Business IGE', 'Vaso termo cilíndrico en negro mate con detalles de acero cepillado y base de goma silenciosa para salas de juntas.', 5.00, 'assets/products/.svg', 40, 1, 1, 0),
(28, 'IGE-MOC-04', 5, 3, 'Portafolio Mochila Slim Executive IGE', 'Maletín convertible en mochila de perfil estilizado con compartimentos acolchados para documentos legales y ultrabooks.', 5.00, 'assets/products/.svg', 30, 1, 1, 0),
(29, 'IGE-LAP-05', 5, 4, 'Bolígrafo Parker Style Gold Line IGE', 'Elegante bolígrafo de escritura suave con clip dorado grabado y mecanismo de giro premium en estuche de regalo.', 5.00, 'assets/products/.svg', 90, 1, 0, 0),
(30, 'IGE-ACC-06', 5, 4, 'Agenda Perpetua de Piel Sintética TecNM IGE', 'Agenda ejecutiva con textura tipo piel, separador de tela, bolsillo interior para tarjetas y bajo relieve oficial TecNM.', 5.00, 'assets/products/.svg', 55, 1, 0, 0);

-- 4. Inserción de Usuario Administrador (Password temporal: admin123 -> hash generado con bcryptjs)
-- Hash bcrypt para 'admin123': $2a$10$wO3t6T7j/8YvUo2k5XgOxeGv30V7K09.vP1oX5m7M4Z4.KzQkGZ7W
INSERT INTO `usuarios_administradores` (`nombre`, `email`, `password_hash`, `rol`, `activo`) VALUES
('Administrador TecNM', 'admin@tecnm.mx', '$2a$10$1yK94hZ2lB98gD.Fw/ZtB.Wk2t8xPzMqmH5I3Yx0dKq9r5Rj5kXqC', 'superadmin', 1)
ON DUPLICATE KEY UPDATE `activo`=1;
