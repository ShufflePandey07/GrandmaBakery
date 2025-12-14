// src/pages/CategoryProducts.jsx
import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import API from '../services/api';
import ProductCard from '../components/ProductCard';

const CategoryProducts = () => {
  const { category } = useParams();
  const [products, setProducts] = useState([]);

  useEffect(() => {
    API.get(`/api/products/category/${encodeURIComponent(category)}`)
      .then(res => setProducts(res.data.products))
      .catch(err => console.error(err));
  }, [category]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl font-bold mb-6">Category: {category}</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {products.length ? products.map(p => <ProductCard key={p._id} product={p} />)
          : <p>No products in this category.</p>}
      </div>
    </div>
  );
};

export default CategoryProducts;
