// import React from 'react';
// import Hero from '../components/Hero';
// import Categories from '../components/Categories';
// import About from '../components/About';
// import Reviews from '../components/Reviews';

// const Home = () => {
//   return (
//     <div>
//       <Hero />
//       <Categories />
//       <About />
//       <Reviews />
//     </div>
//   );
// };

// export default Home;

// src/pages/Home.jsx
import React from 'react';
import Hero from '../components/Hero.jsx';
import Categories from '../components/Categories.jsx';
import About from '../components/About.jsx';
import Reviews from '../components/Reviews.jsx';
import ProductCard from '../components/ProductCard.jsx';
import API from '../services/api';
import { useEffect, useState } from 'react';

const Home = () => {
  const [featured, setFeatured] = useState([]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await API.get('/api/products');
        setFeatured(res.data.products.slice(0, 6));
      } catch (err) {
        console.error(err);
      }
    };
    fetchProducts();
  }, []);

  return (
    <>
      <Hero />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h2 className="text-3xl font-bold mb-6">Featured Products</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {featured.map((p) => <ProductCard key={p._id} product={p} />)}
        </div>
      </div>

      <Categories />
      <About />
      <Reviews />
    </>
  );
};

export default Home;
