import React, { useState } from 'react';
import { Search, ShoppingCart, User, Menu, X, Bell, Trophy } from 'lucide-react';
import { useFirebase } from '../FirebaseContext';
import { cn } from '../lib/utils';
import { motion, AnimatePresence } from 'motion/react';

export default function Navbar() {
  const { user, profile, login, logout } = useFirebase();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchFocused, setIsSearchFocused] = useState(false);

  return (
    <nav className="sticky top-0 z-50 w-full bg-white border-b border-gray-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 gap-4">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center gap-2">
            <div className="w-8 h-8 bg-[#FF4D00] rounded-lg flex items-center justify-center">
              <ShoppingCart className="text-white w-5 h-5" />
            </div>
            <span className="text-xl font-bold tracking-tight hidden sm:block">
              Achadinhos<span className="text-[#FF4D00]">Casa</span>
            </span>
          </div>

          {/* Search Bar */}
          <div className="flex-1 max-w-2xl relative">
            <div className={cn(
              "relative flex items-center bg-gray-100 rounded-full px-4 py-2 transition-all duration-300",
              isSearchFocused ? "bg-white ring-2 ring-[#FF4D00]/20 shadow-lg" : ""
            )}>
              <Search className="w-5 h-5 text-gray-400" />
              <input 
                type="text" 
                placeholder="Busque por ofertas virais..."
                className="bg-transparent border-none focus:ring-0 w-full ml-2 text-sm text-gray-800 placeholder-gray-500"
                onFocus={() => setIsSearchFocused(true)}
                onBlur={() => setIsSearchFocused(false)}
              />
              <button className="bg-[#FF4D00] text-white px-4 py-1 rounded-full text-xs font-semibold ml-2 hidden sm:block">
                Buscar
              </button>
            </div>
          </div>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center gap-4">
            {user ? (
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2 bg-[#FF4D00]/10 px-3 py-1.5 rounded-full text-[#FF4D00] font-bold">
                  <Trophy className="w-4 h-4" />
                  <span className="text-sm">{profile?.points || 0} pts</span>
                </div>
                <button className="relative p-2 text-gray-500 hover:text-[#FF4D00] transition-colors">
                  <Bell className="w-6 h-6" />
                  <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
                </button>
                <div className="group relative">
                  <button className="flex items-center gap-2 p-1 rounded-full hover:bg-gray-100 transition-colors">
                    <img 
                      src={user.photoURL || `https://api.dicebear.com/7.x/avataaars/svg?seed=${user.uid}`} 
                      alt="avatar" 
                      className="w-8 h-8 rounded-full border-2 border-[#FF4D00]"
                    />
                  </button>
                  <div className="absolute right-0 top-full mt-2 w-48 bg-white rounded-xl shadow-xl border border-gray-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                    <div className="p-3 border-b border-gray-50">
                      <p className="text-sm font-semibold">{user.displayName}</p>
                      <p className="text-xs text-gray-500 truncate">{user.email}</p>
                    </div>
                    <button onClick={logout} className="w-full text-left p-3 text-sm text-red-500 hover:bg-red-50 rounded-b-xl transition-colors">
                      Sair
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <button 
                onClick={login}
                className="flex items-center gap-2 bg-[#FF4D00] text-white px-6 py-2 rounded-full font-semibold hover:bg-[#E64500] transition-all transform hover:scale-105"
              >
                <User className="w-5 h-5" />
                Entrar
              </button>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button className="md:hidden p-2 text-gray-600" onClick={() => setIsMenuOpen(true)}>
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isMenuOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 z-[60]"
              onClick={() => setIsMenuOpen(false)}
            />
            <motion.div 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              className="fixed right-0 top-0 h-full w-[80%] max-w-xs bg-white z-[70] shadow-2xl p-6"
            >
              <div className="flex justify-between items-center mb-8">
                <span className="text-xl font-bold">Menu</span>
                <button onClick={() => setIsMenuOpen(false)}>
                  <X className="w-6 h-6" />
                </button>
              </div>
              
              <div className="flex flex-col gap-6">
                {!user && (
                  <button onClick={login} className="w-full bg-[#FF4D00] text-white py-3 rounded-xl font-bold text-center">
                    Fazer Login
                  </button>
                )}
                {user && (
                  <div className="bg-gray-50 p-4 rounded-xl flex items-center gap-4">
                    <img src={user.photoURL || ''} alt="" className="w-12 h-12 rounded-full" />
                    <div>
                      <p className="font-bold">{user.displayName}</p>
                      <p className="text-sm text-[#FF4D00] font-bold">{profile?.points} Pontos</p>
                    </div>
                  </div>
                )}
                <div className="space-y-4">
                  <a href="#" className="block py-2 text-lg font-medium border-b border-gray-50 hover:text-[#FF4D00]">🏠 Início</a>
                  <a href="#" className="block py-2 text-lg font-medium border-b border-gray-50 hover:text-[#FF4D00]">🔥 Ofertas Relâmpago</a>
                  <a href="#" className="block py-2 text-lg font-medium border-b border-gray-50 hover:text-[#FF4D00]">⭐ Mais Vendidos</a>
                  <a href="#" className="block py-2 text-lg font-medium border-b border-gray-50 hover:text-[#FF4D00]">🏆 Leaderboard</a>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </nav>
  );
}
