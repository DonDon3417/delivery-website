import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

export const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <div className="flex items-center">
            <div className="text-2xl font-bold text-blue-600">logo</div>
          </div>

          {/* Desktop Menu */}
          <nav className="hidden md:flex space-x-8">
            <a href="#home" className="text-gray-700 hover:text-blue-600">Home</a>
            <a href="#services" className="text-gray-700 hover:text-blue-600">Services</a>
            <a href="#pricing" className="text-gray-700 hover:text-blue-600">Pricing</a>
            <a href="#tracking" className="text-gray-700 hover:text-blue-600">Order Tracking</a>
            <a href="#driver" className="text-gray-700 hover:text-blue-600">For Drivers</a>
            <a href="#seller" className="text-gray-700 hover:text-blue-600">For Sellers</a>
            <a href="#about" className="text-gray-700 hover:text-blue-600">About Us</a>
            <a href="#contact" className="text-gray-700 hover:text-blue-600">Contact</a>
          </nav>

          <div className="hidden md:flex items-center space-x-4">
            <button className="text-gray-700 hover:text-blue-600">Login</button>
            <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700">Sign Up</button>
          </div>

          {/* Mobile menu button */}
          <button 
            className="md:hidden" 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden pb-4">
            <div className="flex flex-col space-y-4">
              <a href="#home" className="text-gray-700 hover:text-blue-600">Home</a>
              <a href="#services" className="text-gray-700 hover:text-blue-600">Services</a>
              <a href="#pricing" className="text-gray-700 hover:text-blue-600">Pricing</a>
              <a href="#tracking" className="text-gray-700 hover:text-blue-600">Order Tracking</a>
              <a href="#driver" className="text-gray-700 hover:text-blue-600">For Drivers</a>
              <a href="#seller" className="text-gray-700 hover:text-blue-600">For Sellers</a>
              <a href="#about" className="text-gray-700 hover:text-blue-600">About Us</a>
              <a href="#contact" className="text-gray-700 hover:text-blue-600">Contact</a>
              <div className="pt-4 flex flex-col space-y-4">
                <button className="text-left text-gray-700 hover:text-blue-600">Login</button>
                <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 w-full text-center">
                  Sign Up
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};
