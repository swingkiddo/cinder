import React, { useState } from 'react';
import TokenCard from '../components/TokenCard';

const TokensPage: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = ['All', 'Hot', 'New', 'Memes', 'Games'];

  const allTokens = [
    {
      name: "BLAZE",
      symbol: "BLAZE", 
      description: "The ultimate burn token 🔥 Watch it ignite!",
      marketCap: "$75.35m",
      volume: "$1.95m",
      holders: 3372,
      category: "Hot"
    },
    {
      name: "ASH",
      symbol: "ASH",
      description: "From flames to fortune ⚡ Rising from ashes",
      marketCap: "$42.19m", 
      volume: "$14.55m",
      holders: 8682,
      category: "Hot"
    },
    {
      name: "EMBER",
      symbol: "EMBER",
      description: "Small spark, big explosion 💎 Diamond burns",
      marketCap: "$6.66m",
      volume: "$1.05m", 
      holders: 3374,
      category: "Hot"
    },
    {
      name: "FLINT",
      symbol: "FLNT",
      description: "Strike a spark, start the fire 🔥",
      marketCap: "$2.44m",
      volume: "$1.72m",
      holders: 1122,
      category: "Memes"
    },
    {
      name: "SPARK",
      symbol: "SPRK",
      description: "Lightning fast burns ⚡ Instant ignition",
      marketCap: "$985.81k",
      volume: "$780.21k",
      holders: 825,
      category: "New"
    },
    {
      name: "INFERNO",
      symbol: "INFR",
      description: "Gaming meets burning 🎮 Level up your burns",
      marketCap: "$1.62m",
      volume: "$498.32k",
      holders: 1084,
      category: "Games"
    },
    {
      name: "SMOLDER",
      symbol: "SMLD",
      description: "Slow burn, big gains 📈 Patient flames",
      marketCap: "$536.90k",
      volume: "$1.10m",
      holders: 699,
      category: "Memes"
    },
    {
      name: "CINDER",
      symbol: "CNDR",
      description: "Platform token 🏛️ Burn to earn governance",
      marketCap: "$322.69k",
      volume: "$671.83k",
      holders: 455,
      category: "New"
    }
  ];

  const filteredTokens = allTokens.filter(token => {
    const matchesCategory = activeCategory === 'All' || token.category === activeCategory;
    const matchesSearch = token.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         token.symbol.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen pt-8 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            🔥 All Tokens
          </h1>
          <p className="text-white/70 text-lg">
            Explore all tokens burning on the platform
          </p>
        </div>

        {/* Search and Filters */}
        <div className="mb-8">
          {/* Search Bar */}
          <div className="mb-6">
            <div className="relative max-w-md mx-auto">
              <input
                type="text"
                placeholder="Search tokens..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-4 py-3 pl-10 bg-primary-dark/40 backdrop-blur-sm text-white placeholder-white/50 border border-white/20 rounded-xl focus:border-primary-yellow focus:outline-none transition-colors"
              />
              <svg className="absolute left-3 top-3.5 w-5 h-5 text-white/50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="m21 21-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-6 py-2 rounded-xl font-medium transition-all ${
                  activeCategory === category
                    ? 'bg-primary-yellow text-primary-dark'
                    : 'bg-primary-dark/40 backdrop-blur-sm text-white border border-white/20 hover:border-white/40'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Results Count */}
        <div className="mb-6">
          <p className="text-white/70 text-center">
            Found {filteredTokens.length} tokens
          </p>
        </div>

        {/* Tokens Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredTokens.map((token, index) => (
            <TokenCard
              key={index}
              name={token.name}
              symbol={token.symbol}
              description={token.description}
              marketCap={token.marketCap}
              volume={token.volume}
              holders={token.holders}
            />
          ))}
        </div>

        {/* Empty State */}
        {filteredTokens.length === 0 && (
          <div className="text-center py-16">
            <div className="w-24 h-24 bg-primary-dark/40 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-12 h-12 text-white/50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="m21 21-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <h3 className="text-white text-xl font-semibold mb-2">No tokens found</h3>
            <p className="text-white/70">Try adjusting your search parameters</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default TokensPage;