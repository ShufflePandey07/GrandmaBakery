// src/pages/Cart.jsx
import React from 'react';
import { useCart } from '../context/CartContext';
import { Link, useNavigate } from 'react-router-dom';

const Cart = () => {
  const { cart, updateQuantity, removeFromCart, getCartTotal } = useCart();
  const navigate = useNavigate();

  const handleCheckout = () => {
    if (!cart.length) return;
    navigate('/checkout');
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-6">Your Cart</h1>
      {cart.length === 0 ? (
        <div>
          <p>Your cart is empty.</p>
          <Link to="/menu" className="text-amber-900 underline mt-4 inline-block">Browse menu</Link>
        </div>
      ) : (
        <div className="space-y-4">
          {cart.map(item => (
            <div key={item._id} className="flex items-center gap-4 bg-white p-4 rounded shadow">
              <img src={item.image || '/placeholder.jpg'} alt={item.name} className="w-20 h-20 object-cover rounded" />
              <div className="flex-1">
                <h3 className="font-semibold">{item.name}</h3>
                <p className="text-sm text-gray-600">${(item.price || 0).toFixed(2)}</p>
                <div className="mt-2 flex items-center gap-2">
                  <button className="px-2 py-1 border" onClick={() => updateQuantity(item._id, item.quantity - 1)}>-</button>
                  <span>{item.quantity}</span>
                  <button className="px-2 py-1 border" onClick={() => updateQuantity(item._id, item.quantity + 1)}>+</button>
                </div>
              </div>
              <div className="text-right">
                <p className="font-semibold">${(item.price * item.quantity).toFixed(2)}</p>
                <button onClick={() => removeFromCart(item._id)} className="text-red-600 mt-2">Remove</button>
              </div>
            </div>
          ))}

          <div className="flex justify-between items-center bg-white p-4 rounded shadow">
            <div>
              <p className="text-sm text-gray-600">Total</p>
              <p className="text-2xl font-bold">${getCartTotal().toFixed(2)}</p>
            </div>
            <div>
              <button onClick={handleCheckout} className="bg-amber-900 text-white px-6 py-3 rounded">Proceed to Checkout</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;
