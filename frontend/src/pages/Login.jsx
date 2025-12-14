// // src/pages/Login.jsx
// import React, { useState } from 'react';
// import { useAuth } from '../context/AuthContext';
// import { Link, useNavigate } from 'react-router-dom';

// const Login = () => {
//   const { login } = useAuth();
//   const navigate = useNavigate();
//   const [form, setForm] = useState({ email: '', password: '' });
//   const [loading, setLoading] = useState(false);
//   const [err, setErr] = useState(null);

//   const submit = async (e) => {
//     e.preventDefault();
//     setLoading(true);
//     setErr(null);
//     const res = await login(form.email, form.password);
//     setLoading(false);
//     if (res.success) navigate('/');
//     else setErr(res.message);
//   };

//   return (
//     <div className="max-w-md mx-auto px-4 py-12">
//       <h1 className="text-2xl font-bold mb-4">Login</h1>
//       <form onSubmit={submit} className="space-y-4 bg-white p-6 rounded shadow">
//         {err && <div className="text-red-600">{err}</div>}
//         <div>
//           <label className="block text-sm">Email</label>
//           <input name="email" type="email" value={form.email} onChange={e => setForm(f => ({...f, email: e.target.value}))} className="w-full border px-3 py-2 rounded" required />
//         </div>
//         <div>
//           <label className="block text-sm">Password</label>
//           <input name="password" type="password" value={form.password} onChange={e => setForm(f => ({...f, password: e.target.value}))} className="w-full border px-3 py-2 rounded" required />
//         </div>
//         <button type="submit" disabled={loading} className="bg-amber-900 text-white px-4 py-2 rounded">
//           {loading ? 'Logging in...' : 'Login'}
//         </button>
//       </form>
//       <p className="mt-4">Don't have an account? <Link to="/signup" className="text-amber-900 underline">Sign up</Link></p>
//     </div>
//   );
// };

// export default Login;

// src/pages/Login.jsx
import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Link, useNavigate } from 'react-router-dom';

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState(null);

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErr(null);

    const res = await login(form.email, form.password);

    setLoading(false);

    if (res.success) {
      // Redirect based on role
      if (res.user?.isAdmin) {
        navigate('/admin/dashboard');  // <-- Set your admin path
      } else {
        navigate('/');
      }
    } else {
      setErr(res.message);
    }
  };

  return (
    <div className="max-w-md mx-auto px-4 py-12">
      <h1 className="text-2xl font-bold mb-4">Login</h1>
      <form onSubmit={submit} className="space-y-4 bg-white p-6 rounded shadow">
        {err && <div className="text-red-600">{err}</div>}
        <div>
          <label className="block text-sm">Email</label>
          <input
            name="email"
            type="email"
            value={form.email}
            onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
            className="w-full border px-3 py-2 rounded"
            required
          />
        </div>
        <div>
          <label className="block text-sm">Password</label>
          <input
            name="password"
            type="password"
            value={form.password}
            onChange={(e) => setForm((f) => ({ ...f, password: e.target.value }))}
            className="w-full border px-3 py-2 rounded"
            required
          />
        </div>
        <button
          type="submit"
          disabled={loading}
          className="bg-amber-900 text-white px-4 py-2 rounded"
        >
          {loading ? 'Logging in...' : 'Login'}
        </button>
      </form>
      <p className="mt-4">
        Don't have an account?{' '}
        <Link to="/signup" className="text-amber-900 underline">
          Sign up
        </Link>
      </p>
    </div>
  );
};

export default Login;
