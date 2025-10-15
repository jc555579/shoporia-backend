const Cart = require('../models/Cart');
const Product = require('../models/Product');

// Add or update item in cart
const addToCart = async (req, res) => {
  try {
    const { user, product, quantity } = req.body;

    if (!user || !product || !quantity) {
      return res.status(400).json({ message: 'Missing required fields' });
    }

    const productData = await Product.findById(product);
    if (!productData) {
      return res.status(404).json({ message: 'Product not found' });
    }

    const subtotal = productData.price * quantity;

    // Check if user already has a cart
    let cart = await Cart.findOne({ user });

    if (!cart) {
      // Create new cart
      cart = new Cart({
        user,
        items: [{
          product,
          productName: productData.name,
          price: productData.price,
          quantity,
          subtotal
        }],
        totalAmount: subtotal 
      });
    } else {
      // Find if product already in cart
      const existingItem = cart.items.find(item => item.product.toString() === product);
      if (existingItem) {
        // Update quantity and subtotal
        existingItem.quantity += Number(quantity);
        existingItem.subtotal = existingItem.price * existingItem.quantity;
      } else {
        // Add new item
        cart.items.push({
          product,
          productName: productData.name,
          price: productData.price,
          quantity,
          subtotal
        });
      }
      // Recalculate total
      cart.totalAmount = cart.items.reduce((sum, item) => sum + item.subtotal, 0);
    }

    await cart.save();
    res.status(201).json(cart);
  } catch (err) {
    res.status(400).json({ message: 'Bad Request', error: err.message });
  }
};

// Get cart for user
const getCartByUser = async (req, res) => {
  try {
    const { userId } = req.params;
    const cart = await Cart.findOne({ user: userId }).populate('items.product', 'name price image');
    if (!cart) {
      return res.status(404).json({ message: 'Cart not found' });
    }
    res.status(200).json(cart);
  } catch (err) {
    res.status(500).json({ message: 'Server Error', error: err.message });
  }
};

// Update quantity of an item
const updateCartItem = async (req, res) => {
  try {
    const { userId, productId } = req.params;
    const { quantity } = req.body;

    const cart = await Cart.findOne({ user: userId });
    if (!cart) return res.status(404).json({ message: 'Cart not found' });

    const item = cart.items.find(i => i.product.toString() === productId);
    if (!item) return res.status(404).json({ message: 'Item not found in cart' });

    item.quantity = Number(quantity);
    item.subtotal = item.price * item.quantity;
    cart.totalAmount = cart.items.reduce((sum, i) => sum + i.subtotal, 0);

    await cart.save();
    res.status(200).json(cart);
  } catch (err) {
    res.status(400).json({ message: 'Bad Request', error: err.message });
  }
};

// Remove item from cart
const removeCartItem = async (req, res) => {
  try {
    const { userId, productId } = req.params;
    const cart = await Cart.findOne({ user: userId });
    if (!cart) return res.status(404).json({ message: 'Cart not found' });

    cart.items = cart.items.filter(i => i.product.toString() !== productId);
    cart.totalAmount = cart.items.reduce((sum, i) => sum + i.subtotal, 0);

    await cart.save();
    res.status(200).json({cart, message: "Removed the cart item successfully!"});
  } catch (err) {
    res.status(400).json({ message: 'Bad Request', error: err.message });
  }
};

// Clear cart
const clearCart = async (req, res) => {
  try {
    const { userId } = req.params;
    const cart = await Cart.findOneAndUpdate(
      { user: userId },
      { items: [], totalAmount: 0 },
      { new: true }
    );
    if (!cart) return res.status(404).json({ message: 'Cart not found' });

    res.status(200).json({ message: 'Cart cleared', cart });
  } catch (err) {
    res.status(500).json({ message: 'Server Error', error: err.message });
  }
};

module.exports = {
  addToCart,
  getCartByUser,
  updateCartItem,
  removeCartItem,
  clearCart
};
