import React from 'react';
import { ExternalLink, Copy, Globe, Twitter, MessageCircle } from 'lucide-react';
import { TokenDetails } from '../../types/token';

interface TokenHeaderProps {
  token: TokenDetails;
}

const TokenHeader: React.FC<TokenHeaderProps> = ({ token }) => {
  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    // Could add toast notification here
  };

  const formatAddress = (address: string) => {
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
  };

  return (
    <div className="bg-primary-dark/40 backdrop-blur-sm rounded-2xl p-6 border border-white/10 mb-6">
      <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
        {/* Token Logo & Basic Info */}
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center flex-shrink-0">
            {token.logo ? (
              <img src={token.logo} alt={token.name} className="w-14 h-14 rounded-full" />
            ) : (
              <span className="text-primary-dark font-bold text-2xl">
                {token.symbol.charAt(0)}
              </span>
            )}
          </div>
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-white">{token.name}</h1>
            <p className="text-primary-yellow text-lg font-semibold">${token.symbol}</p>
          </div>
        </div>

        {/* Contract Info */}
        <div className="flex-1">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div>
              <span className="text-gray-300">Contract</span>
              <div className="flex items-center gap-2 mt-1">
                <span className="text-white font-mono">{formatAddress(token.address)}</span>
                <button
                  onClick={() => copyToClipboard(token.address)}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  <Copy size={16} />
                </button>
                <a
                  href={`https://fuelscan.io/address/${token.address}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  <ExternalLink size={16} />
                </a>
              </div>
            </div>
            <div>
              <span className="text-gray-300">Creator</span>
              <div className="flex items-center gap-2 mt-1">
                <span className="text-white font-mono">{formatAddress(token.creatorAddress)}</span>
                <button
                  onClick={() => copyToClipboard(token.creatorAddress)}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  <Copy size={16} />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Social Links */}
        <div className="flex gap-3">
          {token.website && (
            <a
              href={token.website}
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center text-white hover:bg-white/20 transition-colors"
            >
              <Globe size={20} />
            </a>
          )}
          {token.twitter && (
            <a
              href={token.twitter}
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center text-white hover:bg-white/20 transition-colors"
            >
              <Twitter size={20} />
            </a>
          )}
          {token.telegram && (
            <a
              href={token.telegram}
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center text-white hover:bg-white/20 transition-colors"
            >
              <MessageCircle size={20} />
            </a>
          )}
        </div>
      </div>

      {/* Description */}
      {token.description && (
        <div className="mt-4 pt-4 border-t border-white/10">
          <p className="text-gray-300">{token.description}</p>
        </div>
      )}
    </div>
  );
};

export default TokenHeader;