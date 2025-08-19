import React, { useState } from 'react';
import { ExternalLink } from 'lucide-react';
import { TokenHolder } from '../../types/token';

interface TokenHoldersProps {
  holders: TokenHolder[];
  tokenSymbol: string;
  creatorAddress: string;
}

const TokenHolders: React.FC<TokenHoldersProps> = ({ 
  holders, 
  tokenSymbol, 
  creatorAddress 
}) => {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;
  const totalPages = Math.ceil(holders.length / itemsPerPage);
  
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedHolders = holders.slice(startIndex, startIndex + itemsPerPage);

  const formatAddress = (address: string) => {
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
  };

  const formatBalance = (balance: string) => {
    const num = parseFloat(balance);
    if (num >= 1e9) return `${(num / 1e9).toFixed(2)}B`;
    if (num >= 1e6) return `${(num / 1e6).toFixed(2)}M`;
    if (num >= 1e3) return `${(num / 1e3).toFixed(2)}K`;
    return num.toFixed(2);
  };

  const getHolderLabel = (address: string) => {
    if (address.toLowerCase() === creatorAddress.toLowerCase()) {
      return '🚀 Creator';
    }
    return null;
  };

  const getPercentageColor = (percentage: number) => {
    if (percentage >= 10) return 'text-red-400';
    if (percentage >= 5) return 'text-yellow-400';
    if (percentage >= 1) return 'text-green-400';
    return 'text-gray-400';
  };

  return (
    <div className="bg-primary-dark/40 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
      <h2 className="text-xl font-bold text-white mb-4">Token Holders</h2>
      
      {paginatedHolders.length === 0 ? (
        <div className="text-center py-8">
          <p className="text-gray-400">No holder data available</p>
        </div>
      ) : (
        <>
          {/* Desktop Table */}
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-white/10">
                  <th className="pb-3 text-gray-400 text-sm font-medium">Rank</th>
                  <th className="pb-3 text-gray-400 text-sm font-medium">Holder</th>
                  <th className="pb-3 text-gray-400 text-sm font-medium">Balance</th>
                  <th className="pb-3 text-gray-400 text-sm font-medium">Percentage</th>
                  <th className="pb-3 text-gray-400 text-sm font-medium">Link</th>
                </tr>
              </thead>
              <tbody>
                {paginatedHolders.map((holder, index) => {
                  const rank = startIndex + index + 1;
                  const label = getHolderLabel(holder.address);
                  
                  return (
                    <tr key={holder.address} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                      <td className="py-3 text-gray-400">#{rank}</td>
                      <td className="py-3">
                        <div className="flex items-center gap-2">
                          <span className="text-white font-mono text-sm">
                            {formatAddress(holder.address)}
                          </span>
                          {label && (
                            <span className="text-xs bg-primary-yellow/20 text-primary-yellow px-2 py-1 rounded">
                              {label}
                            </span>
                          )}
                        </div>
                      </td>
                      <td className="py-3 text-white">
                        {formatBalance(holder.balance)} {tokenSymbol}
                      </td>
                      <td className="py-3">
                        <span className={`font-medium ${getPercentageColor(holder.percentage)}`}>
                          {holder.percentage.toFixed(2)}%
                        </span>
                      </td>
                      <td className="py-3">
                        <a
                          href={`https://fuelscan.io/address/${holder.address}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-gray-400 hover:text-white transition-colors"
                        >
                          <ExternalLink size={16} />
                        </a>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Mobile Cards */}
          <div className="md:hidden space-y-3">
            {paginatedHolders.map((holder, index) => {
              const rank = startIndex + index + 1;
              const label = getHolderLabel(holder.address);
              
              return (
                <div key={holder.address} className="bg-white/5 rounded-xl p-4 border border-white/10">
                  <div className="flex justify-between items-start mb-3">
                    <div className="flex items-center gap-2">
                      <span className="text-gray-400 text-sm">#{rank}</span>
                      <span className="text-white font-mono text-sm">
                        {formatAddress(holder.address)}
                      </span>
                      {label && (
                        <span className="text-xs bg-primary-yellow/20 text-primary-yellow px-2 py-1 rounded">
                          {label}
                        </span>
                      )}
                    </div>
                    <a
                      href={`https://fuelscan.io/address/${holder.address}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gray-400 hover:text-white transition-colors"
                    >
                      <ExternalLink size={16} />
                    </a>
                  </div>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-gray-400">Balance</p>
                      <p className="text-white">{formatBalance(holder.balance)} {tokenSymbol}</p>
                    </div>
                    <div>
                      <p className="text-gray-400">Percentage</p>
                      <p className={`font-medium ${getPercentageColor(holder.percentage)}`}>
                        {holder.percentage.toFixed(2)}%
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex justify-center items-center gap-2 mt-6">
              <button
                onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                disabled={currentPage === 1}
                className="px-3 py-1 rounded-lg bg-white/10 text-white disabled:opacity-50 disabled:cursor-not-allowed hover:bg-white/20 transition-colors"
              >
                Previous
              </button>
              
              <div className="flex gap-1">
                {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                  const page = i + 1;
                  return (
                    <button
                      key={page}
                      onClick={() => setCurrentPage(page)}
                      className={`px-3 py-1 rounded-lg transition-colors ${
                        currentPage === page
                          ? 'bg-primary-yellow text-primary-dark'
                          : 'bg-white/10 text-white hover:bg-white/20'
                      }`}
                    >
                      {page}
                    </button>
                  );
                })}
              </div>

              <button
                onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                disabled={currentPage === totalPages}
                className="px-3 py-1 rounded-lg bg-white/10 text-white disabled:opacity-50 disabled:cursor-not-allowed hover:bg-white/20 transition-colors"
              >
                Next
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default TokenHolders;