import React, { useState, useEffect } from 'react';
import { ArrowRight, Globe, Code, Server } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isActive = (path: string) => {
    return location.pathname === path;
  };

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
      isScrolled ? 'bg-gray-900/95 backdrop-blur-md' : 'bg-transparent'
    }`}>
      <nav className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-br from-green-400 to-green-600 rounded-lg flex items-center justify-center">
              <Globe className="w-4 h-4 text-white" />
            </div>
            <span className="text-2xl font-bold text-white">LMB Studio</span>
          </Link>
          
          <div className="hidden md:flex items-center space-x-8">
            <Link 
              to="/services" 
              className={`transition-colors duration-300 ${
                isActive('/services') ? 'text-green-400' : 'text-gray-300 hover:text-green-400'
              }`}
            >
              Our Services
            </Link>
            <Link 
              to="/portfolio" 
              className={`transition-colors duration-300 ${
                isActive('/portfolio') ? 'text-green-400' : 'text-gray-300 hover:text-green-400'
              }`}
            >
              Portfolio
            </Link>
            <Link 
              to="/shop" 
              className={`transition-colors duration-300 ${
                isActive('/shop') ? 'text-green-400' : 'text-gray-300 hover:text-green-400'
              }`}
            >
              Shop
            </Link>
            <Link 
              to="/about" 
              className={`transition-colors duration-300 ${
                isActive('/about') ? 'text-green-400' : 'text-gray-300 hover:text-green-400'
              }`}
            >
              About Us
            </Link>
            <Link 
              to="/contact" 
              className={`transition-colors duration-300 ${
                isActive('/contact') ? 'text-green-400' : 'text-gray-300 hover:text-green-400'
              }`}
            >
              Contact
            </Link>
          </div>

          <Link to="/shop" className="bg-green-500 hover:bg-green-400 text-white px-6 py-2 rounded-full flex items-center space-x-2 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-green-500/50 shadow-md shadow-green-500/25">
            <span>Get Started</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </nav>
    </header>
  );
};

export default Header;