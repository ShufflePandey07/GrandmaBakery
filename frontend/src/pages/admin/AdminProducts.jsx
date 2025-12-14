// src/pages/admin/AdminProducts.jsx
import React, { useEffect, useState } from 'react';
import API from '../../services/api';

const AdminProducts = () => {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({ name: '', description: '', price: 0, category: 'Bread', image: '' });

  const fetch = () => API.get('/api/products').then(r => setProducts(r.data.products)).catch(console.error);

  useEffect(() => { fetch(); }, []);

  const create = async (e) => {
    e.preventDefault();
    try {
      await API.post('/api/products', form);
      setForm({ name: '', description: '', price: 0, category: 'Bread', image: '' });
      fetch();
    } catch (err) { alert(err.response?.data?.message || 'Create failed'); }
  };

  const remove = async (id) => {
    if (!confirm('Delete product?')) return;
    try {
      await API.delete(`/api/products/${id}`);
      fetch();
    } catch (err) { alert('Delete failed'); }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      <h1 className="text-2xl font-bold mb-4">Products</h1>
      <form onSubmit={create} className="bg-white p-4 rounded mb-6 grid grid-cols-1 md:grid-cols-4 gap-2">
        <input placeholder="Name" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} className="border p-2 rounded" required />
        <input placeholder="Price" value={form.price} type="number" onChange={e=>setForm({...form,price:+e.target.value})} className="border p-2 rounded" />
        <select value={form.category} onChange={e=>setForm({...form,category:e.target.value})} className="border p-2 rounded">
          <option>Bread</option><option>Cookies</option><option>Macaron</option><option>Pretzel</option><option>Cupcakes</option><option>Cakes</option>
        </select>
        <input placeholder="Image URL" value={form.image} onChange={e=>setForm({...form,image:e.target.value})} className="border p-2 rounded" />
        <textarea placeholder="Description" value={form.description} onChange={e=>setForm({...form,description:e.target.value})} className="border p-2 rounded md:col-span-4" />
        <button className="bg-amber-900 text-white px-4 py-2 rounded md:col-span-4">Create Product</button>
      </form>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {products.map(p => (
          <div key={p._id} className="bg-white p-4 rounded shadow">
            <img src={p.image || ''} alt={p.name} className="h-36 w-full object-cover rounded mb-2" />
            <h3 className="font-semibold">{p.name}</h3>
            <p className="text-sm text-gray-600">${p.price?.toFixed(2)}</p>
            <p className="text-xs mt-2">{p.description}</p>
            <div className="mt-3 flex gap-2">
              <button onClick={()=>remove(p._id)} className="text-red-600">Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminProducts;
