import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import API from "../services/api";

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart(); 
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    const loadProduct = async () => {
      console.log("Loading product with ID:", id);
      
      try {
        const res = await API.get(`/api/products/${id}`);
        console.log("API Response:", res.data);
        
        setProduct(res.data.product);
        setError(null);
      } catch (err) {
        console.error("Error loading product:", err);
        console.error("Error response:", err.response?.data);
        setError(err.response?.data?.message || "Failed to load product");
      } finally {
        setLoading(false);
      }
    };
    
    if (id) {
      loadProduct();
    } else {
      console.error("No product ID found!");
      setLoading(false);
    }
  }, [id]);

  const handleAddToCart = () => {
    try {
      addToCart(product, quantity);
      
      alert(`${product.name} added to cart!`);
      navigate("/cart");
    } catch (err) {
      console.error("Error adding to cart:", err);
      alert("Failed to add to cart");
    }
  };

  // Loading state
  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-amber-900"></div>
        <p className="mt-4 text-gray-600">Loading product...</p>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen px-4">
        <div className="bg-red-50 border border-red-200 rounded-lg p-6 max-w-md w-full">
          <h2 className="text-xl font-bold text-red-800 mb-2">Error Loading Product</h2>
          <p className="text-red-600 mb-4">{error}</p>
          <button
            onClick={() => navigate("/all-products")}
            className="bg-amber-900 text-white px-6 py-2 rounded-lg hover:bg-amber-800 transition"
          >
            ← Back to Products
          </button>
        </div>
      </div>
    );
  }

  // Product not found
  if (!product) {
    return (
      <div className="text-center py-20 px-4">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Product not found</h2>
        <p className="text-gray-600 mb-4">The product you're looking for doesn't exist.</p>
        <button
          onClick={() => navigate("/all-products")}
          className="text-amber-900 hover:underline font-semibold"
        >
          ← Back to Products
        </button>
      </div>
    );
  }

  // Check if product is out of stock
  const isOutOfStock = product.outOfStock;

  // Main product display
  return (
    <div className="bg-gray-50 min-h-screen py-8">
      <div className="max-w-6xl mx-auto px-4">
        {/* Breadcrumb */}
        <div className="mb-6 text-sm text-gray-600">
          <button onClick={() => navigate("/")} className="hover:text-amber-900 transition">
            Home
          </button>
          <span className="mx-2">/</span>
          <button onClick={() => navigate("/all-products")} className="hover:text-amber-900 transition">
            Products
          </button>
          <span className="mx-2">/</span>
          <span className="text-gray-900">{product.name}</span>
        </div>

        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 p-8">
            {/* Product Image */}
            <div className="relative">
              <div className="sticky top-8">
                <div className="bg-gray-100 rounded-xl overflow-hidden relative">
                  <img
                    src={product.image || "https://via.placeholder.com/400x400?text=No+Image"}
                    alt={product.name}
                    className="w-full h-96 object-cover"
                    onError={(e) => {
                      e.target.src = "https://via.placeholder.com/400x400?text=Image+Not+Found";
                    }}
                  />
                  {isOutOfStock && (
                    <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
                      <span className="bg-red-600 text-white px-6 py-3 rounded-lg font-bold text-lg">
                        OUT OF STOCK
                      </span>
                    </div>
                  )}
                </div>
                {product.category && (
                  <div className="mt-4 inline-block bg-amber-100 text-amber-900 text-sm px-4 py-2 rounded-full font-medium">
                    {product.category}
                  </div>
                )}
              </div>
            </div>

            {/* Product Info */}
            <div className="flex flex-col">
              <div className="flex items-start justify-between mb-4">
                <h1 className="text-4xl font-bold text-gray-900">
                  {product.name}
                </h1>
                {isOutOfStock && (
                  <span className="bg-red-100 text-red-800 text-xs px-3 py-1 rounded-full font-semibold">
                    Out of Stock
                  </span>
                )}
              </div>

              <div className="flex items-baseline gap-4 mb-6">
                <span className="text-4xl font-bold text-amber-900">
                  Rs. {product.price}
                </span>
              </div>

              {product.description && (
                <div className="mb-8">
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">
                    Description
                  </h3>
                  <p className="text-gray-700 leading-relaxed">
                    {product.description}
                  </p>
                </div>
              )}

              {/* Quantity Selector - Only show if in stock */}
              {!isOutOfStock && (
                <div className="mb-8">
                  <label className="block text-sm font-semibold text-gray-900 mb-3">
                    Quantity
                  </label>
                  <div className="flex items-center gap-4">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="w-10 h-10 rounded-lg border-2 border-gray-300 hover:border-amber-900 flex items-center justify-center font-bold text-gray-700 hover:text-amber-900 transition"
                    >
                      -
                    </button>
                    <span className="text-xl font-semibold text-gray-900 w-12 text-center">
                      {quantity}
                    </span>
                    <button
                      onClick={() => setQuantity(quantity + 1)}
                      className="w-10 h-10 rounded-lg border-2 border-gray-300 hover:border-amber-900 flex items-center justify-center font-bold text-gray-700 hover:text-amber-900 transition"
                    >
                      +
                    </button>
                  </div>
                </div>
              )}

              {/* Add to Cart Button */}
              <button
                onClick={handleAddToCart}
                disabled={isOutOfStock}
                className={`w-full px-8 py-4 rounded-xl font-semibold text-lg transition-all shadow-lg
                  ${isOutOfStock 
                    ? 'bg-gray-400 text-gray-200 cursor-not-allowed' 
                    : 'bg-amber-900 text-white hover:bg-amber-800 hover:shadow-xl transform hover:-translate-y-0.5 active:translate-y-0'
                  }`}
              >
                {isOutOfStock ? 'Out of Stock' : 'Add to Cart'}
              </button>

              {isOutOfStock && (
                <p className="mt-4 text-center text-sm text-gray-600">
                  This item is currently unavailable. Please check back later.
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;