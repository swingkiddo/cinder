import React, { useMemo } from 'react';
import AdvancedLightweightChart from './AdvancedLightweightChart';

interface PriceChartProps {
  tokenSymbol: string;
}

const PriceChart: React.FC<PriceChartProps> = ({ tokenSymbol }) => {
  // Generate mock data for the TradingView chart
  const chartData = useMemo(() => {
    const data = [];
    const basePrice = 0.000003567;
    let lastClose = basePrice;
    const now = Math.floor(Date.now() / 1000);
    
    // Generate 24 hours of hourly data
    for (let i = 23; i >= 0; i--) {
      const time = now - i * 3600; // 1 hour intervals
      
      // Random price movement
      const volatility = 0.05 + Math.random() * 0.1; // 5-15% volatility
      const direction = Math.random() > 0.5 ? 1 : -1;
      const change = direction * volatility * Math.random();
      
      const open = lastClose;
      const priceRange = open * 0.1; // 10% range for high/low
      
      let close = open * (1 + change);
      let high = Math.max(open, close) + Math.random() * priceRange * 0.5;
      let low = Math.min(open, close) - Math.random() * priceRange * 0.5;
      
      // Ensure prices don't go negative
      close = Math.max(close, basePrice * 0.3);
      high = Math.max(high, Math.max(open, close));
      low = Math.min(low, Math.min(open, close));
      low = Math.max(low, basePrice * 0.2);
      
      data.push({
        time,
        open,
        high,
        low,
        close
      });
      
      lastClose = close;
    }
    
    return data;
  }, []);

  const currentPrice = chartData[chartData.length - 1]?.close || 0;
  const firstPrice = chartData[0]?.open || 0;
  const priceChange = currentPrice - firstPrice;
  const priceChangePercent = ((priceChange / firstPrice) * 100);
  const isPositive = priceChange >= 0;

  return (
    <div className="bg-primary-dark/40 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-semibold text-gray-300">Price Chart (USD)</h2>
        <div className="text-right">
          <div className="text-white font-semibold">
            ${currentPrice.toFixed(10)}
          </div>
          <div className={`text-sm ${isPositive ? 'text-green-400' : 'text-red-400'}`}>
            {isPositive ? '+' : ''}{priceChangePercent.toFixed(2)}% (24h)
          </div>
        </div>
      </div>
      
      <AdvancedLightweightChart data={chartData} tokenSymbol={tokenSymbol} />
      
      {/* Chart Stats */}
      <div className="mt-4 grid grid-cols-3 gap-4 text-sm">
        <div>
          <span className="text-gray-400">24h High</span>
          <div className="text-white font-semibold">
            ${Math.max(...chartData.map(d => d.high)).toFixed(10)}
          </div>
        </div>
        <div>
          <span className="text-gray-400">24h Low</span>
          <div className="text-white font-semibold">
            ${Math.min(...chartData.map(d => d.low)).toFixed(10)}
          </div>
        </div>
        <div>
          <span className="text-gray-400">24h Volume</span>
          <div className="text-white font-semibold">$1.2K FUEL</div>
        </div>
      </div>
    </div>
  );
};

export default PriceChart;