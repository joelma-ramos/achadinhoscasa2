import React, { useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import CategoryNav from './components/CategoryNav';
import FlashDeals from './components/FlashDeals';
import ProductCard from './components/ProductCard';
import WhatsAppButton from './components/WhatsAppButton';
import Footer from './components/Footer';
import Leaderboard from './components/Leaderboard';
import ShopeeMarketplace from './components/ShopeeMarketplace';
import { useProducts } from './hooks/useProducts';
import { seedProducts } from './services/seedService';
import { Trophy, Star, TrendingUp, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';

export default function App() {
  const { products, loading } = useProducts();

  useEffect(() => {
    seedProducts();
  }, []);

  return (
    <div className="min-h-screen bg-[#F8F9FA]">
      <Navbar />
      <CategoryNav />
      
      <main className="pb-20">
        <Hero />
        
        {/* Flash Deals Section */}
        <section className="mt-8">
          <FlashDeals products={products} />
        </section>

        {/* Shopee Featured Section */}
        <ShopeeMarketplace products={products} />

        {/* Best Sellers Grid */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-black flex items-center gap-2">
              <TrendingUp className="text-[#FF4D00] w-6 h-6" />
              MAIS VENDIDOS DO DIA
            </h2>
            <div className="hidden sm:flex items-center gap-2 text-sm font-bold text-gray-500 bg-white px-3 py-1 rounded-full shadow-sm">
              <Sparkles className="w-4 h-4 text-yellow-400" />
              Atualizado agorinha
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-6">
            {loading ? (
              Array(10).fill(0).map((_, i) => (
                <div key={i} className="animate-pulse bg-white rounded-xl h-64 border border-gray-100" />
              ))
            ) : (
              products.map(product => (
                <ProductCard key={product.id} product={product} />
              ))
            )}
          </div>

          <div className="mt-20 flex flex-col lg:flex-row gap-12">
            <div className="flex-1">
               <div className="bg-[#FF4D00]/5 p-8 rounded-[2rem] border border-[#FF4D00]/10 h-full flex flex-col justify-center">
                  <h3 className="text-2xl font-black mb-4">Por que usar o Achadinhos?</h3>
                  <ul className="space-y-4">
                    <li className="flex items-center gap-3">
                      <div className="w-6 h-6 bg-[#FF4D00] rounded-full flex items-center justify-center text-white font-bold text-xs">✓</div>
                      <span className="font-medium text-gray-700">Curadoria humana de produtos virais</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <div className="w-6 h-6 bg-[#FF4D00] rounded-full flex items-center justify-center text-white font-bold text-xs">✓</div>
                      <span className="font-medium text-gray-700">Pontos que valerão descontos REAIS no futuro</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <div className="w-6 h-6 bg-[#FF4D00] rounded-full flex items-center justify-center text-white font-bold text-xs">✓</div>
                      <span className="font-medium text-gray-700">Links seguros e verificados</span>
                    </li>
                  </ul>
               </div>
            </div>
            <div className="w-full lg:w-80">
              <Leaderboard />
            </div>
          </div>
        </section>

        {/* Social Proof Section */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-20">
          <div className="bg-black text-white p-8 sm:p-12 rounded-[2rem] relative overflow-hidden">
            <div className="absolute top-0 right-0 p-8 opacity-20 transform translate-x-10 -translate-y-10">
              <Star className="w-64 h-64 text-yellow-400" />
            </div>
            
            <div className="relative z-10 max-w-lg">
              <h2 className="text-3xl sm:text-4xl font-black mb-6">
                Junte-se a <span className="text-[#FF4D00]">10.000+</span> vizinhas que economizam todo dia!
              </h2>
              <p className="text-gray-400 mb-8">
                Receba os cupons exclusivos e as ofertas mais quentes antes de todo mundo diretamente no seu celular.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <input 
                  type="email" 
                  placeholder="Seu melhor e-mail"
                  className="bg-white/10 border border-white/20 px-6 py-3 rounded-xl flex-1 focus:ring-2 focus:ring-[#FF4D00] transition-all"
                />
                <button className="bg-[#FF4D00] text-white px-8 py-3 rounded-xl font-bold hover:bg-[#E64500] transition-all">
                  Quero Descontos
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <WhatsAppButton />
      <Footer />

      {/* Gamification Floating HUD */}
      <motion.div 
        initial={{ y: 100 }}
        animate={{ y: 0 }}
        className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[100] md:left-6 md:translate-x-0"
      >
        <div className="bg-white/80 backdrop-blur-md px-4 py-2 rounded-full shadow-2xl border border-gray-100 flex items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-yellow-400 rounded-full flex items-center justify-center text-xs font-black">
              Lvl 1
            </div>
            <div className="flex flex-col">
              <span className="text-[10px] font-bold text-gray-400 uppercase">Explorador</span>
              <div className="w-24 h-1.5 bg-gray-200 rounded-full overflow-hidden">
                <div className="bg-[#FF4D00] h-full" style={{ width: '40%' }}></div>
              </div>
            </div>
          </div>
          <div className="h-8 w-[1px] bg-gray-200" />
          <button className="flex flex-col items-center group">
            <Trophy className="w-5 h-5 text-[#FF4D00] group-hover:scale-110 transition-transform" />
            <span className="text-[10px] font-bold">RANK</span>
          </button>
        </div>
      </motion.div>
    </div>
  );
}
