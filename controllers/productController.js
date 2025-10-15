const fs = require('fs');
const path = require('path');
const Product = require('../models/Product');

// Sort by category
// category=Bags
// category=Wallet

// Sort by price:
// sortByPrice=asc → lowest to highest
// sortByPrice=desc → highest to lowest

// Sort by date:
// dateAdded=newest → sorts by newest first

// example of url params
// localhost:3000/api/products?sortByPrice=asc&dateAdded=newest
// localhost:3000/api/products?sortByPrice=desc
// localhost:3000/api/products?category=Bags


// GET all products
const getAllProducts = async (req, res) => {
  try {
    const { category, sortByPrice, dateAdded } = req.query;
    const queryObject = {};

    // Filter by category
    if (category) {
      queryObject.category = category;
    }

    // Sorting options
    let sortOptions = {};
    if (sortByPrice) {
      if (sortByPrice.toLowerCase() === 'asc') {
        sortOptions.price = 1; // Lowest to highest
      } else if (sortByPrice.toLowerCase() === 'desc') {
        sortOptions.price = -1; // Highest to lowest
      }
    }

    // Sort by newest date if requested
    if (dateAdded && dateAdded.toLowerCase() === 'newest') {
      sortOptions.dateAdded = -1; // Newest first
    }

    const products = await Product.find(queryObject).sort(sortOptions);

    res.status(200).json({ count: products.length, products });
  } catch (err) {
    res.status(500).json({ message: 'Server Error', error: err.message });
  }
};


// GET single product by ID
const getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product)
      return res.status(404).json({ message: 'Product not found' });
    res.status(200).json(product);
  } catch (err) {
    res.status(500).json({ message: 'Server Error', error: err.message });
  }
};

// CREATE new product (with optional image upload)
const createProduct = async (req, res) => {
  try {
    const { name, description, category, price, quantity } = req.body;

    // Make sure body data exists
    if (!name || !description || !category || !price) {
      return res.status(400).json({ message: 'Missing required fields' });
    }

    const imagePath = req.file ? `/uploads/${req.file.filename}` : null;

    const product = await Product.create({
      name,
      description,
      category,
      price: Number(price),
      quantity: Number(quantity),
      image: imagePath,
    });

    res.status(201).json(product);
  } catch (err) {
    res.status(400).json({ message: 'Bad Request', error: err.message });
  }
};

// UPDATE product (with optional new image)
const updateProduct = async (req, res) => {
  try {
    const updateData = req.body;
    if (req.file) {
      updateData.image = req.file.filename;
    }

    const product = await Product.findByIdAndUpdate(req.params.id, updateData, {
      new: true,
      runValidators: true,
    });

    if (!product)
      return res.status(404).json({ message: 'Product not found' });

    res.status(200).json(product);
  } catch (err) {
    res.status(400).json({ message: 'Bad Request', error: err.message });
  }
};


// DELETE product (and remove its image file)
const deleteProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    // Delete image file if it exists
    if (product.image) {
      const imagePath = path.join(__dirname, '..', product.image);
      fs.access(imagePath, fs.constants.F_OK, (err) => {
        if (!err) {
          fs.unlink(imagePath, (unlinkErr) => {
            if (unlinkErr) {
              console.error('Error deleting image:', unlinkErr.message);
            } else {
              console.log('Image deleted:', imagePath);
            }
          });
        }
      });
    }

    // Delete product from DB
    await Product.findByIdAndDelete(req.params.id);

    res.status(200).json({ message: 'Product and image deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: 'Server Error', error: err.message });
  }
};


module.exports = {
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct
};
