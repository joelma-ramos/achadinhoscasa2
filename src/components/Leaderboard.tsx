import React, { useEffect, useState } from 'react';
import { collection, query, orderBy, limit, onSnapshot } from 'firebase/firestore';
import { db } from '../firebase';
import { LeaderboardEntry } from '../types';
import { Trophy, Medal, Award } from 'lucide-react';
import { motion } from 'motion/react';

export default function Leaderboard() {
  const [entries, setEntries] = useState<LeaderboardEntry[]>([]);

  useEffect(() => {
    const q = query(collection(db, 'leaderboard'), orderBy('points', 'desc'), limit(5));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data: LeaderboardEntry[] = [];
      snapshot.forEach((doc) => {
        data.push(doc.data() as LeaderboardEntry);
      });
      setEntries(data);
    });

    return () => unsubscribe();
  }, []);

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
      <div className="flex items-center gap-2 mb-6">
        <Trophy className="text-yellow-400 w-6 h-6" />
        <h2 className="text-xl font-bold">Top Vizinhos</h2>
      </div>

      <div className="space-y-4">
        {entries.map((entry, index) => (
          <motion.div 
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            key={entry.uid} 
            className="flex items-center justify-between p-3 rounded-xl hover:bg-gray-50 transition-colors"
          >
            <div className="flex items-center gap-3">
              <div className="relative">
                <img src={entry.photoURL || `https://api.dicebear.com/7.x/avataaars/svg?seed=${entry.uid}`} alt="" className="w-10 h-10 rounded-full" />
                <div className="absolute -top-1 -left-1 w-5 h-5 bg-white rounded-full shadow-sm flex items-center justify-center text-[10px] font-bold">
                  {index === 0 ? <Medal className="w-3 h-3 text-yellow-400" /> : index + 1}
                </div>
              </div>
              <span className="font-semibold text-sm truncate max-w-[120px]">{entry.displayName}</span>
            </div>
            <div className="flex flex-col items-end">
              <span className="text-[#FF4D00] font-bold text-sm">{entry.points}</span>
              <span className="text-[10px] text-gray-400 uppercase font-bold tracking-tighter">pontos</span>
            </div>
          </motion.div>
        ))}
      </div>
      
      <button className="w-full mt-6 py-3 text-sm font-bold text-gray-500 hover:text-[#FF4D00] transition-colors border-t border-gray-50">
        Ver Ranking Completo
      </button>
    </div>
  );
}
