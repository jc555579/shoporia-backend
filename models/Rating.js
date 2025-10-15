const mongoose = require('mongoose');

const ratingSchema = new mongoose.Schema({
  product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  stars: { type: Number, min: 1, max: 5, required: true },
  reviewText: { type: String },
  datePosted: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Rating', ratingSchema);
