const db = require('../config/database');

class Order {
  static async createOrderWithClientAndDetails({ clientData, cartItems, idempotencyKey, couponCode = '', notas = '' }) {
    const connection = await db.getConnection();
    try {
      await connection.beginTransaction();

      // 1. Validar que la idempotencyKey no exista ya
      const [existingOrder] = await connection.query(
        'SELECT * FROM pedidos WHERE idempotency_key = ?',
        [idempotencyKey]
      );
      if (existingOrder.length > 0) {
        await connection.rollback();
        return { isExisting: true, order: existingOrder[0] };
      }

      // 2. Insertar o actualizar cliente
      let clienteId;
      const [existingClient] = await connection.query(
        'SELECT id FROM clientes WHERE email = ?',
        [clientData.email.trim().toLowerCase()]
      );

      if (existingClient.length > 0) {
        clienteId = existingClient[0].id;
        await connection.query(
          `UPDATE clientes SET nombre=?, apellido=?, telefono=?, direccion=?, ciudad=?, estado=?, codigo_postal=?
           WHERE id=?`,
          [
            clientData.nombre,
            clientData.apellido,
            clientData.telefono || '',
            clientData.direccion || '',
            clientData.ciudad || '',
            clientData.estado || '',
            clientData.codigo_postal || '',
            clienteId
          ]
        );
      } else {
        const [clientResult] = await connection.query(
          `INSERT INTO clientes (nombre, apellido, email, telefono, direccion, ciudad, estado, codigo_postal)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
          [
            clientData.nombre,
            clientData.apellido,
            clientData.email.trim().toLowerCase(),
            clientData.telefono || '',
            clientData.direccion || '',
            clientData.ciudad || '',
            clientData.estado || '',
            clientData.codigo_postal || ''
          ]
        );
        clienteId = clientResult.insertId;
      }

      // 3. Obtener precios reales y validar stock desde la base de datos
      const productIds = cartItems.map(i => i.id);
      const placeholders = productIds.map(() => '?').join(',');
      const [dbProducts] = await connection.query(
        `SELECT id, sku, nombre, precio, stock, disponible, requiere_talla FROM productos WHERE id IN (${placeholders})`,
        productIds
      );

      const dbProductsMap = new Map();
      dbProducts.forEach(p => dbProductsMap.set(p.id, p));

      let totalCalculado = 0;
      let totalUnidades = 0;
      const verifiedItems = [];

      for (const item of cartItems) {
        const prod = dbProductsMap.get(item.id);
        if (!prod) {
          throw new Error(`El producto ID ${item.id} no existe en la tienda.`);
        }
        if (!prod.disponible) {
          throw new Error(`El producto "${prod.nombre}" no está disponible para la venta.`);
        }
        if (prod.stock < item.cantidad) {
          throw new Error(`Stock insuficiente para "${prod.nombre}". Disponible: ${prod.stock}`);
        }

        const precioReal = Number(prod.precio); // $5.00 MXN almacenado en MySQL
        const cantidad = parseInt(item.cantidad, 10);
        if (!Number.isInteger(cantidad) || cantidad < 1) {
          throw new Error(`Cantidad inválida para "${prod.nombre}".`);
        }

        const subtotal = Number((precioReal * cantidad).toFixed(2));
        totalCalculado += subtotal;
        totalUnidades += cantidad;

        verifiedItems.push({
          producto_id: prod.id,
          sku: prod.sku,
          title: prod.nombre,
          unit_price: precioReal,
          quantity: cantidad,
          subtotal: subtotal,
          talla_seleccionada: item.talla || null
        });
      }

      // Promociones bajas calculadas en servidor (siempre respetando el mínimo de $5.00 MXN de Mercado Pago):
      // 1) Promo Combo TecNM: -$1.00 MXN de ahorro por cada artículo adicional desde la 2.ª unidad
      const comboDiscount = totalUnidades >= 2 ? (totalUnidades - 1) * 1.00 : 0;
      // 2) Cupón opcional TECNM1 o PROMO1: -$1.00 MXN extra si el monto tras combo >= $6.00
      const cleanCoupon = String(couponCode || '').trim().toUpperCase();
      let couponDiscount = 0;
      if ((cleanCoupon === 'TECNM1' || cleanCoupon === 'PROMO1' || cleanCoupon === 'ALI5') && (totalCalculado - comboDiscount) >= 6.00) {
        couponDiscount = 1.00;
      }

      const descuentoTotal = Number((comboDiscount + couponDiscount).toFixed(2));
      const totalFinal = Number(Math.max(5.00, totalCalculado - descuentoTotal).toFixed(2));
      const orderCode = `TECNM-${Date.now()}-${Math.floor(1000 + Math.random() * 9000)}`;
      const promoNote = descuentoTotal > 0
        ? `${notas ? notas + ' | ' : ''}Promo aplicada: -$${descuentoTotal.toFixed(2)} MXN${cleanCoupon ? ` (Cupón ${cleanCoupon})` : ''}`
        : notas;

      // 4. Crear el Pedido en estado 'pendiente'
      const [orderResult] = await connection.query(
        `INSERT INTO pedidos (codigo_pedido, cliente_id, total, estado, idempotency_key, notas)
         VALUES (?, ?, ?, 'pendiente', ?, ?)`,
        [orderCode, clienteId, totalFinal, idempotencyKey, promoNote]
      );
      const pedidoId = orderResult.insertId;

      // 5. Insertar Detalle del Pedido
      for (const vi of verifiedItems) {
        await connection.query(
          `INSERT INTO detalle_pedidos (pedido_id, producto_id, cantidad, precio_unitario, subtotal, talla_seleccionada)
           VALUES (?, ?, ?, ?, ?, ?)`,
          [pedidoId, vi.producto_id, vi.quantity, vi.unit_price, vi.subtotal, vi.talla_seleccionada]
        );
      }

      await connection.commit();

      return {
        isExisting: false,
        pedidoId,
        orderCode,
        subtotalOriginal: Number(totalCalculado.toFixed(2)),
        descuento: descuentoTotal,
        total: totalFinal,
        clienteId,
        items: verifiedItems,
        clientData
      };
    } catch (error) {
      await connection.rollback();
      throw error;
    } finally {
      connection.release();
    }
  }

  static async updateMercadoPagoInfo(orderCode, { mpOrderId, checkoutUrl }) {
    const sql = `
      UPDATE pedidos
      SET mp_order_id = ?, checkout_url = ?
      WHERE codigo_pedido = ?
    `;
    const [result] = await db.query(sql, [mpOrderId, checkoutUrl, orderCode]);
    return result.affectedRows > 0;
  }

  static async updateStatus(orderCode, newStatus, connection = db) {
    const sql = 'UPDATE pedidos SET estado = ? WHERE codigo_pedido = ?';
    const [result] = await connection.query(sql, [newStatus, orderCode]);
    return result.affectedRows > 0;
  }

  static async getByCode(orderCode) {
    const sql = `
      SELECT p.*, c.nombre AS cliente_nombre, c.apellido AS cliente_apellido, c.email AS cliente_email,
             c.telefono AS cliente_telefono, c.direccion AS cliente_direccion
      FROM pedidos p
      INNER JOIN clientes c ON p.cliente_id = c.id
      WHERE p.codigo_pedido = ?
    `;
    const [rows] = await db.query(sql, [orderCode]);
    if (rows.length === 0) return null;

    const order = rows[0];
    const [details] = await db.query(
      `SELECT d.*, pr.nombre AS producto_nombre, pr.sku AS producto_sku, pr.imagen_url
       FROM detalle_pedidos d
       INNER JOIN productos pr ON d.producto_id = pr.id
       WHERE d.pedido_id = ?`,
      [order.id]
    );

    order.items = details;
    return order;
  }

  static async registerPayment({ pedidoId, mpPaymentId, mpOrderId, status, statusDetail, metodoPago, tipoPago, montoPagado, rawPayload }) {
    const sql = `
      INSERT INTO pagos (pedido_id, mp_payment_id, mp_order_id, status, status_detail, metodo_pago, tipo_pago, monto_pagado, raw_payload)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;
    const [result] = await db.query(sql, [
      pedidoId,
      mpPaymentId || null,
      mpOrderId || null,
      status,
      statusDetail || null,
      metodoPago || null,
      tipoPago || null,
      montoPagado,
      JSON.stringify(rawPayload)
    ]);
    return result.insertId;
  }

  static async getOrdersSummary() {
    const [counts] = await db.query(`
      SELECT 
        COUNT(*) AS total_pedidos,
        SUM(CASE WHEN estado = 'pendiente' THEN 1 ELSE 0 END) AS pedidos_pendientes,
        SUM(CASE WHEN estado = 'pagado' THEN 1 ELSE 0 END) AS pedidos_pagados,
        SUM(CASE WHEN estado = 'rechazado' THEN 1 ELSE 0 END) AS pedidos_rechazados,
        SUM(CASE WHEN estado = 'cancelado' THEN 1 ELSE 0 END) AS pedidos_cancelados,
        SUM(CASE WHEN estado = 'pagado' THEN total ELSE 0 END) AS monto_total_ventas
      FROM pedidos
    `);

    const [recentOrders] = await db.query(`
      SELECT p.*, c.nombre AS cliente_nombre, c.apellido AS cliente_apellido, c.email AS cliente_email
      FROM pedidos p
      INNER JOIN clientes c ON p.cliente_id = c.id
      ORDER BY p.created_at DESC
      LIMIT 10
    `);

    return {
      stats: counts[0],
      recent: recentOrders
    };
  }
}

module.exports = Order;
