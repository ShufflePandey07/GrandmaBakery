import React from 'react';
import { Package, ShoppingCart } from 'lucide-react';

const AdminDashboard = () => {
  const quickActions = [
    {
      title: 'Manage Products',
      icon: Package,
      link: '/admin/products',
      color: 'from-blue-500 to-blue-600',
      image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&q=80'
    },
    {
      title: 'Manage Orders',
      icon: ShoppingCart,
      link: '/admin/orders',
      color: 'from-purple-500 to-purple-600',
      image: 'https://images.unsplash.com/photo-1556742502-ec7c0e9f34b1?w=800&q=80'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-slate-100 to-slate-200">
      <div className="bg-gradient-to-r from-slate-800 to-slate-900 text-white">
        <div className="max-w-4xl mx-auto px-4 py-12">
          <h1 className="text-4xl font-bold mb-2">Admin Dashboard</h1>
          <p className="text-slate-300">Manage your store efficiently</p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {quickActions.map((action, index) => {
            const Icon = action.icon;
            return (
              <a
                key={index}
                href={action.link}
                className="group relative overflow-hidden rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300"
              >
                <div className="absolute inset-0">
                  <img 
                    src={action.image} 
                    alt={action.title}
                    className="w-full h-full object-cover opacity-20 group-hover:opacity-30 transition-opacity duration-300"
                  />
                  <div className={`absolute inset-0 bg-gradient-to-br ${action.color} opacity-90`}></div>
                </div>
                <div className="relative p-8 text-white min-h-[200px] flex flex-col justify-center items-center text-center">
                  <div className="mb-4">
                    <Icon className="w-16 h-16" />
                  </div>
                  <h3 className="text-2xl font-bold">{action.title}</h3>
                  <div className="mt-4 flex items-center text-sm font-semibold">
                    <span>Open</span>
                    <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
