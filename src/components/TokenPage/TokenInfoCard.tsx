import React from 'react';
import { ExternalLink, Copy, Globe, Twitter, MessageCircle } from 'lucide-react';
import { TokenDetails } from '../../types/token';

interface TokenInfoCardProps {
  token: TokenDetails;
}

const TokenInfoCard: React.FC<TokenInfoCardProps> = ({ token }) => {
  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    // Could add toast notification here
  };

  const formatAddress = (address: string) => {
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
  };

  const formatTime = (timestamp: string) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60));
    
    if (diffInHours < 24) return `${diffInHours}h ago`;
    const diffInDays = Math.floor(diffInHours / 24);
    if (diffInDays < 30) return `${diffInDays}d ago`;
    return `${Math.floor(diffInDays / 30)}mo ago`;
  };

  return (
    <div className="bg-primary-dark/40 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
      {/* Token Header */}
      <div className="flex items-start gap-4 mb-6">
        <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center flex-shrink-0">
          {token.logo ? (
            <img src={token.logo} alt={token.name} className="w-14 h-14 rounded-full" />
          ) : (
            <span className="text-primary-dark font-bold text-2xl">
              {token.symbol.charAt(0)}
            </span>
          )}
        </div>
        <div className="flex-1">
          <h1 className="text-2xl font-bold text-white">{token.name}</h1>
          <p className="text-primary-yellow text-lg font-semibold">${token.symbol}</p>
          
          {/* Social Links */}
          <div className="flex gap-2 mt-2">
            {token.website && (
              <a
                href={token.website}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center text-white hover:bg-white/20 transition-colors"
              >
                <Globe size={16} />
              </a>
            )}
            {token.twitter && (
              <a
                href={token.twitter}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center text-white hover:bg-white/20 transition-colors"
              >
                <Twitter size={16} />
              </a>
            )}
            {token.telegram && (
              <a
                href={token.telegram}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center text-white hover:bg-white/20 transition-colors"
              >
                <MessageCircle size={16} />
              </a>
            )}
          </div>
        </div>
      </div>

      {/* Description */}
      {token.description && (
        <div className="mb-6">
          <p className="text-gray-300 leading-relaxed">{token.description}</p>
        </div>
      )}

      {/* Progress to DEX */}
      <div className="mb-6">
        <div className="flex justify-between items-center mb-2">
          <span className="text-gray-300 text-sm">Progress to DEX</span>
          <span className="text-primary-yellow font-semibold">{token.progressToDex.toFixed(4)}%</span>
        </div>
        <div className="w-full bg-gray-700 rounded-full h-2">
          <div 
            className="bg-primary-yellow h-full rounded-full transition-all duration-500"
            style={{ width: `${Math.min(token.progressToDex, 100)}%` }}
          />
        </div>
      </div>

      {/* Contract & Creator Info */}
      <div className="space-y-4 text-sm">
        <div>
          <div className="flex justify-between items-center">
            <span className="text-gray-400">Contract</span>
            <a
              href={`https://fuelscan.io/address/${token.address}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-white transition-colors"
            >
              <ExternalLink size={14} />
            </a>
          </div>
          <div className="flex items-center gap-2 mt-1">
            <span className="text-white font-mono">{formatAddress(token.address)}</span>
            <button
              onClick={() => copyToClipboard(token.address)}
              className="text-gray-400 hover:text-white transition-colors"
            >
              <Copy size={14} />
            </button>
          </div>
        </div>

        <div>
          <div className="flex justify-between items-center">
            <span className="text-gray-400">Deployer</span>
            <a
              href={`https://fuelscan.io/address/${token.creatorAddress}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-white transition-colors"
            >
              <ExternalLink size={14} />
            </a>
          </div>
          <div className="flex items-center gap-2 mt-1">
            <span className="text-white font-mono">{formatAddress(token.creatorAddress)}</span>
            <button
              onClick={() => copyToClipboard(token.creatorAddress)}
              className="text-gray-400 hover:text-white transition-colors"
            >
              <Copy size={14} />
            </button>
          </div>
        </div>

        <div>
          <span className="text-gray-400">Created</span>
          <div className="text-white mt-1">{formatTime(token.createdAt)}</div>
        </div>

        <div>
          <span className="text-gray-400">Current Price</span>
          <div className="text-white mt-1">{parseFloat(token.currentPrice).toFixed(8)} FUEL</div>
        </div>

        <div>
          <span className="text-gray-400">Market Cap</span>
          <div className="text-white mt-1">${parseFloat(token.marketCap).toLocaleString()}</div>
        </div>
      </div>
    </div>
  );
};

export default TokenInfoCard;