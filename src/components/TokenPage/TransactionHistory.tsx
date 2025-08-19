import React, { useState } from 'react';
import { ExternalLink } from 'lucide-react';
import { Transaction } from '../../types/token';

interface TransactionHistoryProps {
  transactions: Transaction[];
  tokenSymbol: string;
}

const TransactionHistory: React.FC<TransactionHistoryProps> = ({ 
  transactions, 
  tokenSymbol 
}) => {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;
  const totalPages = Math.ceil(transactions.length / itemsPerPage);
  
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedTransactions = transactions.slice(startIndex, startIndex + itemsPerPage);

  const formatAddress = (address: string) => {
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
  };

  const formatAmount = (amount: string) => {
    const num = parseFloat(amount);
    if (num >= 1e6) return `${(num / 1e6).toFixed(2)}M`;
    if (num >= 1e3) return `${(num / 1e3).toFixed(2)}K`;
    return num.toFixed(6);
  };

  const formatTime = (timestamp: string) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffInMinutes = Math.floor((now.getTime() - date.getTime()) / (1000 * 60));
    
    if (diffInMinutes < 60) return `${diffInMinutes}m ago`;
    if (diffInMinutes < 1440) return `${Math.floor(diffInMinutes / 60)}h ago`;
    return `${Math.floor(diffInMinutes / 1440)}d ago`;
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'buy': return 'text-green-400';
      case 'sell': return 'text-red-400';
      case 'burn': return 'text-primary-yellow';
      default: return 'text-gray-400';
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'buy': return '📈';
      case 'sell': return '📉';
      case 'burn': return '🔥';
      default: return '💱';
    }
  };

  return (
    <div>
      {paginatedTransactions.length === 0 ? (
        <div className="text-center py-8">
          <p className="text-gray-400">No transactions yet</p>
        </div>
      ) : (
        <>
          {/* Desktop Table */}
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-white/10">
                  <th className="pb-3 text-gray-400 text-sm font-medium">Maker</th>
                  <th className="pb-3 text-gray-400 text-sm font-medium">Type</th>
                  <th className="pb-3 text-gray-400 text-sm font-medium">FUEL</th>
                  <th className="pb-3 text-gray-400 text-sm font-medium">{tokenSymbol}</th>
                  <th className="pb-3 text-gray-400 text-sm font-medium">Burned</th>
                  <th className="pb-3 text-gray-400 text-sm font-medium">Date</th>
                  <th className="pb-3 text-gray-400 text-sm font-medium">Tx</th>
                </tr>
              </thead>
              <tbody>
                {paginatedTransactions.map((tx) => (
                  <tr key={tx.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                    <td className="py-3 text-white font-mono text-sm">
                      {formatAddress(tx.senderAddress)}
                    </td>
                    <td className="py-3">
                      <span className={`font-medium ${getTypeColor(tx.type)}`}>
                        {getTypeIcon(tx.type)} {tx.type.toUpperCase()}
                      </span>
                    </td>
                    <td className="py-3 text-white">{formatAmount(tx.fuelAmount)}</td>
                    <td className="py-3 text-white">{formatAmount(tx.tokenAmount)}</td>
                    <td className="py-3 text-primary-yellow">
                      {tx.burnAmount ? formatAmount(tx.burnAmount) : '-'}
                    </td>
                    <td className="py-3 text-gray-400 text-sm">{formatTime(tx.timestamp)}</td>
                    <td className="py-3">
                      <a
                        href={`https://fuelscan.io/tx/${tx.txHash}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-gray-400 hover:text-white transition-colors"
                      >
                        <ExternalLink size={16} />
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile Cards */}
          <div className="md:hidden space-y-3">
            {paginatedTransactions.map((tx) => (
              <div key={tx.id} className="bg-white/5 rounded-xl p-4 border border-white/10">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <span className={`font-medium ${getTypeColor(tx.type)}`}>
                      {getTypeIcon(tx.type)} {tx.type.toUpperCase()}
                    </span>
                    <p className="text-gray-400 text-sm">{formatTime(tx.timestamp)}</p>
                  </div>
                  <a
                    href={`https://fuelscan.io/tx/${tx.txHash}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    <ExternalLink size={16} />
                  </a>
                </div>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-gray-400">Maker</p>
                    <p className="text-white font-mono">{formatAddress(tx.senderAddress)}</p>
                  </div>
                  <div>
                    <p className="text-gray-400">Amount</p>
                    <p className="text-white">{formatAmount(tx.tokenAmount)} {tokenSymbol}</p>
                  </div>
                  <div>
                    <p className="text-gray-400">FUEL</p>
                    <p className="text-white">{formatAmount(tx.fuelAmount)}</p>
                  </div>
                  <div>
                    <p className="text-gray-400">Burned</p>
                    <p className="text-primary-yellow">
                      {tx.burnAmount ? formatAmount(tx.burnAmount) : '-'}
                    </p>
                  </div>
                </div>
              </div>
            ))}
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

export default TransactionHistory;