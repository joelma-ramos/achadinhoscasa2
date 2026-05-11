import React from 'react';
import { Star, ShoppingCart, Tag, Clock } from 'lucide-react';
import { Product } from '../types';
import { formatCurrency, calculateDiscount, cn } from '../lib/utils';
import { motion } from 'motion/react';
import { useFirebase } from '../FirebaseContext';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addPoints } = useFirebase();

  const handleBuy = () => {
    addPoints(5); // Earn 5 points for clicking an offer
    window.open(product.affiliateUrl, '_blank');
  };

  return (
    <motion.div 
      whileHover={{ y: -4 }}
      className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden flex flex-col h-full group transition-all hover:shadow-xl"
    >
      <div 
        onClick={handleBuy}
        className="relative aspect-square overflow-hidden bg-gray-50 cursor-pointer"
      >
        <img 
          src={product.imageUrl} 
          alt={product.name}
          className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
        />
        
        {/* Badges */}
        <div className="absolute top-2 left-2 flex flex-col gap-1">
          {product.isFlashDeal && (
            <div className="bg-[#FF4D00] text-white text-[10px] font-bold px-2 py-0.5 rounded-r-md flex items-center gap-1 shadow-sm">
              <Clock className="w-3 h-3" />
              OFERTA
            </div>
          )}
          {product.isBestSeller && (
            <div className="bg-yellow-400 text-black text-[10px] font-bold px-2 py-0.5 rounded-r-md flex items-center gap-1 shadow-sm">
              <Star className="w-3 h-3 fill-current" />
              HOT
            </div>
          )}
        </div>

        {/* Discount Badge */}
        {product.discount > 0 && (
          <div className="absolute top-2 right-2 bg-red-500 text-white text-xs font-black px-2 py-1 rounded-lg shadow-md animate-pulse">
            -{product.discount}%
          </div>
        )}
      </div>

      <div className="p-3 flex flex-col flex-1">
        <h3 
          onClick={handleBuy}
          className="text-sm font-medium text-gray-800 line-clamp-2 h-10 mb-2 group-hover:text-[#FF4D00] transition-colors cursor-pointer"
        >
          {product.name}
        </h3>

        <div className="mt-auto space-y-2">
          {/* Prices */}
          <div className="flex flex-col">
            <span className="text-xs text-gray-400 line-through">
              {formatCurrency(product.originalPrice)}
            </span>
            <div className="flex items-baseline gap-1">
              <span className="text-lg font-black text-[#FF4D00]">
                {formatCurrency(product.price)}
              </span>
            </div>
          </div>

          {/* Stats */}
          <div className="flex items-center justify-between text-[11px] text-gray-500">
            <div className="flex items-center gap-0.5">
              <Star className="w-3 h-3 text-yellow-400 fill-current" />
              <span className="font-medium">{product.rating}</span>
            </div>
            <span>{product.salesCount.toLocaleString()}+ vendidos</span>
          </div>

          {/* Progress Bar for Flash Deals */}
          {product.isFlashDeal && (
            <div className="space-y-1">
              <div className="w-full bg-gray-200 rounded-full h-1.5 overflow-hidden">
                <div 
                  className="bg-gradient-to-r from-[#FF4D00] to-orange-400 h-full rounded-full" 
                  style={{ width: '85%' }}
                ></div>
              </div>
              <p className="text-[10px] text-red-500 font-bold uppercase tracking-wider">🔥 Quase esgotado</p>
            </div>
          )}

          {/* Action Button */}
          <button 
            onClick={handleBuy}
            className="w-full bg-[#FF4D00] text-white py-2 rounded-lg font-bold text-sm flex items-center justify-center gap-2 hover:bg-[#E64500] active:scale-95 transition-all shadow-md mt-2"
          >
            <ShoppingCart className="w-4 h-4" />
            Vê Oferta
          </button>
        </div>
      </div>
    </motion.div>
  );
}
