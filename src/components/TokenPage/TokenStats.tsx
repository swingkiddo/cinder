import React from 'react';
import { TokenDetails } from '../../types/token';

interface TokenStatsProps {
  token: TokenDetails;
}

const TokenStats: React.FC<TokenStatsProps> = ({ token }) => {
  const formatNumber = (num: string) => {
    const n = parseFloat(num);
    if (n >= 1e9) return `${(n / 1e9).toFixed(2)}B`;
    if (n >= 1e6) return `${(n / 1e6).toFixed(2)}M`;
    if (n >= 1e3) return `${(n / 1e3).toFixed(2)}K`;
    return n.toFixed(6);
  };

  const formatCurrency = (num: string) => {
    const n = parseFloat(num);
    if (n >= 1e6) return `$${(n / 1e6).toFixed(2)}M`;
    if (n >= 1e3) return `$${(n / 1e3).toFixed(2)}K`;
    return `$${n.toFixed(2)}`;
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      <div className="bg-primary-dark/40 backdrop-blur-sm rounded-xl p-4 border border-white/10">
        <h3 className="text-gray-300 text-sm mb-1">Current Price</h3>
        <p className="text-white text-lg font-semibold">{formatNumber(token.currentPrice)} FUEL</p>
      </div>

      <div className="bg-primary-dark/40 backdrop-blur-sm rounded-xl p-4 border border-white/10">
        <h3 className="text-gray-300 text-sm mb-1">Market Cap</h3>
        <p className="text-white text-lg font-semibold">{formatCurrency(token.marketCap)}</p>
      </div>

      <div className="bg-primary-dark/40 backdrop-blur-sm rounded-xl p-4 border border-white/10">
        <h3 className="text-gray-300 text-sm mb-1">🔥 Total Burned</h3>
        <p className="text-primary-yellow text-lg font-semibold">{formatNumber(token.totalBurned)} {token.symbol}</p>
        <p className="text-gray-400 text-xs">Burn Rate: {token.burnRate}%</p>
      </div>

      <div className="bg-primary-dark/40 backdrop-blur-sm rounded-xl p-4 border border-white/10">
        <h3 className="text-gray-300 text-sm mb-1">Holders</h3>
        <p className="text-white text-lg font-semibold">{token.totalHolders.toLocaleString()}</p>
      </div>

      <div className="bg-primary-dark/40 backdrop-blur-sm rounded-xl p-4 border border-white/10">
        <h3 className="text-gray-300 text-sm mb-1">Total Supply</h3>
        <p className="text-white text-lg font-semibold">{formatNumber(token.totalSupply)} {token.symbol}</p>
      </div>

      <div className="bg-primary-dark/40 backdrop-blur-sm rounded-xl p-4 border border-white/10">
        <h3 className="text-gray-300 text-sm mb-1">Circulating Supply</h3>
        <p className="text-white text-lg font-semibold">{formatNumber(token.circulatingSupply)} {token.symbol}</p>
      </div>

      <div className="bg-primary-dark/40 backdrop-blur-sm rounded-xl p-4 border border-white/10">
        <h3 className="text-gray-300 text-sm mb-1">Volume (24h)</h3>
        <p className="text-white text-lg font-semibold">{formatCurrency(token.totalVolume)}</p>
      </div>

      <div className="bg-primary-dark/40 backdrop-blur-sm rounded-xl p-4 border border-white/10">
        <h3 className="text-gray-300 text-sm mb-1">Progress to DEX</h3>
        <div className="mt-2">
          <div className="w-full bg-gray-700 rounded-full h-2 mb-1">
            <div 
              className="bg-primary-yellow h-full rounded-full transition-all duration-500"
              style={{ width: `${token.progressToDex}%` }}
            />
          </div>
          <p className="text-primary-yellow text-sm font-semibold">{token.progressToDex}%</p>
        </div>
      </div>
    </div>
  );
};

export default TokenStats;