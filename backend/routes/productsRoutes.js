const express = require('express');
const router = express.Router();
const ProductsController = require('../controllers/productsController');

router.get('/', ProductsController.getAll);
router.get('/carreras', ProductsController.getCarreras);
router.get('/categorias', ProductsController.getCategorias);
router.get('/:id', ProductsController.getById);

module.exports = router;
