const express = require('express');
const router = express.Router();
const { createRating, getRatingsByProduct } = require('../controllers/ratingController');

// POST user rating in one product
router.post('/', createRating);

// GET all ratings for one product
router.get('/:productId', getRatingsByProduct);

module.exports = router;
