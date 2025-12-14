import Order from '../models/orderModel.js';
import Product from '../models/productModel.js';

// Create a new order
export const createOrder = async (req, res) => {
  try {
    const { items, fullName, email, phone, address, paymentMethod, totalAmount } = req.body;

    if (!items || items.length === 0) {
      return res.status(400).json({ message: 'No items in the order' });
    }

    // Optional: validate product ids and prices (lightweight)
    const mappedItems = await Promise.all(items.map(async (i) => {
      // if product id provided, try to find product and confirm price/name if needed
      if (i.product) {
        const product = await Product.findById(i.product).select('name price');
        if (!product) throw new Error(`Product not found: ${i.product}`);
        return {
          product: product._id,
          name: i.name || product.name,
          price: i.price != null ? i.price : product.price,
          qty: i.qty
        };
      } else {
        // guest item without product reference
        return {
          product: null,
          name: i.name,
          price: i.price,
          qty: i.qty
        };
      }
    }));

    const order = new Order({
      user: req.user?._id || null,
      items: mappedItems,
      fullName,
      email,
      phone,
      address,
      paymentMethod,
      total: totalAmount,
      status: "Pending"
    });

    await order.save();

    res.status(201).json({ message: 'Order placed successfully', order });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Get a single order by ID  (needed for OrderSuccess.jsx)
export const getOrderById = async (req, res) => {
  try {
    const order = await Order
      .findById(req.params.id)
      .populate("items.product")
      .populate("user", "name email");

    if (!order) return res.status(404).json({ message: 'Order not found' });

    // allow admin OR owner
    const requesterIsAdmin = req.user?.isAdmin;
    const requesterId = req.user?._id?.toString();
    const ownerId = order.user?._id?.toString();

    if (order.user && ownerId !== requesterId && !requesterIsAdmin) {
      return res.status(403).json({ message: "Unauthorized" });
    }

    res.json({ order });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Get orders of logged-in user
export const getUserOrders = async (req, res) => {
  try {
    const orders = await Order
      .find({ user: req.user._id })
      .sort({ createdAt: -1 });

    res.json({ orders });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Admin: Get all orders
export const getAllOrders = async (req, res) => {
  try {
    const orders = await Order
      .find()
      .populate("user", "name email")
      .sort({ createdAt: -1 });

    res.json({ orders });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Admin: Update order status
export const updateOrderStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const allowed = ['Pending', 'Packing', 'Dispatched', 'Delivered'];

    if (!allowed.includes(status)) {
      return res.status(400).json({ message: 'Invalid status value' });
    }

    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );

    if (!order) return res.status(404).json({ message: 'Order not found' });

    res.json({ message: 'Status updated', order });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};
