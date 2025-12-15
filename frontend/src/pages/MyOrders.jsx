// src/pages/MyOrders.jsx
import React, { useEffect, useState } from 'react';
import API from '../services/api';

const MyOrders = () => {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    API.get('/api/orders/my-orders')
      .then(res => setOrders(res.data.orders))
      .catch(err => console.error(err));
  }, []);

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-6">My Orders</h1>
      {orders.length === 0 ? <p>No orders yet.</p> : (
        <div className="space-y-4">
          {orders.map(o => (
            <div key={o._id} className="bg-white p-4 rounded shadow">
              <div className="flex justify-between">
                <div>
                  <p className="font-semibold">Order #{o._id}</p>
                  <p className="text-sm text-gray-600">{new Date(o.createdAt).toLocaleString()}</p>
                </div>
                <div className="text-right">
                  <p className="font-semibold">Rs {o.total?.toFixed(2)}</p>
                  <p className="text-sm">{o.status}</p>
                </div>
              </div>
              <div className="mt-2">
                <ul className="list-disc pl-6">
                  {o.items.map(it => <li key={it.product}>{it.name} x {it.qty}</li>)}
                </ul>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyOrders;
