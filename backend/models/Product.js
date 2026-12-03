const db = require('../config/database');

class Product {
  static async getAll({ carrera_id, categoria_id, search, limit = 50, offset = 0 }) {
    let sql = `
      SELECT p.*, c.nombre AS carrera_nombre, c.codigo AS carrera_codigo, c.color_distintivo,
             cat.nombre AS categoria_nombre, cat.slug AS categoria_slug
      FROM productos p
      INNER JOIN carreras c ON p.carrera_id = c.id
      INNER JOIN categorias cat ON p.categoria_id = cat.id
      WHERE p.disponible = 1
    `;
    const params = [];

    if (carrera_id) {
      sql += ' AND p.carrera_id = ?';
      params.push(carrera_id);
    }

    if (categoria_id) {
      sql += ' AND p.categoria_id = ?';
      params.push(categoria_id);
    }

    if (search && search.trim() !== '') {
      sql += ' AND (p.nombre LIKE ? OR p.descripcion LIKE ?)';
      params.push(`%${search.trim()}%`, `%${search.trim()}%`);
    }

    sql += ' ORDER BY p.id ASC LIMIT ? OFFSET ?';
    params.push(parseInt(limit, 10), parseInt(offset, 10));

    const [rows] = await db.query(sql, params);
    return rows;
  }

  static async getById(id) {
    const sql = `
      SELECT p.*, c.nombre AS carrera_nombre, c.codigo AS carrera_codigo, c.color_distintivo,
             cat.nombre AS categoria_nombre, cat.slug AS categoria_slug
      FROM productos p
      INNER JOIN carreras c ON p.carrera_id = c.id
      INNER JOIN categorias cat ON p.categoria_id = cat.id
      WHERE p.id = ?
    `;
    const [rows] = await db.query(sql, [id]);
    return rows[0] || null;
  }

  static async getByIds(ids) {
    if (!ids || ids.length === 0) return [];
    const placeholders = ids.map(() => '?').join(',');
    const sql = `
      SELECT id, sku, nombre, precio, stock, disponible, requiere_talla, imagen_url
      FROM productos
      WHERE id IN (${placeholders})
    `;
    const [rows] = await db.query(sql, ids);
    return rows;
  }

  static async updateStock(id, cantidadRestar, connection = db) {
    const sql = 'UPDATE productos SET stock = stock - ? WHERE id = ? AND stock >= ?';
    const [result] = await connection.query(sql, [cantidadRestar, id, cantidadRestar]);
    return result.affectedRows > 0;
  }

  static async getAllForAdmin() {
    const sql = `
      SELECT p.*, c.nombre AS carrera_nombre, cat.nombre AS categoria_nombre
      FROM productos p
      INNER JOIN carreras c ON p.carrera_id = c.id
      INNER JOIN categorias cat ON p.categoria_id = cat.id
      ORDER BY p.id ASC
    `;
    const [rows] = await db.query(sql);
    return rows;
  }
}

module.exports = Product;
