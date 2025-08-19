import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import PriceChart from '../components/TokenPage/PriceChart';
import TokenInfoCard from '../components/TokenPage/TokenInfoCard';
import QuickActions from '../components/TokenPage/QuickActions';
import TransactionHistory from '../components/TokenPage/TransactionHistory';
import TokenHolders from '../components/TokenPage/TokenHolders';
import TokenChat from '../components/TokenPage/TokenChat';
import { TokenDetails } from '../types/token';

const TokenPage: React.FC = () => {
  const { address } = useParams<{ address: string }>();
  const [token, setToken] = useState<TokenDetails | null>(null);
  const [activeTab, setActiveTab] = useState<'trades' | 'holders' | 'chat'>('trades');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate fetching token data
    const fetchTokenData = async () => {
      setIsLoading(true);
      
      // Mock data - in real app, fetch from API using address
      const mockToken: TokenDetails = {
        id: address || '1',
        address: address || '0x1234567890123456789012345678901234567890',
        name: 'BLAZE Token',
        symbol: 'BLAZE',
        description: 'The ultimate burn token 🔥 Watch it ignite and burn its way to the moon! Every trade makes your holdings more valuable through our revolutionary burn mechanics.',
        logo: '',
        creatorAddress: '0xabcdefabcdefabcdefabcdefabcdefabcdefabcd',
        createdAt: '2024-01-15T10:30:00Z',
        website: 'https://blazetoken.com',
        twitter: 'https://twitter.com/blazetoken',
        telegram: 'https://t.me/blazetoken',
        
        // Market data
        currentPrice: '0.000001234',
        marketCap: '75350000',
        totalSupply: '1000000000',
        circulatingSupply: '850000000',
        burnedSupply: '150000000',
        burnRate: 2,
        
        // Statistics
        totalHolders: 3372,
        totalTransactions: 12456,
        totalVolume: '1950000',
        totalBurned: '150000000',
        progressToDex: 67,
        
        // Mock data arrays
        holders: Array.from({ length: 50 }, (_, i) => ({
          address: `0x${Math.random().toString(16).substr(2, 40)}`,
          balance: (Math.random() * 1000000).toString(),
          percentage: Math.random() * 10
        })).sort((a, b) => parseFloat(b.balance) - parseFloat(a.balance)),
        
        transactions: Array.from({ length: 100 }, (_, i) => ({
          id: i.toString(),
          type: ['buy', 'sell', 'burn'][Math.floor(Math.random() * 3)] as 'buy' | 'sell' | 'burn',
          senderAddress: `0x${Math.random().toString(16).substr(2, 40)}`,
          recipientAddress: `0x${Math.random().toString(16).substr(2, 40)}`,
          fuelAmount: (Math.random() * 100).toString(),
          tokenAmount: (Math.random() * 1000000).toString(),
          tokenPrice: '0.000001234',
          txHash: `0x${Math.random().toString(16).substr(2, 64)}`,
          timestamp: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000).toISOString(),
          burnAmount: Math.random() > 0.7 ? (Math.random() * 1000).toString() : undefined
        })).sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()),
        
        burnEvents: Array.from({ length: 20 }, (_, i) => ({
          id: i.toString(),
          amount: (Math.random() * 10000).toString(),
          timestamp: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString(),
          txHash: `0x${Math.random().toString(16).substr(2, 64)}`,
          triggerType: ['trade', 'manual', 'auto'][Math.floor(Math.random() * 3)] as 'trade' | 'manual' | 'auto'
        }))
      };
      
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setToken(mockToken);
      setIsLoading(false);
    };

    if (address) {
      fetchTokenData();
    }
  }, [address]);

  if (isLoading) {
    return (
      <div className="min-h-screen pt-8 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-center py-20">
            <div className="text-center">
              <div className="w-16 h-16 border-4 border-primary-yellow border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
              <p className="text-white text-lg">Loading token data...</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!token) {
    return (
      <div className="min-h-screen pt-8 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center py-20">
            <h1 className="text-2xl font-bold text-white mb-4">Token Not Found</h1>
            <p className="text-gray-400">The token you're looking for doesn't exist or has been burned completely.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-8 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Mobile Token Info (shown only on mobile) */}
        <div className="lg:hidden mb-6">
          <TokenInfoCard token={token} />
        </div>

        {/* Main Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column (2/3 width) - Chart and Trades */}
          <div className="lg:col-span-2 space-y-6">
            {/* Price Chart */}
            <PriceChart tokenSymbol={token.symbol} />

            {/* Quick Actions for Mobile */}
            <div className="lg:hidden">
              <QuickActions token={token} />
            </div>

            {/* Tabs Section */}
            <div className="bg-primary-dark/40 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
              {/* Tab Navigation */}
              <div className="flex space-x-1 rounded-lg bg-primary-dark/60 p-1 mb-4">
                <button
                  onClick={() => setActiveTab('trades')}
                  className={`w-full rounded-md py-2.5 text-sm font-medium leading-5 transition-colors ${
                    activeTab === 'trades'
                      ? 'bg-primary-dark/40 text-white border border-white/20'
                      : 'text-gray-400 hover:bg-primary-dark/20 hover:text-white'
                  }`}
                >
                  Trades
                </button>
                <button
                  onClick={() => setActiveTab('holders')}
                  className={`w-full rounded-md py-2.5 text-sm font-medium leading-5 transition-colors ${
                    activeTab === 'holders'
                      ? 'bg-primary-dark/40 text-white border border-white/20'
                      : 'text-gray-400 hover:bg-primary-dark/20 hover:text-white'
                  }`}
                >
                  Holders
                </button>
                <button
                  onClick={() => setActiveTab('chat')}
                  className={`w-full rounded-md py-2.5 text-sm font-medium leading-5 transition-colors ${
                    activeTab === 'chat'
                      ? 'bg-primary-dark/40 text-white border border-white/20'
                      : 'text-gray-400 hover:bg-primary-dark/20 hover:text-white'
                  }`}
                >
                  Chat
                </button>
              </div>
              
              {/* Tab Content */}
              {activeTab === 'trades' ? (
                <TransactionHistory 
                  transactions={token.transactions}
                  tokenSymbol={token.symbol}
                />
              ) : activeTab === 'chat' ? (
                <TokenChat tokenAddress={token.address} />
              ) : (
                <TokenHolders 
                  holders={token.holders}
                  tokenSymbol={token.symbol}
                  creatorAddress={token.creatorAddress}
                />
              )}
            </div>
          </div>

          {/* Right Column (1/3 width) - Token Info and Quick Actions */}
          <div className="space-y-6">
            {/* Token Info Card (shown only on desktop) */}
            <div className="hidden lg:block">
              <TokenInfoCard token={token} />
            </div>

            {/* Quick Actions (shown only on desktop) */}
            <div className="hidden lg:block">
              <QuickActions token={token} />
            </div>
          </div>
        </div>

        {/* Token Holders Section (Full Width) */}
        <div className="mt-6">
          <TokenHolders 
            holders={token.holders}
            tokenSymbol={token.symbol}
            creatorAddress={token.creatorAddress}
          />
        </div>
      </div>
    </div>
  );
};

export default TokenPage;