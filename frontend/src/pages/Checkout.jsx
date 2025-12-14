// src/pages/Checkout.jsx
import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import API from '../services/api';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Checkout = () => {
  const { cart, clearCart, getCartTotal } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    fullName: user?.name || '',
    email: user?.email || '',
    phone: '',
    address: '',
    paymentMethod: 'Cash on Delivery'
  });
  const [loading, setLoading] = useState(false);
  const totalAmount = getCartTotal();

  const handleChange = (e) => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!cart.length) return alert('Cart is empty');

    try {
      setLoading(true);
      const payload = {
        items: cart.map(i => ({ product: i._id, name: i.name, price: i.price, qty: i.quantity })),
        fullName: form.fullName,
        email: form.email,
        phone: form.phone,
        address: form.address,
        paymentMethod: form.paymentMethod,
        totalAmount
      };
      const res = await API.post('/api/orders', payload);
      const orderId = res.data.order._id;
      clearCart();
      navigate(`/order-success/${orderId}`);
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || 'Checkout failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-6">Checkout</h1>
      <form onSubmit={handleSubmit} className="space-y-4 bg-white p-6 rounded shadow">
        <div>
          <label className="block text-sm">Full name</label>
          <input name="fullName" value={form.fullName} onChange={handleChange} className="w-full border px-3 py-2 rounded" />
        </div>
        <div>
          <label className="block text-sm">Email</label>
          <input name="email" value={form.email} onChange={handleChange} className="w-full border px-3 py-2 rounded" />
        </div>
        <div>
          <label className="block text-sm">Phone</label>
          <input name="phone" value={form.phone} onChange={handleChange} className="w-full border px-3 py-2 rounded" />
        </div>
        <div>
          <label className="block text-sm">Address</label>
          <textarea name="address" value={form.address} onChange={handleChange} className="w-full border px-3 py-2 rounded" />
        </div>

        <div>
          <label className="block text-sm">Payment method</label>
          <select name="paymentMethod" value={form.paymentMethod} onChange={handleChange} className="w-full border px-3 py-2 rounded">
            <option>Cash on Delivery</option>
          </select>
        </div>

        <div className="flex justify-between items-center">
          <div>
            <p className="text-sm text-gray-600">Total</p>
            <p className="text-xl font-bold">${totalAmount.toFixed(2)}</p>
          </div>
          <button type="submit" disabled={loading} className="bg-amber-900 text-white px-6 py-3 rounded">
            {loading ? 'Placing order...' : 'Place order'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default Checkout;
