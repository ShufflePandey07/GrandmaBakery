import express from 'express';
import {
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
  getProductsByCategory
} from '../controllers/productController.js';

import { auth, adminAuth } from '../middleware/auth.js';

const router = express.Router();

// Get all products
router.get('/', getAllProducts);

// Get by category
router.get('/category/:category', getProductsByCategory);

// Get ONE product by ID
router.get('/:id', getProductById);

// Admin create product
router.post('/', auth, adminAuth, createProduct);

// Admin update product
router.put('/:id', auth, adminAuth, updateProduct);

// Admin delete product
router.delete('/:id', auth, adminAuth, deleteProduct);

// GET /api/products/:id
router.get("/:id", async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: "Product not found" });
    res.json(product);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});



export default router;
