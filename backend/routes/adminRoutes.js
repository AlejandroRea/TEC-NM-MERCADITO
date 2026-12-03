const express = require('express');
const router = express.Router();
const AdminController = require('../controllers/adminController');
const { authenticateAdmin } = require('../middlewares/authMiddleware');

router.post('/login', AdminController.login);
router.get('/dashboard', authenticateAdmin, AdminController.getDashboardMetrics);
router.get('/orders', authenticateAdmin, AdminController.getAllOrders);
router.get('/products', authenticateAdmin, AdminController.getAllProducts);
router.put('/products/:id/stock', authenticateAdmin, AdminController.updateProductStock);
router.get('/clients', authenticateAdmin, AdminController.getAllClients);

module.exports = router;
