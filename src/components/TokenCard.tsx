import React from 'react';
import { useNavigate } from 'react-router-dom';

interface TokenCardProps {
  name: string;
  symbol: string;
  description?: string;
  marketCap: string;
  volume: string;
  holders: number;
  image?: string;
  className?: string;
}

const TokenCard: React.FC<TokenCardProps> = ({
  name,
  symbol,
  description,
  marketCap,
  volume,
  holders,
  image,
  className = ''
}) => {
  const navigate = useNavigate();
  
  // Generate a mock address for demo purposes
  const tokenAddress = `0x${symbol.toLowerCase()}${'0'.repeat(36)}`;
  
  const handleClick = () => {
    navigate(`/token/${tokenAddress}`);
  };

  return (
    <div 
      onClick={handleClick}
      className={`bg-dark-secondary backdrop-blur-sm rounded-2xl p-6 border border-dark-border hover:border-accent-gray transition-all duration-300 hover:transform hover:scale-105 cursor-pointer ${className}`}
    >
      <div className="flex items-start space-x-4">
        {/* Token Image */}
        <div className="w-12 h-12 bg-accent-yellow rounded-full flex items-center justify-center flex-shrink-0">
          {image ? (
            <img src={image} alt={name} className="w-10 h-10 rounded-full" />
          ) : (
            <span className="text-dark-primary font-bold text-lg">
              {symbol.charAt(0)}
            </span>
          )}
        </div>

        {/* Token Info */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center space-x-2 mb-1">
            <h3 className="text-text-primary font-semibold text-lg truncate">{name}</h3>
            <span className="text-accent-yellow text-sm font-medium">{symbol}</span>
          </div>
          
          {description && (
            <p className="text-text-muted text-sm mb-3 line-clamp-2">{description}</p>
          )}

          <div className="flex items-center justify-between text-sm">
            <div className="text-text-muted">
              <span className="text-text-primary">{holders}</span> holders
            </div>
            <div className="text-text-muted">
              Vol <span className="text-text-primary">{volume}</span>
            </div>
          </div>
          
          <div className="mt-2">
            <span className="text-accent-yellow font-semibold">MC {marketCap}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TokenCard;