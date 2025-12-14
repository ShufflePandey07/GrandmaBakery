// src/pages/admin/AdminOrders.jsx
import React, { useEffect, useState } from 'react';
import API from '../../services/api';

const AdminOrders = () => {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    API.get('/api/orders/all')
      .then(res => setOrders(res.data.orders))
      .catch(err => console.error(err));
  }, []);

  const updateStatus = async (id, status) => {
    try {
      await API.put(`/api/orders/${id}/status`, { status });
      setOrders(prev => prev.map(o => o._id === id ? { ...o, status } : o));
    } catch (err) {
      alert('Update failed');
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      <h1 className="text-2xl font-bold mb-4">All Orders</h1>
      <div className="space-y-4">
        {orders.map(o => (
          <div key={o._id} className="bg-white p-4 rounded shadow">
            <div className="flex justify-between">
              <div>
                <p className="font-semibold">#{o._id}</p>
                <p className="text-sm text-gray-600">{o.user?.name} — {o.email}</p>
              </div>
              <div className="text-right">
                <p className="font-semibold">${o.total?.toFixed(2)}</p>
                <p className="text-sm">{o.status}</p>
              </div>
            </div>
            <div className="mt-3 flex gap-2">
              {['Pending','Packing','Dispatched','Delivered'].map(s => (
                <button key={s} onClick={() => updateStatus(o._id, s)} className="px-2 py-1 border rounded text-sm">{s}</button>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminOrders;
