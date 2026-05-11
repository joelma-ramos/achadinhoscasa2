import React, { useEffect, useState } from 'react';
import { Clock, ChevronRight } from 'lucide-react';
import { Product } from '../types';
import ProductCard from './ProductCard';

interface FlashDealsProps {
  products: Product[];
}

export default function FlashDeals({ products }: FlashDealsProps) {
  const [timeLeft, setTimeLeft] = useState({ hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date();
      const endOfDay = new Date();
      endOfDay.setHours(23, 59, 59, 999);
      
      const diff = endOfDay.getTime() - now.getTime();
      
      setTimeLeft({
        hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((diff / (1000 * 60)) % 60),
        seconds: Math.floor((diff / 1000) % 60)
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const flashDeals = products.filter(p => p.isFlashDeal);

  if (flashDeals.length === 0) return null;

  return (
    <div className="bg-white py-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-4">
            <h2 className="text-2xl font-black text-[#FF4D00] flex items-center gap-2">
              <Clock className="w-6 h-6 animate-pulse" />
              OFERTA RELÂMPAGO
            </h2>
            <div className="flex items-center gap-1">
              <span className="bg-black text-white px-2 py-1 rounded text-sm font-bold w-10 text-center">
                {String(timeLeft.hours).padStart(2, '0')}
              </span>
              <span className="font-bold">:</span>
              <span className="bg-black text-white px-2 py-1 rounded text-sm font-bold w-10 text-center">
                {String(timeLeft.minutes).padStart(2, '0')}
              </span>
              <span className="font-bold">:</span>
              <span className="bg-black text-white px-2 py-1 rounded text-sm font-bold w-10 text-center">
                {String(timeLeft.seconds).padStart(2, '0')}
              </span>
            </div>
          </div>
          <button className="text-[#FF4D00] font-bold flex items-center hover:gap-1 transition-all text-sm">
            Ver tudo <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="flex overflow-x-auto gap-4 pb-4 no-scrollbar scroll-smooth">
          {flashDeals.map(product => (
            <div key={product.id} className="min-w-[180px] w-[180px] sm:min-w-[220px] sm:w-[220px]">
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
