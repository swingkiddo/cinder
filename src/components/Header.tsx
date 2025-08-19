import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Header: React.FC = () => {
  const location = useLocation();

  return (
    <header className="bg-primary-dark/20 backdrop-blur-sm border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3">
            <img 
              src="/images/logo/CINDER_YELLOW.png" 
              alt="Cinder Logo" 
              className="w-8 h-8 object-contain"
            />
            <span className="text-white font-bold text-xl">Cinder</span>
          </Link>

          {/* Navigation */}
          <nav className="hidden md:flex space-x-8">
            <Link
              to="/"
              className={`text-white hover:text-primary-yellow transition-colors ${
                location.pathname === '/' ? 'text-primary-yellow' : ''
              }`}
            >
              Home
            </Link>
            <Link
              to="/tokens"
              className={`text-white hover:text-primary-yellow transition-colors ${
                location.pathname === '/tokens' ? 'text-primary-yellow' : ''
              }`}
            >
              Tokens
            </Link>
            <Link
              to="/create"
              className={`text-white hover:text-primary-yellow transition-colors ${
                location.pathname === '/create' ? 'text-primary-yellow' : ''
              }`}
            >
              Create
            </Link>
          </nav>

          {/* Connect Wallet Button */}
          <button className="bg-white text-primary-dark px-4 py-2 rounded-lg font-medium hover:bg-gray-100 transition-colors">
            Connect Fuel Wallet
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;