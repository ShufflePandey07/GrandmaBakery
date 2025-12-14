import express from 'express';
import {
  createOrder,
  getUserOrders,
  getAllOrders,
  updateOrderStatus,
  getOrderById
} from '../controllers/orderController.js';
import { auth, adminAuth } from '../middleware/auth.js';

const router = express.Router();

// Create order
router.post('/', auth, createOrder);

// Get logged-in user's orders
router.get('/my-orders', auth, getUserOrders);

// Admin: get all orders
router.get('/all', auth, adminAuth, getAllOrders);

// Admin: update order status
router.put('/:id/status', auth, adminAuth, updateOrderStatus);

// Get order by ID (user must be owner OR admin)
router.get('/:id', auth, getOrderById);

export default router;
