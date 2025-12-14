// src/pages/Signup.jsx
import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const Signup = () => {
  const { signup } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: ''});
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState(null);

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErr(null);
    const res = await signup(form);
    setLoading(false);
    if (res.success) navigate('/');
    else setErr(res.message);
  };

  return (
    <div className="max-w-md mx-auto px-4 py-12">
      <h1 className="text-2xl font-bold mb-4">Sign Up</h1>
      <form onSubmit={submit} className="space-y-4 bg-white p-6 rounded shadow">
        {err && <div className="text-red-600">{err}</div>}
        <div>
          <label className="block text-sm">Name</label>
          <input name="name" value={form.name} onChange={e => setForm(f => ({...f, name: e.target.value}))} className="w-full border px-3 py-2 rounded" required />
        </div>
        <div>
          <label className="block text-sm">Email</label>
          <input name="email" type="email" value={form.email} onChange={e => setForm(f => ({...f, email: e.target.value}))} className="w-full border px-3 py-2 rounded" required />
        </div>
        <div>
          <label className="block text-sm">Password</label>
          <input name="password" type="password" value={form.password} onChange={e => setForm(f => ({...f, password: e.target.value}))} className="w-full border px-3 py-2 rounded" required />
        </div>
        <button type="submit" disabled={loading} className="bg-amber-900 text-white px-4 py-2 rounded">
          {loading ? 'Signing up...' : 'Sign up'}
        </button>
      </form>
    </div>
  );
};

export default Signup;
