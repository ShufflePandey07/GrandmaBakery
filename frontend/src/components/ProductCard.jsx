
import React from "react";
import { Link } from "react-router-dom";

const ProductCard = ({ product }) => {
  return (
    <Link
      to={`/product/${product._id}`}
      className="group block bg-white rounded-lg overflow-hidden shadow-md hover:shadow-2xl transition-all duration-500 border border-gray-100"
    >
      <div className="relative overflow-hidden bg-gradient-to-br from-gray-50 to-gray-100">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
        />
        {product.category && (
          <span className="absolute top-4 left-4 bg-white/95 backdrop-blur-sm text-gray-800 text-xs px-4 py-1.5 rounded-full font-semibold shadow-lg border border-gray-200">
            {product.category}
          </span>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
      </div>
      
      <div className="p-6">
        <h3 className="font-bold text-xl text-gray-900 mb-3 group-hover:text-gray-700 transition-colors duration-300 leading-tight">
          {product.name}
        </h3>
        
        {product.description && (
          <p className="text-gray-500 text-sm mb-4 line-clamp-2 leading-relaxed">
            {product.description}
          </p>
        )}
        
        <div className="flex items-center justify-between pt-4 border-t border-gray-100">
          <div>
            <span className="text-gray-400 text-xs block mb-1">Price</span>
            <span className="text-gray-900 font-bold text-2xl">
              Rs. {product.price}
            </span>
          </div>
          <div className="flex items-center gap-2 text-gray-600 text-sm font-medium group-hover:text-gray-900 transition-colors">
            <span>View Details</span>
            <svg 
              className="w-4 h-4 transform group-hover:translate-x-1 transition-transform duration-300" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;