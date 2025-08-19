import React from 'react';
import { Link } from 'react-router-dom';
import TokenCarousel from '../components/TokenCarousel';

const HomePage: React.FC = () => {
  const featuredTokens = [
    {
      name: "BLAZE",
      symbol: "BLAZE",
      description: "The ultimate burn token 🔥 Watch it ignite!",
      marketCap: "$75.35m",
      volume: "$1.95m",
      holders: 3372
    },
    {
      name: "ASH",
      symbol: "ASH", 
      description: "From flames to fortune ⚡ Rising from ashes",
      marketCap: "$42.19m",
      volume: "$14.55m",
      holders: 8682
    },
    {
      name: "EMBER",
      symbol: "EMBER",
      description: "Small spark, big explosion 💎 Diamond burns",
      marketCap: "$6.66m",
      volume: "$1.05m",
      holders: 3374
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <div className="relative py-[25vh]  px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-4">
            Burn Fast, Win Big
          </h1>
          <p className="text-xl md:text-2xl text-white/80 mb-12 max-w-3xl mx-auto">
            The first meme token launchpad with burn mechanics on Fuel blockchain. 
            Lightning-fast burns, ultra-low fees, maximum gains.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link
              to="/create"
              className="bg-white text-primary-dark px-8 py-4 rounded-xl font-semibold text-lg hover:bg-gray-100 transition-colors shadow-lg"
            >
              🔥 Launch Token
            </Link>
            <Link
              to="/tokens"
              className="bg-primary-dark/40 backdrop-blur-sm text-white px-8 py-4 rounded-xl font-semibold text-lg border border-white/20 hover:border-white/40 transition-colors"
            >
              Explore Tokens
            </Link>
          </div>
        </div>
      </div>

      {/* Featured Tokens Section */}
      <div className="relative bg-primary-dark/20 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              🔥 Trending Burns
            </h2>
            <p className="text-white/70 text-lg">
              The hottest tokens burning their way to success
            </p>
          </div>

          <div className="mb-12">
            <TokenCarousel 
              tokens={featuredTokens}
              autoPlay={true}
              autoPlayInterval={5000}
              itemsPerView={{
                mobile: 1,
                tablet: 2,
                desktop: 3
              }}
            />
          </div>

          <div className="text-center">
            <Link
              to="/tokens"
              className="inline-flex items-center text-primary-yellow hover:text-white transition-colors font-semibold"
            >
              View All Tokens
              <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="bg-primary-dark/40 backdrop-blur-sm rounded-2xl p-8 border border-white/10">
              <div className="text-4xl font-bold text-white mb-2">150+</div>
              <div className="text-white/70">Tokens Burned on Fuel</div>
            </div>
            <div className="bg-primary-dark/40 backdrop-blur-sm rounded-2xl p-8 border border-white/10">
              <div className="text-4xl font-bold text-white mb-2">$5.2M</div>
              <div className="text-white/70">FUEL Volume Burned</div>
            </div>
            <div className="bg-primary-dark/40 backdrop-blur-sm rounded-2xl p-8 border border-white/10">
              <div className="text-4xl font-bold text-white mb-2">12K+</div>
              <div className="text-white/70">Active Fuel Burners</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;