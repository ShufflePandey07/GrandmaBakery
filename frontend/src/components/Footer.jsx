import React from 'react';
import { Facebook, Instagram, Twitter, Mail, Phone, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-gradient-to-br from-amber-900 to-amber-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          {/* About */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12.5,1.5 C12.5,1.5 16,4 16,7 C16,8.5 15,9.5 14,10 L14,22 L10,22 L10,10 C9,9.5 8,8.5 8,7 C8,4 11.5,1.5 11.5,1.5 L12.5,1.5 Z"/>
              </svg>
              <div>
                <h3 className="text-xl font-bold">Grandma's Bakery</h3>
              </div>
            </div>
            <p className="text-amber-100 text-sm">
              Serving delicious baked goods with love and tradition since 1999. From our family to yours.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><Link to="/" className="text-amber-100 hover:text-white transition">Home</Link></li>
              <li><Link to="/all-products" className="text-amber-100 hover:text-white transition">All Products</Link></li>
              <li><Link to="/menu" className="text-amber-100 hover:text-white transition">Menu</Link></li>
              <li><Link to="/contact" className="text-amber-100 hover:text-white transition">Contact</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact Us</h4>
            <ul className="space-y-3">
              <li className="flex items-start">
                <MapPin className="w-5 h-5 mr-2 flex-shrink-0 mt-1" />
                <span className="text-amber-100 text-sm">123 Bakery Street, Kathmandu, Nepal</span>
              </li>
              <li className="flex items-center">
                <Phone className="w-5 h-5 mr-2 flex-shrink-0" />
                <span className="text-amber-100 text-sm">+977 1234567890</span>
              </li>
              <li className="flex items-center">
                <Mail className="w-5 h-5 mr-2 flex-shrink-0" />
                <span className="text-amber-100 text-sm">hello@grandmasbakery.com</span>
              </li>
            </ul>
          </div>

          {/* Hours & Social */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Opening Hours</h4>
            <p className="text-amber-100 text-sm mb-2">Monday - Friday: 7:00 AM - 8:00 PM</p>
            <p className="text-amber-100 text-sm mb-4">Saturday - Sunday: 8:00 AM - 9:00 PM</p>
            
            <h4 className="text-lg font-semibold mb-3">Follow Us</h4>
            <div className="flex space-x-4">
              <a href="#" className="bg-white/10 p-2 rounded-full hover:bg-white/20 transition">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="bg-white/10 p-2 rounded-full hover:bg-white/20 transition">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="bg-white/10 p-2 rounded-full hover:bg-white/20 transition">
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-amber-700 mt-8 pt-8 text-center">
          <p className="text-amber-100 text-sm">
            © {new Date().getFullYear()} Grandma's Bakery. All rights reserved. Made with ❤️
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;