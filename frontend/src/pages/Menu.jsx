// import React from 'react';
// import { Link } from 'react-router-dom';

// const Menu = () => {
//   const categories = [
//     {
//       name: 'Bread',
//       image: 'https://images.unsplash.com/photo-1549931319-a545dcf3bc73?w=800&h=600&fit=crop',
//       description: 'Freshly baked breads daily'
//     },
//     {
//       name: 'Cookies',
//       image: 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=800&h=600&fit=crop',
//       description: 'Crunchy and delicious cookies'
//     },
//     {
//       name: 'Macaron',
//       image: 'https://images.unsplash.com/photo-1569864358642-9d1684040f43?w=800&h=600&fit=crop',
//       description: 'Colorful French macarons'
//     },
//     {
//       name: 'Pretzel',
//       image: 'https://images.unsplash.com/photo-1613919247124-f0c90d6e28d2?w=800&h=600&fit=crop',
//       description: 'Soft and salty pretzels'
//     },
//     {
//       name: 'Cupcakes',
//       image: 'https://images.unsplash.com/photo-1426869884541-df7117556757?w=800&h=600&fit=crop',
//       description: 'Moist cupcakes with frosting'
//     },
//     {
//       name: 'Cakes',
//       image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=800&h=600&fit=crop',
//       description: 'Custom and classic cakes'
//     }
//   ];

//   return (
//     <div className="min-h-screen bg-gradient-to-b from-amber-50 to-white py-12">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="text-center mb-12">
//           <h1 className="text-5xl font-script text-amber-900 mb-4">Our Menu</h1>
//           <p className="text-gray-600 max-w-2xl mx-auto">
//             Explore our delicious categories and find your favorite treats
//           </p>
//         </div>

//         <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
//           {categories.map((category) => (
//             <Link
//               key={category.name}
//               to={`/category/${category.name}`}
//               className="group bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300"
//             >
//               <div className="relative overflow-hidden h-64">
//                 <img
//                   src={category.image}
//                   alt={category.name}
//                   className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
//                 />
//                 <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
//                 <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
//                   <h3 className="text-2xl font-bold mb-2">{category.name}</h3>
//                   <p className="text-amber-100">{category.description}</p>
//                 </div>
//               </div>
//             </Link>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Menu;

// src/pages/Menu.jsx
import React, { useEffect, useState } from 'react';
import API from '../services/api';
import ProductCard from '../components/ProductCard';

const Menu = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    API.get('/api/products')
      .then(res => setProducts(res.data.products))
      .catch(err => console.error(err));
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl font-bold mb-6">Menu</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {products.map(p => <ProductCard key={p._id} product={p} />)}
      </div>
    </div>
  );
};

export default Menu;
