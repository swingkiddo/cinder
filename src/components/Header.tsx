import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Header: React.FC = () => {
  const location = useLocation();

  return (
    <header className="bg-dark-secondary backdrop-blur-sm border-b border-dark-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3">
            <img 
              src="/images/logo/CINDER_RED.png" 
              alt="Cinder Logo" 
              className="w-8 h-8 object-contain"
            />
            <span className="text-text-primary font-bold text-xl">Cinder</span>
          </Link>

          {/* Navigation */}
          <nav className="hidden md:flex space-x-8">
            <Link
              to="/"
              className={`text-text-secondary hover:text-accent-yellow transition-colors ${
                location.pathname === '/' ? 'text-accent-yellow' : ''
              }`}
            >
              Home
            </Link>
            <Link
              to="/tokens"
              className={`text-text-secondary hover:text-accent-yellow transition-colors ${
                location.pathname === '/tokens' ? 'text-accent-yellow' : ''
              }`}
            >
              Tokens
            </Link>
            <Link
              to="/create"
              className={`text-text-secondary hover:text-accent-yellow transition-colors ${
                location.pathname === '/create' ? 'text-accent-yellow' : ''
              }`}
            >
              Create
            </Link>
          </nav>

          {/* Connect Wallet Button */}
          <button className="bg-accent-yellow text-dark-primary px-4 py-2 rounded-lg font-medium hover:bg-primary-yellow transition-colors shadow-lg">
            Connect Fuel Wallet
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;