const express = require('express');
const router = express.Router();
const {
  createOrder,
  getAllOrders,
  getUserOrders,
  updateOrderStatus,
  deleteOrder
} = require('../controllers/orderController');

// POST /api/orders
router.post('/', createOrder);

// GET /api/orders (admin)
router.get('/', getAllOrders);

// GET /api/orders/user/:userId
router.get('/:userId', getUserOrders);

// PATCH /api/orders/:orderId/status
router.patch('/:orderId', updateOrderStatus);

// DELETE /api/orders/:orderId
router.delete('/:orderId', deleteOrder);

module.exports = router;
