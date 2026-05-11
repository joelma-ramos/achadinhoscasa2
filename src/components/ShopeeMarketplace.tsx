import React from 'react';
import { ShoppingCart, Flame, ChevronRight, Zap } from 'lucide-react';
import { motion } from 'motion/react';
import { Product } from '../types';
import { formatCurrency, cn } from '../lib/utils';
import { useFirebase } from '../FirebaseContext';

interface ShopeeMarketplaceProps {
  products: Product[];
}

export default function ShopeeMarketplace({ products }: ShopeeMarketplaceProps) {
  const { addPoints } = useFirebase();

  // Filter for requested specific products or similar ones
  const shopeeStyleProducts = products.filter(p => 
    p.name.includes("Robô Aspirador") || p.name.includes("Fita Nano Gel")
  );

  const handleBuy = (product: Product) => {
    addPoints(10); // More points for featured items
    window.open(product.affiliateUrl, '_blank');
  };

  return (
    <section className="bg-white py-10 border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
             <div className="bg-gradient-to-br from-orange-500 to-red-600 p-2 rounded-xl">
               <Flame className="text-white w-6 h-6 animate-bounce" />
             </div>
             <div>
               <h2 className="text-2xl font-black tracking-tight text-gray-900">
                 ACHADINHOS <span className="text-[#FF4D00]">ESTILO SHOPEE</span>
               </h2>
               <p className="text-sm text-gray-500 font-medium flex items-center gap-1">
                 <Zap className="w-3 h-3 text-[#FF4D00] fill-current" />
                 Os produtos mais virais das redes sociais
               </p>
             </div>
          </div>
          <button className="hidden sm:flex items-center gap-1 text-[#FF4D00] font-bold text-sm hover:translate-x-1 transition-all">
            Ver tudo <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {shopeeStyleProducts.map((product) => (
            <motion.div
              key={product.id}
              whileHover={{ y: -5 }}
              className="bg-white border-2 border-gray-50 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl hover:border-[#FF4D00]/20 transition-all flex flex-col group h-full"
            >
              {/* Image Container */}
              <div 
                onClick={() => handleBuy(product)}
                className="relative aspect-square bg-gray-50 overflow-hidden cursor-pointer"
              >
                <img 
                  src={product.imageUrl} 
                  alt={product.name} 
                  className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-500"
                />
                
                {/* Shopee-style Labels */}
                <div className="absolute top-3 left-0 flex flex-col gap-1.5 items-start">
                   {product.isBestSeller && (
                      <div className="bg-[#FF4D00] text-white text-[10px] sm:text-xs font-black px-3 py-1 rounded-r-full shadow-lg flex items-center gap-1">
                        <Flame className="w-3 h-3 fill-current" />
                        MAIS VENDIDO
                      </div>
                   )}
                   {product.isFlashDeal && (
                      <div className="bg-yellow-400 text-black text-[10px] sm:text-xs font-black px-3 py-1 rounded-r-full shadow-lg">
                        OFERTA DO DIA
                      </div>
                   )}
                </div>

                {/* Floating Discount Tag */}
                {product.discount > 0 && (
                  <div className="absolute top-3 right-3 bg-red-600 text-white w-12 h-12 rounded-full flex flex-col items-center justify-center shadow-xl border-2 border-white transform rotate-12 group-hover:rotate-0 transition-transform">
                    <span className="text-[10px] font-bold leading-none">OFF</span>
                    <span className="text-sm font-black italic">-{product.discount}%</span>
                  </div>
                )}
              </div>

              {/* Product Info */}
              <div className="p-4 flex flex-col flex-1">
                <h3 
                  onClick={() => handleBuy(product)}
                  className="font-bold text-gray-800 text-sm sm:text-base line-clamp-2 h-12 mb-3 leading-snug group-hover:text-[#FF4D00] transition-colors cursor-pointer"
                >
                  {product.name}
                </h3>

                <div className="mt-auto">
                   <div className="flex flex-col mb-4">
                      <span className="text-xs text-gray-400 line-through decoration-red-400/50">
                        {formatCurrency(product.originalPrice)}
                      </span>
                      <div className="flex items-baseline gap-1">
                        <span className="text-2xl font-black text-gray-900 leading-none">
                          {formatCurrency(product.price)}
                        </span>
                      </div>
                   </div>

                   {/* Stats Bar */}
                   <div className="flex items-center justify-between mb-4 text-[10px] sm:text-xs font-bold text-gray-500">
                      <div className="flex items-center gap-1 bg-gray-100 px-2 py-0.5 rounded-full">
                        <div className="w-2 h-2 bg-yellow-400 rounded-full animate-pulse" />
                        <span>{product.salesCount.toLocaleString()}+ vendidos</span>
                      </div>
                   </div>

                   {/* Add CTA */}
                   <button 
                    onClick={() => handleBuy(product)}
                    className="w-full bg-[#FF4D00] text-white py-3 rounded-xl font-black text-sm uppercase tracking-wider flex items-center justify-center gap-2 hover:bg-[#E64500] hover:shadow-[0_0_20px_rgba(255,77,0,0.4)] active:scale-95 transition-all"
                   >
                     <ShoppingCart className="w-4 h-4" />
                     Comprar Agora
                   </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
