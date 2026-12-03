const Product = require('../models/Product');
const db = require('../config/database');

class ProductsController {
  static async getAll(req, res, next) {
    try {
      const { carrera_id, categoria_id, search, limit, offset } = req.query;
      const products = await Product.getAll({
        carrera_id: carrera_id ? parseInt(carrera_id, 10) : null,
        categoria_id: categoria_id ? parseInt(categoria_id, 10) : null,
        search,
        limit: limit ? parseInt(limit, 10) : 50,
        offset: offset ? parseInt(offset, 10) : 0
      });

      res.json({
        success: true,
        count: products.length,
        data: products
      });
    } catch (error) {
      next(error);
    }
  }

  static async getById(req, res, next) {
    try {
      const { id } = req.params;
      const product = await Product.getById(id);
      if (!product) {
        return res.status(404).json({
          success: false,
          message: 'Producto institucional no encontrado'
        });
      }
      res.json({
        success: true,
        data: product
      });
    } catch (error) {
      next(error);
    }
  }

  static async getCarreras(req, res, next) {
    try {
      const [carreras] = await db.query('SELECT * FROM carreras WHERE activo = 1 ORDER BY id ASC');
      res.json({
        success: true,
        data: carreras
      });
    } catch (error) {
      next(error);
    }
  }

  static async getCategorias(req, res, next) {
    try {
      const [categorias] = await db.query('SELECT * FROM categorias WHERE activo = 1 ORDER BY id ASC');
      res.json({
        success: true,
        data: categorias
      });
    } catch (error) {
      next(error);
    }
  }
}

module.exports = ProductsController;
