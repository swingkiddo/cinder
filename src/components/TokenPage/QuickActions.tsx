import React, { useState } from 'react';
import { ArrowUpDown } from 'lucide-react';
import { TokenDetails } from '../../types/token';

interface QuickActionsProps {
  token: TokenDetails;
}

const QuickActions: React.FC<QuickActionsProps> = ({ token }) => {
  const [fromAmount, setFromAmount] = useState('');
  const [toAmount, setToAmount] = useState('');
  const [isSwapped, setIsSwapped] = useState(false);
  const [isTrading, setIsTrading] = useState(false);

  const fromSymbol = isSwapped ? token.symbol : 'FUEL';
  const toSymbol = isSwapped ? 'FUEL' : token.symbol;

  const handleSwap = () => {
    setIsSwapped(!isSwapped);
    setFromAmount('');
    setToAmount('');
  };

  const estimateOutput = (input: string) => {
    if (!input || input === '0') return '0';
    const inputNum = parseFloat(input);
    const priceNum = parseFloat(token.currentPrice);
    
    if (isSwapped) {
      // Selling tokens for FUEL
      return (inputNum * priceNum).toFixed(6);
    } else {
      // Buying tokens with FUEL
      return (inputNum / priceNum).toFixed(6);
    }
  };

  const handleFromAmountChange = (value: string) => {
    setFromAmount(value);
    setToAmount(estimateOutput(value));
  };

  const handleMaxClick = () => {
    // Mock max balance
    const maxAmount = isSwapped ? '1000.000' : '0.500';
    setFromAmount(maxAmount);
    setToAmount(estimateOutput(maxAmount));
  };

  const handleTrade = async () => {
    setIsTrading(true);
    // Simulate trading
    await new Promise(resolve => setTimeout(resolve, 2000));
    alert(`🔥 ${isSwapped ? 'Sold' : 'Bought'} ${toAmount} ${toSymbol}!`);
    setIsTrading(false);
    setFromAmount('');
    setToAmount('');
  };

  return (
    <div className="bg-primary-dark/40 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
      <h2 className="text-lg font-semibold mb-4 text-gray-300">Quick Actions</h2>
      
      <div className="bg-primary-dark/60 rounded-xl p-4">
        {/* From Input */}
        <div className="mb-4">
          <div className="flex justify-between text-sm mb-2">
            <span className="text-gray-400">From</span>
            <span className="text-gray-400">Balance: 0.000 {fromSymbol}</span>
          </div>
          <div className="flex items-center bg-primary-dark/40 rounded-lg p-3 border border-white/10">
            <input
              type="number"
              value={fromAmount}
              onChange={(e) => handleFromAmountChange(e.target.value)}
              className="w-full bg-transparent text-white outline-none placeholder-white/50"
              placeholder="0.00"
              disabled={isTrading}
            />
            <button
              onClick={handleMaxClick}
              className="text-xs text-primary-yellow hover:text-white font-medium px-2 py-1 rounded transition-colors"
            >
              MAX
            </button>
            <span className="text-gray-400 ml-2">{fromSymbol}</span>
          </div>
        </div>

        {/* Swap Button */}
        <button 
          onClick={handleSwap}
          className="w-full flex justify-center p-2 text-gray-400 hover:text-primary-yellow transition-colors"
          disabled={isTrading}
        >
          <ArrowUpDown size={20} />
        </button>

        {/* To Input */}
        <div className="mb-4">
          <div className="flex justify-between text-sm mb-2">
            <span className="text-gray-400">To (Estimated)</span>
            <span className="text-gray-400">Balance: 0.000 {toSymbol}</span>
          </div>
          <div className="flex items-center bg-primary-dark/40 rounded-lg p-3 border border-white/10">
            <input
              type="text"
              value={toAmount}
              readOnly
              className="w-full bg-transparent text-white outline-none"
              placeholder="0.00"
            />
            <span className="text-gray-400 ml-2">{toSymbol}</span>
          </div>
        </div>

        {/* Burn Info */}
        {!isSwapped && fromAmount && (
          <div className="bg-primary-yellow/10 border border-primary-yellow/20 rounded-lg p-3 mb-4">
            <p className="text-primary-yellow text-sm">
              🔥 <strong>{token.burnRate}%</strong> of this trade will be burned forever!
            </p>
            <p className="text-gray-300 text-xs mt-1">
              Burn amount: ~{((parseFloat(toAmount || '0') * token.burnRate) / 100).toFixed(6)} {token.symbol}
            </p>
          </div>
        )}

        {/* Action Button */}
        <button
          onClick={handleTrade}
          disabled={!fromAmount || isTrading}
          className="w-full py-3 bg-primary-yellow text-primary-dark font-semibold rounded-lg hover:bg-yellow-400 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          {isTrading 
            ? `🔥 ${isSwapped ? 'Selling' : 'Buying'}...` 
            : isSwapped ? 'Sell' : 'Buy'
          }
        </button>
      </div>
    </div>
  );
};

export default QuickActions;