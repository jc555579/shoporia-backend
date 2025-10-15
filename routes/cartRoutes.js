const express = require('express');
const router = express.Router();
const {
  addToCart,
  getCartByUser,
  updateCartItem,
  removeCartItem,
  clearCart
} = require('../controllers/cartController');

// POST — add to cart
router.post('/', addToCart);

// GET — view cart by user
router.get('/:userId', getCartByUser);

// PATCH — update quantity
router.patch('/:userId/:productId', updateCartItem);

// DELETE — remove single item
router.delete('/:userId/:productId', removeCartItem);

// DELETE — clear entire cart
router.delete('/:userId', clearCart);

module.exports = router;
