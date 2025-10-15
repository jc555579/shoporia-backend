const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },

  // User Info
  fullName: { type: String, required: true },
  contactNumber: { type: String, required: true },
  addressLine: { type: String, required: true },
  city: { type: String, required: true },
  province: { type: String, required: true },
  postalCode: { type: String, required: true },

  // Order info
  cart: { type: mongoose.Schema.Types.ObjectId, ref: 'Cart', required: true },
  shippingCost: { type: Number, default: 50 },
  totalAmount: { type: Number, required: true },
  orderDate: { type: Date, default: Date.now },

  // Shipping/Order status
  shippingStatus: {  
    type: String,
    enum: ['Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled'],
    default: 'Pending'
  }
});

module.exports = mongoose.model('Order', orderSchema);
