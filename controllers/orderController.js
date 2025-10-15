const Order = require('../models/Order');
const Cart = require('../models/Cart');

// Create a new order
const createOrder = async (req, res) => {
  try {
    const { 
      user: userId, 
      cart, 
      fullName, 
      contactNumber, 
      addressLine, 
      city, 
      province, 
      postalCode 
    } = req.body;

    // Validate required fields
    if (!userId || !cart || !fullName || !contactNumber || !addressLine || !city || !province || !postalCode) {
      return res.status(400).json({ message: 'Missing required fields' });
    }

    // Check if cart exists and has items
    const existingCart = await Cart.findById(cart);
    if (!existingCart) {
      return res.status(404).json({ message: 'Cart not found' });
    }

    // Check if cart is empty
    if (!existingCart.items || existingCart.items.length === 0) {
      return res.status(400).json({ message: 'Cart is empty. Cannot create order.' });
    }

    // Get the default shipping cost from schema
    const shippingCost = Order.schema.path('shippingCost').defaultValue;

    // Calculate totalAmount including shipping
    const totalAmount = existingCart.totalAmount + shippingCost;

    // Create the order
    const newOrder = await Order.create({
      user: userId,
      cart,
      totalAmount,
      fullName,
      contactNumber,
      addressLine,
      city,
      province,
      postalCode,
    });

    // Clear the user's cart
    await Cart.findOneAndUpdate(
      { user: userId },
      { items: [], totalAmount: 0 },
      { new: true }
    );

    res.status(201).json({
      message: 'Order created successfully',
      order: newOrder
    });

  } catch (error) {
    res.status(500).json({ message: 'Error creating order', error: error.message });
  }
};


// Get all orders (for admin)
const getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find()
      .populate('user', 'name email')
      .populate({
        path: 'cart',
        populate: { path: 'items.product', select: 'name price' }
      })
      .sort({ orderDate: -1 });

    res.status(200).json({ count: orders.length, orders });
  } catch (error) {
    res.status(500).json({ message: 'Error fetching orders', error: error.message });
  }
};

// Get orders for a specific user
const getUserOrders = async (req, res) => {
  try {
    const { userId } = req.params;

    const orders = await Order.find({ user: userId })
      .populate({
        path: 'cart',
        populate: { path: 'items.product', select: 'name price' }
      })
      .sort({ orderDate: -1 });

    res.status(200).json({ count: orders.length, orders });
  } catch (error) {
    res.status(500).json({ message: 'Error fetching user orders', error: error.message });
  }
};

// Update order (shipping) status (for admin)
const updateOrderStatus = async (req, res) => {
  try {
    const { orderId } = req.params;
    const { shippingStatus } = req.body;

    const validStatuses = ['Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled'];
    if (!validStatuses.includes(shippingStatus)) {
      return res.status(400).json({ message: 'Invalid order status' });
    }

    const updatedOrder = await Order.findByIdAndUpdate(
      orderId, 
      { shippingStatus }, 
      { new: true }
    );

    if (!updatedOrder) {
      return res.status(404).json({ message: 'Order not found' });
    }

    res.status(200).json({ message: 'Order status updated successfully', order: updatedOrder });
  } catch (error) {
    res.status(500).json({ message: 'Error updating order status', error: error.message });
  }
};

// Delete an order
const deleteOrder = async (req, res) => {
  try {
    const { orderId } = req.params;
    const deletedOrder = await Order.findByIdAndDelete(orderId);

    if (!deletedOrder) {
      return res.status(404).json({ message: 'Order not found' });
    }

    res.status(200).json({ message: 'Order deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting order', error: error.message });
  }
};

module.exports = {
  createOrder,
  updateOrderStatus,
  getAllOrders,
  getUserOrders,
  deleteOrder
};
