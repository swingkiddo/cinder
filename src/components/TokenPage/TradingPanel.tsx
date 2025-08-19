import React, { useState } from 'react';
import { TokenDetails } from '../../types/token';

interface TradingPanelProps {
  token: TokenDetails;
}

const TradingPanel: React.FC<TradingPanelProps> = ({ token }) => {
  const [tradeType, setTradeType] = useState<'buy' | 'sell'>('buy');
  const [fuelAmount, setFuelAmount] = useState('');
  const [tokenAmount, setTokenAmount] = useState('');
  const [isTrading, setIsTrading] = useState(false);

  const handleTrade = async () => {
    setIsTrading(true);
    // Simulate trading
    await new Promise(resolve => setTimeout(resolve, 2000));
    alert(`🔥 ${tradeType === 'buy' ? 'Bought' : 'Sold'} ${tokenAmount} ${token.symbol}!`);
    setIsTrading(false);
    setFuelAmount('');
    setTokenAmount('');
  };

  const estimateTokens = (fuel: string) => {
    if (!fuel || fuel === '0') return '0';
    const fuelNum = parseFloat(fuel);
    const priceNum = parseFloat(token.currentPrice);
    return (fuelNum / priceNum).toFixed(6);
  };

  const estimateFuel = (tokens: string) => {
    if (!tokens || tokens === '0') return '0';
    const tokensNum = parseFloat(tokens);
    const priceNum = parseFloat(token.currentPrice);
    return (tokensNum * priceNum).toFixed(6);
  };

  const handleFuelChange = (value: string) => {
    setFuelAmount(value);
    setTokenAmount(estimateTokens(value));
  };

  const handleTokenChange = (value: string) => {
    setTokenAmount(value);
    setFuelAmount(estimateFuel(value));
  };

  return (
    <div className="bg-primary-dark/40 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
      <h2 className="text-xl font-bold text-white mb-4">🔥 Quick Actions</h2>
      
      {/* Trade Type Selector */}
      <div className="flex gap-2 mb-4">
        <button
          onClick={() => setTradeType('buy')}
          className={`flex-1 py-2 px-4 rounded-lg font-medium transition-colors ${
            tradeType === 'buy'
              ? 'bg-green-600 text-white'
              : 'bg-white/10 text-gray-300 hover:bg-white/20'
          }`}
        >
          Buy
        </button>
        <button
          onClick={() => setTradeType('sell')}
          className={`flex-1 py-2 px-4 rounded-lg font-medium transition-colors ${
            tradeType === 'sell'
              ? 'bg-red-600 text-white'
              : 'bg-white/10 text-gray-300 hover:bg-white/20'
          }`}
        >
          Sell
        </button>
      </div>

      {/* From Input */}
      <div className="mb-4">
        <label className="block text-gray-300 text-sm mb-2">
          From {tradeType === 'buy' ? '(FUEL)' : `(${token.symbol})`}
        </label>
        <div className="relative">
          <input
            type="number"
            value={tradeType === 'buy' ? fuelAmount : tokenAmount}
            onChange={(e) => tradeType === 'buy' ? handleFuelChange(e.target.value) : handleTokenChange(e.target.value)}
            placeholder="0.000"
            className="w-full px-4 py-3 bg-white/10 text-white placeholder-white/50 border border-white/20 rounded-xl focus:border-primary-yellow focus:outline-none transition-colors"
          />
          <div className="absolute right-3 top-3 text-gray-400 text-sm">
            Balance: 0.000
          </div>
        </div>
        <button className="text-primary-yellow text-sm mt-1 hover:text-white transition-colors">
          MAX
        </button>
      </div>

      {/* To Input */}
      <div className="mb-6">
        <label className="block text-gray-300 text-sm mb-2">
          To {tradeType === 'buy' ? `(${token.symbol})` : '(FUEL)'} (Estimated)
        </label>
        <div className="relative">
          <input
            type="number"
            value={tradeType === 'buy' ? tokenAmount : fuelAmount}
            onChange={(e) => tradeType === 'buy' ? handleTokenChange(e.target.value) : handleFuelChange(e.target.value)}
            placeholder="0.000"
            className="w-full px-4 py-3 bg-white/10 text-white placeholder-white/50 border border-white/20 rounded-xl focus:border-primary-yellow focus:outline-none transition-colors"
          />
          <div className="absolute right-3 top-3 text-gray-400 text-sm">
            Balance: 0.000
          </div>
        </div>
      </div>

      {/* Burn Info */}
      <div className="bg-primary-yellow/10 border border-primary-yellow/20 rounded-xl p-3 mb-4">
        <p className="text-primary-yellow text-sm">
          🔥 <strong>{token.burnRate}%</strong> of this trade will be burned forever!
        </p>
        <p className="text-gray-300 text-xs mt-1">
          Burn amount: ~{((parseFloat(tokenAmount || '0') * token.burnRate) / 100).toFixed(6)} {token.symbol}
        </p>
      </div>

      {/* Trade Button */}
      <button
        onClick={handleTrade}
        disabled={isTrading || !fuelAmount || !tokenAmount}
        className="w-full bg-primary-yellow text-primary-dark font-semibold py-3 rounded-xl hover:bg-yellow-400 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
      >
        {isTrading 
          ? `🔥 ${tradeType === 'buy' ? 'Buying' : 'Selling'}...` 
          : `🔥 ${tradeType === 'buy' ? 'Buy' : 'Sell'} ${token.symbol}`
        }
      </button>

      {/* Trade Details */}
      <div className="mt-4 text-xs text-gray-400 space-y-1">
        <div className="flex justify-between">
          <span>Price Impact:</span>
          <span className="text-green-400">~0.1%</span>
        </div>
        <div className="flex justify-between">
          <span>Gas Fee:</span>
          <span>~0.001 FUEL</span>
        </div>
        <div className="flex justify-between">
          <span>Burn Fee:</span>
          <span className="text-primary-yellow">{token.burnRate}%</span>
        </div>
      </div>
    </div>
  );
};

export default TradingPanel;