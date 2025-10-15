const express = require('express');
const router = express.Router();
const upload = require('../middleware/upload');

const {
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
} = require('../controllers/productController');

// ✅ Important: attach Multer BEFORE controller
router.route('/')
  .get(getAllProducts)
  .post(upload.single('image'), createProduct);

router.route('/:id')
  .get(getProductById)
  .patch(upload.single('image'), updateProduct)
  .delete(deleteProduct);

module.exports = router;
