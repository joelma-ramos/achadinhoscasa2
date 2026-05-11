import React from 'react';
import { ShoppingCart, Instagram, Facebook, Youtube, Twitter } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <ShoppingCart className="text-[#FF4D00] w-6 h-6" />
              <span className="text-xl font-bold">Achadinhos<span className="text-[#FF4D00]">Casa</span></span>
            </div>
            <p className="text-gray-400 text-sm">
              Sua plataforma número #1 de achadinhos virais e ofertas imperdíveis.
            </p>
          </div>
          
          <div>
            <h4 className="font-bold mb-4">Sobre</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="#" className="hover:text-white">Quem Somos</a></li>
              <li><a href="#" className="hover:text-white">Como Funciona</a></li>
              <li><a href="#" className="hover:text-white">Afiliados</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-4">Ajuda</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="#" className="hover:text-white">Dúvidas Frequentes</a></li>
              <li><a href="#" className="hover:text-white">Termos de Uso</a></li>
              <li><a href="#" className="hover:text-white">Política de Privacidade</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-4">Siga-nos</h4>
            <div className="flex gap-4">
              <a href="#" className="bg-white/10 p-2 rounded-full hover:bg-[#FF4D00] transition-colors"><Instagram className="w-5 h-5" /></a>
              <a href="#" className="bg-white/10 p-2 rounded-full hover:bg-[#FF4D00] transition-colors"><Facebook className="w-5 h-5" /></a>
              <a href="#" className="bg-white/10 p-2 rounded-full hover:bg-[#FF4D00] transition-colors"><Youtube className="w-5 h-5" /></a>
            </div>
          </div>
        </div>
        
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-500">
          <p>© 2024 Achadinhos da Casa. Todos os direitos reservados.</p>
          <div className="flex gap-4">
            <span>Powered by AI Studio</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
