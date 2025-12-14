import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, User, LogOut, Menu, X, ChevronDown } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { isAuthenticated, isAdmin, logout, user } = useAuth();
  const { getCartCount } = useCart();
  const navigate = useNavigate();

  const categories = ['Bread', 'Cookies', 'Macaron', 'Pretzel', 'Cupcakes', 'Cakes'];

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <div className="text-amber-900">
              <svg className="w-10 h-10" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12.5,1.5 C12.5,1.5 16,4 16,7 C16,8.5 15,9.5 14,10 L14,22 L10,22 L10,10 C9,9.5 8,8.5 8,7 C8,4 11.5,1.5 11.5,1.5 L12.5,1.5 Z M12,8 C12.5523,8 13,7.5523 13,7 C13,6.4477 12.5523,6 12,6 C11.4477,6 11,6.4477 11,7 C11,7.5523 11.4477,8 12,8 Z"/>
              </svg>
            </div>
            <div className="text-2xl font-bold text-amber-900">
              Grandma's<br/>
              <span className="text-sm font-normal">Bakery</span>
            </div>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <Link to="/" className="text-gray-700 hover:text-amber-900 transition">Home</Link>
            
            {/* Menu Dropdown */}
            <div className="relative group">
              <button className="text-gray-700 hover:text-amber-900 transition flex items-center">
                Menu <ChevronDown className="w-4 h-4 ml-1" />
              </button>
              <div className="absolute left-0 mt-2 w-48 bg-white rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300">
                {categories.map((category) => (
                  <Link
                    key={category}
                    to={`/category/${category}`}
                    className="block px-4 py-2 text-gray-700 hover:bg-amber-50 hover:text-amber-900 first:rounded-t-lg last:rounded-b-lg transition"
                  >
                    {category}
                  </Link>
                ))}
              </div>
            </div>

            <Link to="/all-products" className="text-gray-700 hover:text-amber-900 transition">All Products</Link>
            <Link to="/contact" className="text-gray-700 hover:text-amber-900 transition">Contact</Link>
          </div>

          {/* Icons */}
          <div className="flex items-center space-x-4">
            <Link to="/cart" className="relative text-gray-700 hover:text-amber-900 transition">
              <ShoppingCart className="w-6 h-6" />
              {getCartCount() > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {getCartCount()}
                </span>
              )}
            </Link>

            {isAuthenticated ? (
              <div className="relative group">
                <button className="text-gray-700 hover:text-amber-900 transition">
                  <User className="w-6 h-6" />
                </button>
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300">
                  <div className="px-4 py-2 border-b">
                    <p className="text-sm font-semibold text-gray-900">{user?.name}</p>
                    <p className="text-xs text-gray-500">{user?.email}</p>
                  </div>
                  {isAdmin && (
                    <Link
                      to="/admin/dashboard"
                      className="block px-4 py-2 text-gray-700 hover:bg-amber-50 hover:text-amber-900 transition"
                    >
                      Admin Dashboard
                    </Link>
                  )}
                  <Link
                    to="/my-orders"
                    className="block px-4 py-2 text-gray-700 hover:bg-amber-50 hover:text-amber-900 transition"
                  >
                    My Orders
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="w-full text-left px-4 py-2 text-red-600 hover:bg-red-50 rounded-b-lg transition flex items-center"
                  >
                    <LogOut className="w-4 h-4 mr-2" />
                    Logout
                  </button>
                </div>
              </div>
            ) : (
              <Link
                to="/login"
                className="text-gray-700 hover:text-amber-900 transition"
              >
                <User className="w-6 h-6" />
              </Link>
            )}

            {/* Mobile menu button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden text-gray-700"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden pb-4">
            <Link to="/" className="block py-2 text-gray-700 hover:text-amber-900">Home</Link>
            
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="w-full text-left py-2 text-gray-700 hover:text-amber-900 flex items-center justify-between"
            >
              Menu <ChevronDown className={`w-4 h-4 transition-transform ${menuOpen ? 'rotate-180' : ''}`} />
            </button>
            
            {menuOpen && (
              <div className="pl-4">
                {categories.map((category) => (
                  <Link
                    key={category}
                    to={`/category/${category}`}
                    className="block py-2 text-gray-600 hover:text-amber-900"
                    onClick={() => setIsOpen(false)}
                  >
                    {category}
                  </Link>
                ))}
              </div>
            )}

            <Link to="/all-products" className="block py-2 text-gray-700 hover:text-amber-900">All Products</Link>
            <Link to="/contact" className="block py-2 text-gray-700 hover:text-amber-900">Contact</Link>
            
            {isAdmin && (
              <Link to="/admin/dashboard" className="block py-2 text-gray-700 hover:text-amber-900">
                Admin Dashboard
              </Link>
            )}
            
            {isAuthenticated && (
              <Link to="/my-orders" className="block py-2 text-gray-700 hover:text-amber-900">
                My Orders
              </Link>
            )}
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;