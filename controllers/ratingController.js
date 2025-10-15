const Rating = require('../models/Rating');

// POST - Create a new rating
const createRating = async (req, res) => {
  try {
    const { product, user, stars, reviewText } = req.body;

    if (!product || !user || !stars) {
      return res.status(400).json({ message: 'Product, user, and stars are required' });
    }

    const rating = await Rating.create({
      product,
      user,
      stars,
      reviewText
    });

    res.status(201).json(rating);
  } catch (err) {
    res.status(400).json({ message: 'Bad Request', error: err.message });
  }
};

// GET - Get all ratings for a specific product
const getRatingsByProduct = async (req, res) => {
  try {
    const { productId } = req.params;

    const ratings = await Rating.find({ product: productId })
      .populate('user', 'name email') // optional
      .populate('product', 'name category'); // optional

    res.status(200).json({
      count: ratings.length,
      ratings
    });
  } catch (err) {
    res.status(500).json({ message: 'Server Error', error: err.message });
  }
};

module.exports = { createRating, getRatingsByProduct };
