const express = require('express');
const router = express.Router();
const OrdersController = require('../controllers/ordersController');

router.post('/checkout', OrdersController.createOrder);
router.get('/:code', OrdersController.getByCode);

module.exports = router;
