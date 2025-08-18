import React from 'react';
import { Globe, Mail, Phone, MapPin, MessageCircle, ArrowUp } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDiscordContact = () => {
    window.open('https://discord.gg/TGUXdv9q9W', '_blank');
  };

  const handleWhatsAppContact = () => {
    const message = "Hi! I'd like to discuss a project with LMB Studio.";
    const whatsappUrl = `https://wa.me/919373594795?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <footer className="bg-gray-900 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-6 py-16">
        {/* Main Footer Content */}
        <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-8 mb-12">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <div className="flex items-center space-x-2 mb-6">
              <div className="w-8 h-8 bg-gradient-to-br from-green-400 to-green-600 rounded-lg flex items-center justify-center">
                <Globe className="w-4 h-4 text-white" />
              </div>
              <span className="text-2xl font-bold text-white">LMB Studio</span>
            </div>
            <p className="text-gray-300 mb-6 leading-relaxed">
              Professional web development and hosting solutions for startups and businesses. 
              We transform your ideas into powerful digital experiences.
            </p>
            <div className="flex space-x-4">
              <button
                onClick={handleDiscordContact}
                className="w-10 h-10 bg-indigo-600 hover:bg-indigo-500 rounded-lg flex items-center justify-center transition-all duration-300 hover:scale-110"
                title="Join our Discord"
              >
                <MessageCircle className="w-5 h-5 text-white" />
              </button>
              <button
                onClick={handleWhatsAppContact}
                className="w-10 h-10 bg-green-600 hover:bg-green-500 rounded-lg flex items-center justify-center transition-all duration-300 hover:scale-110"
                title="Contact on WhatsApp"
              >
                <Phone className="w-5 h-5 text-white" />
              </button>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-6">Quick Links</h3>
            <ul className="space-y-3">
              <li>
                <Link to="/" className="text-gray-300 hover:text-green-400 transition-colors duration-300">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/services" className="text-gray-300 hover:text-green-400 transition-colors duration-300">
                  Our Services
                </Link>
              </li>
              <li>
                <Link to="/portfolio" className="text-gray-300 hover:text-green-400 transition-colors duration-300">
                  Portfolio
                </Link>
              </li>
              <li>
                <Link to="/shop" className="text-gray-300 hover:text-green-400 transition-colors duration-300">
                  Shop
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-gray-300 hover:text-green-400 transition-colors duration-300">
                  About Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-6">Services</h3>
            <ul className="space-y-3">
              <li>
                <Link to="/services" className="text-gray-300 hover:text-green-400 transition-colors duration-300">
                  Web Development
                </Link>
              </li>
              <li>
                <Link to="/services" className="text-gray-300 hover:text-green-400 transition-colors duration-300">
                  UI/UX Design
                </Link>
              </li>
              <li>
                <Link to="/services" className="text-gray-300 hover:text-green-400 transition-colors duration-300">
                  Web Hosting
                </Link>
              </li>
              <li>
                <Link to="/services" className="text-gray-300 hover:text-green-400 transition-colors duration-300">
                  E-commerce Solutions
                </Link>
              </li>
              <li>
                <Link to="/services" className="text-gray-300 hover:text-green-400 transition-colors duration-300">
                  Performance Optimization
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-6">Contact Info</h3>
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-green-400" />
                <span className="text-gray-300">infolmbstudio@gmail.com</span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-green-400" />
                <span className="text-gray-300">+91 9373594795</span>
              </div>
              <div className="flex items-center space-x-3">
                <MapPin className="w-5 h-5 text-green-400" />
                <span className="text-gray-300">India</span>
              </div>
            </div>
            
            {/* Payment Info */}
            <div className="mt-6 p-4 bg-gray-800/50 rounded-lg border border-gray-700">
              <h4 className="text-white font-semibold mb-2">Payment</h4>
              <div className="text-green-400 font-mono text-sm">
                9373594795@yesfam
              </div>
              <div className="text-gray-400 text-xs mt-1">
                UPI ID for payments
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-gray-400 text-sm mb-4 md:mb-0">
              © 2024 LMB Studio. All rights reserved.
            </div>
            <div className="flex items-center space-x-6">
              <Link to="/privacy" className="text-gray-400 hover:text-green-400 text-sm transition-colors duration-300">
                Privacy Policy
              </Link>
              <Link to="/terms" className="text-gray-400 hover:text-green-400 text-sm transition-colors duration-300">
                Terms of Service
              </Link>
              <Link to="/admin/login" className="text-gray-400 hover:text-green-400 text-sm transition-colors duration-300">
                Admin Panel
              </Link>
              <button
                onClick={scrollToTop}
                className="w-10 h-10 bg-gray-800 hover:bg-gray-700 rounded-lg flex items-center justify-center transition-all duration-300 hover:scale-110"
                title="Back to top"
              >
                <ArrowUp className="w-5 h-5 text-gray-400" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;