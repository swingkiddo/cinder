import React, { useEffect, useRef } from 'react';
import { 
  createChart, 
  ColorType, 
  LineStyle, 
  CrosshairMode,
  CandlestickData,
  CandlestickSeries,
  LineSeries,
  Time
} from 'lightweight-charts';

interface ChartDataPoint {
  time: number;
  open: number;
  high: number;
  low: number;
  close: number;
}

interface AdvancedLightweightChartProps {
  data?: ChartDataPoint[];
  tokenSymbol: string;
}

const AdvancedLightweightChart: React.FC<AdvancedLightweightChartProps> = ({ data, tokenSymbol }) => {
  const chartContainerRef = useRef<HTMLDivElement>(null);
  const chartRef = useRef<any>(null);

  // Generate mock data if none provided
  const chartData = React.useMemo(() => {
    if (data && data.length > 0) return data;
    
    const mockData: ChartDataPoint[] = [];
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
      
      mockData.push({
        time,
        open,
        high,
        low,
        close
      });
      
      lastClose = close;
    }
    
    return mockData;
  }, [data]);

  useEffect(() => {
    if (!chartContainerRef.current) return;

    // Create chart with proper configuration
    const chart = createChart(chartContainerRef.current, {
      layout: {
        background: { type: ColorType.Solid, color: '#1a2332' },
        textColor: '#9CA3AF',
      },
      grid: {
        vertLines: { color: 'rgba(75, 85, 99, 0.3)' },
        horzLines: { color: 'rgba(75, 85, 99, 0.3)' },
      },
      rightPriceScale: {
        borderColor: 'rgba(75, 85, 99, 0.2)',
      },
      timeScale: {
        borderColor: 'rgba(75, 85, 99, 0.2)',
        timeVisible: true,
        secondsVisible: false,
      },
      crosshair: {
        mode: CrosshairMode.Normal,
        vertLine: {
          color: '#FEBF47', // Cinder yellow
          width: 1,
          style: LineStyle.Dashed,
        },
        horzLine: {
          color: '#FEBF47', // Cinder yellow
          width: 1,
          style: LineStyle.Dashed,
        },
      },
      width: chartContainerRef.current.clientWidth,
      height: 400,
    });

    try {
      // Try the correct API approach for candlesticks
      const candlestickSeries = chart.addSeries(CandlestickSeries, {
        upColor: '#10b981', // Green for bullish candles
        downColor: '#ef4444', // Red for bearish candles
        borderDownColor: '#ef4444',
        borderUpColor: '#10b981',
        wickDownColor: '#ef4444',
        wickUpColor: '#10b981',
      });

      // Process and set data for candlestick chart
      const candleData: CandlestickData[] = chartData
        .sort((a, b) => a.time - b.time) // Sort by time
        .map(item => ({
          time: item.time as Time,
          open: item.open,
          high: item.high,
          low: item.low,
          close: item.close,
        }));

      candlestickSeries.setData(candleData);

      // Configure price format
      candlestickSeries.applyOptions({
        priceFormat: {
          type: 'custom',
          formatter: (price: number) => price.toFixed(10),
          minMove: 1e-10,
        },
      });

      chartRef.current = chart;
      
    } catch (error) {
      console.log('Candlestick API not available, falling back to line chart');
      
      // Fallback to line series
      const lineSeries = chart.addSeries(LineSeries, {
        color: '#FEBF47', // Cinder yellow
        lineWidth: 2,
      });

      // Process and set data for line chart (using close prices)
      const lineData = chartData
        .sort((a, b) => a.time - b.time) // Sort by time
        .map(item => ({
          time: item.time as Time,
          value: item.close,
        }));

      lineSeries.setData(lineData);

      // Configure price format
      lineSeries.applyOptions({
        priceFormat: {
          type: 'custom',
          formatter: (price: number) => price.toFixed(10),
          minMove: 1e-10,
        },
      });

      chartRef.current = chart;
    }

    // Fit content
    chart.timeScale().fitContent();

    // Handle resize
    const handleResize = () => {
      if (chartContainerRef.current) {
        chart.applyOptions({
          width: chartContainerRef.current.clientWidth,
        });
      }
    };

    window.addEventListener('resize', handleResize);

    // Cleanup
    return () => {
      window.removeEventListener('resize', handleResize);
      chart.remove();
    };
  }, [chartData]);

  return (
    <div 
      ref={chartContainerRef} 
      className="w-full h-[400px] rounded-xl overflow-hidden"
      style={{ backgroundColor: '#1a2332' }}
    />
  );
};

export default AdvancedLightweightChart;