import React, { useState, useEffect, useCallback } from 'react';
import TokenCard from './TokenCard';

interface Token {
  name: string;
  symbol: string;
  description: string;
  marketCap: string;
  volume: string;
  holders: number;
}

interface TokenCarouselProps {
  tokens: Token[];
  autoPlay?: boolean;
  autoPlayInterval?: number;
  itemsPerView?: {
    mobile: number;
    tablet: number;
    desktop: number;
  };
}

const TokenCarousel: React.FC<TokenCarouselProps> = ({
  tokens,
  autoPlay = true,
  autoPlayInterval = 4000,
  itemsPerView = { mobile: 1, tablet: 2, desktop: 3 }
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [itemsShown, setItemsShown] = useState(itemsPerView.desktop);

  // Update items shown based on screen size
  useEffect(() => {
    const updateItemsShown = () => {
      if (window.innerWidth < 768) {
        setItemsShown(itemsPerView.mobile);
      } else if (window.innerWidth < 1024) {
        setItemsShown(itemsPerView.tablet);
      } else {
        setItemsShown(itemsPerView.desktop);
      }
    };

    updateItemsShown();
    window.addEventListener('resize', updateItemsShown);
    return () => window.removeEventListener('resize', updateItemsShown);
  }, [itemsPerView]);

  const maxIndex = Math.max(0, tokens.length - itemsShown);

  const nextSlide = useCallback(() => {
    setCurrentIndex((prevIndex) => 
      prevIndex >= maxIndex ? 0 : prevIndex + 1
    );
  }, [maxIndex]);

  const prevSlide = useCallback(() => {
    setCurrentIndex((prevIndex) => 
      prevIndex <= 0 ? maxIndex : prevIndex - 1
    );
  }, [maxIndex]);

  const goToSlide = useCallback((index: number) => {
    setCurrentIndex(Math.min(index, maxIndex));
  }, [maxIndex]);

  // Auto-play functionality
  useEffect(() => {
    if (!autoPlay || isHovered || tokens.length <= itemsShown) return;

    const interval = setInterval(nextSlide, autoPlayInterval);
    return () => clearInterval(interval);
  }, [autoPlay, autoPlayInterval, isHovered, nextSlide, tokens.length, itemsShown]);

  // Don't show navigation if all items fit on screen
  const showNavigation = tokens.length > itemsShown;

  return (
    <div 
      className="relative w-full"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Main Carousel Container */}
      <div className="overflow-hidden rounded-2xl">
        <div
          className="flex transition-transform duration-500 ease-in-out"
          style={{
            transform: `translateX(-${currentIndex * (100 / itemsShown)}%)`,
            width: `${(tokens.length / itemsShown) * 100}%`
          }}
        >
          {tokens.map((token, index) => (
            <div
              key={index}
              className="flex-shrink-0 px-3"
              style={{ width: `${100 / tokens.length}%` }}
            >
              <TokenCard
                name={token.name}
                symbol={token.symbol}
                description={token.description}
                marketCap={token.marketCap}
                volume={token.volume}
                holders={token.holders}
                className="h-full"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Navigation Arrows */}
      {showNavigation && (
        <>
          <button
            onClick={prevSlide}
            className="absolute left-4 top-1/2 -translate-y-1/2 z-10 bg-dark-secondary hover:bg-dark-tertiary text-text-primary p-3 rounded-full transition-all duration-300 hover:scale-110 backdrop-blur-sm border border-dark-border"
            aria-label="Previous slide"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-4 top-1/2 -translate-y-1/2 z-10 bg-dark-secondary hover:bg-dark-tertiary text-text-primary p-3 rounded-full transition-all duration-300 hover:scale-110 backdrop-blur-sm border border-dark-border"
            aria-label="Next slide"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </>
      )}

      {/* Dots Indicator */}
      {showNavigation && (
        <div className="flex justify-center mt-6 space-x-2">
          {Array.from({ length: maxIndex + 1 }, (_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === currentIndex
                  ? 'bg-accent-yellow scale-125'
                  : 'bg-accent-gray hover:bg-text-muted'
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      )}

      {/* Progress Bar */}
      {autoPlay && showNavigation && !isHovered && (
        <div className="absolute bottom-0 left-0 w-full h-1 bg-dark-border">
          <div
            className="h-full bg-accent-yellow animate-pulse"
          />
        </div>
      )}
    </div>
  );
};

export default TokenCarousel;