// src/pages/OrderSuccess.jsx
import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import API from '../services/api';

const OrderSuccess = () => {
  const { id } = useParams();
  const [order, setOrder] = useState(null);

  useEffect(() => {
    if (!id) return;
    API.get(`/api/orders/${id}`)
      .then(res => setOrder(res.data.order))
      .catch(err => console.error(err));
  }, [id]);

  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-4">Order placed</h1>
      <p className="mb-6">Thank you for your order. Your order id: <strong>{id}</strong></p>

      {order ? (
        <div className="bg-white p-6 rounded shadow">
          <h3 className="font-semibold mb-2">Order details</h3>
          <p>Status: {order.status}</p>
          <p>Total: ${order.total?.toFixed(2)}</p>
          <div className="mt-4">
            <h4 className="font-semibold">Items:</h4>
            <ul className="list-disc pl-6">
              {order.items.map(it => <li key={it.product}>{it.name} x {it.qty}</li>)}
            </ul>
          </div>
        </div>
      ) : (
        <p>Loading order...</p>
      )}

      <div className="mt-6">
        <Link to="/" className="text-amber-900 underline">Back to home</Link>
      </div>
    </div>
  );
};

export default OrderSuccess;
