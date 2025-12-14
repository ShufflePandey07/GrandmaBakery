import mongoose from 'mongoose';

const OrderSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  fullName: String,
  email: String,
  phone: String,
  address: String,
  paymentMethod: String,
  isPaid: { type: Boolean, default: false },
  items: [
    {
      product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', default: null },
      name: String,
      price: Number,
      qty: Number
    }
  ],
  total: Number,
  status: {
    type: String,
    enum: ['Pending', 'Packing', 'Dispatched', 'Delivered'],
    default: 'Pending'
  }
}, { timestamps: true });

const Order = mongoose.model('Order', OrderSchema);
export default Order;
