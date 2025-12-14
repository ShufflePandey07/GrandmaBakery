// src/pages/admin/AdminDashboard.jsx
import React from 'react';
import { Link } from 'react-router-dom';

const AdminDashboard = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <h1 className="text-2xl font-bold mb-4">Admin Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Link to="/admin/products" className="p-4 bg-white rounded shadow text-center">Manage Products</Link>
        <Link to="/admin/orders" className="p-4 bg-white rounded shadow text-center">Manage Orders</Link>
      </div>
    </div>
  );
};

export default AdminDashboard;
