const Admin = require('../models/Admin');
const Order = require('../models/Order');
const Product = require('../models/Product');
const db = require('../config/database');
const jwt = require('jsonwebtoken');

class AdminController {
  static async login(req, res, next) {
    try {
      const { email, password } = req.body;
      if (!email || !password) {
        return res.status(400).json({
          success: false,
          message: 'Email y contraseña requeridos'
        });
      }

      const admin = await Admin.findByEmail(email);
      if (!admin) {
        return res.status(401).json({
          success: false,
          message: 'Credenciales inválidas'
        });
      }

      const isMatch = await Admin.verifyPassword(password, admin.password_hash);
      if (!isMatch) {
        return res.status(401).json({
          success: false,
          message: 'Credenciales inválidas'
        });
      }

      await Admin.updateLastLogin(admin.id);

      const secret = process.env.JWT_SECRET || 'tecnm_super_secret_jwt_token_key_2026_secure';
      const token = jwt.sign(
        { id: admin.id, email: admin.email, rol: admin.rol, nombre: admin.nombre },
        secret,
        { expiresIn: process.env.JWT_EXPIRES_IN || '24h' }
      );

      res.json({
        success: true,
        message: 'Bienvenido al panel institucional',
        token,
        admin: {
          id: admin.id,
          nombre: admin.nombre,
          email: admin.email,
          rol: admin.rol
        }
      });
    } catch (error) {
      next(error);
    }
  }

  static async getDashboardMetrics(req, res, next) {
    try {
      const summary = await Order.getOrdersSummary();
      const [stockStats] = await db.query(`
        SELECT COUNT(*) as total_catalogo, SUM(stock) as stock_total_unidades FROM productos
      `);

      res.json({
        success: true,
        data: {
          ...summary,
          catalog: stockStats[0]
        }
      });
    } catch (error) {
      next(error);
    }
  }

  static async getAllOrders(req, res, next) {
    try {
      const [orders] = await db.query(`
        SELECT p.*, c.nombre AS cliente_nombre, c.apellido AS cliente_apellido, c.email AS cliente_email,
               c.telefono AS cliente_telefono,
               (SELECT COUNT(*) FROM detalle_pedidos WHERE pedido_id = p.id) as total_articulos
        FROM pedidos p
        INNER JOIN clientes c ON p.cliente_id = c.id
        ORDER BY p.id DESC
      `);

      res.json({
        success: true,
        count: orders.length,
        data: orders
      });
    } catch (error) {
      next(error);
    }
  }

  static async getAllProducts(req, res, next) {
    try {
      const products = await Product.getAllForAdmin();
      res.json({
        success: true,
        count: products.length,
        data: products
      });
    } catch (error) {
      next(error);
    }
  }

  static async updateProductStock(req, res, next) {
    try {
      const { id } = req.params;
      const { stock, disponible } = req.body;

      await db.query(
        'UPDATE productos SET stock = COALESCE(?, stock), disponible = COALESCE(?, disponible) WHERE id = ?',
        [stock !== undefined ? stock : null, disponible !== undefined ? disponible : null, id]
      );

      res.json({
        success: true,
        message: 'Inventario de producto actualizado correctamente'
      });
    } catch (error) {
      next(error);
    }
  }

  static async getAllClients(req, res, next) {
    try {
      const [clients] = await db.query(`
        SELECT c.*, COUNT(p.id) AS total_compras, COALESCE(SUM(p.total), 0) AS total_gastado
        FROM clientes c
        LEFT JOIN pedidos p ON c.id = p.cliente_id AND p.estado = 'pagado'
        GROUP BY c.id
        ORDER BY total_gastado DESC
      `);

      res.json({
        success: true,
        data: clients
      });
    } catch (error) {
      next(error);
    }
  }
}

module.exports = AdminController;
