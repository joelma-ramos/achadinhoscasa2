import React from 'react';
import { Sofa, Refrigerator, Smartphone, Home, Shirt, Box } from 'lucide-react';

const CATEGORIES = [
  { name: 'Tudo', icon: Box, active: true },
  { name: 'Casa', icon: Home },
  { name: 'Móveis', icon: Sofa },
  { name: 'Eletro', icon: Refrigerator },
  { name: 'Eletrônicos', icon: Smartphone },
  { name: 'Moda', icon: Shirt },
];

export default function CategoryNav() {
  return (
    <div className="bg-white sticky top-16 z-40 border-b border-gray-50 overflow-x-auto no-scrollbar">
      <div className="max-w-7xl mx-auto px-4 h-14 flex items-center gap-8">
        {CATEGORIES.map((cat) => (
          <button 
            key={cat.name}
            className={`flex items-center gap-2 whitespace-nowrap px-1 h-full border-b-2 transition-all ${
              cat.active ? 'border-[#FF4D00] text-[#FF4D00] font-bold' : 'border-transparent text-gray-500 hover:text-[#FF4D00]'
            }`}
          >
            <cat.icon className="w-4 h-4" />
            <span className="text-sm">{cat.name}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
