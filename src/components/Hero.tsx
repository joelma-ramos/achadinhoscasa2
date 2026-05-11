import React from 'react';
import { Sparkles, ArrowRight, Zap, ShieldCheck, Truck } from 'lucide-react';
import { motion } from 'motion/react';

export default function Hero() {
  return (
    <div className="relative bg-[#FF4D00] text-white overflow-hidden">
      {/* Background patterns */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-64 h-64 border-4 border-white rounded-full -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-96 h-96 border-4 border-white rounded-full translate-x-1/2 translate-y-1/2" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20 relative z-10">
        <div className="grid md:grid-columns-2 gap-12 items-center">
          <div className="max-w-xl">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-bold mb-6"
            >
              <Zap className="w-4 h-4 fill-current" />
              OFERTAS ATÉ 70% OFF
            </motion.div>
            
            <motion.h1 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
              className="text-4xl sm:text-6xl font-black mb-6 leading-[1.1] tracking-tight"
            >
              Encontre os <br />
              <span className="text-[#FFE500]">Melhores Achadinhos</span> <br />
              para sua Casa!
            </motion.h1>

            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="text-lg text-white/90 mb-8 max-w-md"
            >
              Produtos virais, utilidades domésticas e decoração com os melhores preços das grandes plataformas.
            </motion.p>

            <div className="flex flex-wrap gap-4">
              <button className="bg-white text-[#FF4D00] px-8 py-4 rounded-xl font-black text-lg shadow-xl hover:shadow-2xl transition-all transform hover:scale-105 flex items-center gap-2">
                Explorar Ofertas
                <ArrowRight className="w-5 h-5" />
              </button>
              <div className="flex items-center gap-2 text-sm font-bold">
                <Truck className="w-5 h-5" />
                <span>Frete Grátis Hoje</span>
              </div>
            </div>
          </div>

          {/* Value Props */}
          <div className="hidden lg:grid grid-cols-2 gap-4">
            <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/20">
              <ShieldCheck className="w-10 h-10 mb-4" />
              <h3 className="font-bold mb-2">Compra Segura</h3>
              <p className="text-sm text-white/70">Redirecionamento para sites oficiais e verificados.</p>
            </div>
            <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/20 translate-y-8">
              <Sparkles className="w-10 h-10 mb-4" />
              <h3 className="font-bold mb-2">Curadoria Viral</h3>
              <p className="text-sm text-white/70">Apenas os produtos que estão bombando nas redes.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
