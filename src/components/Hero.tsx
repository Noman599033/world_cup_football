import React from 'react';
import { motion } from 'framer-motion';
import { TrophyIcon, CalendarIcon, FireIcon, ChartBarIcon } from '@heroicons/react/24/outline';

const Hero = ({ tournament, matches }: any) => {
  const matchesList = matches?.matches || [];
  const totalMatches = matchesList.length || 104;
  const playedMatches = matchesList.filter((m: any) => m.status === 'FINISHED').length;
  
  const goalsScored = matchesList.reduce((acc: number, m: any) => {
    if (m.status === 'FINISHED') {
      return acc + (m.score?.fullTime?.home || 0) + (m.score?.fullTime?.away || 0);
    }
    return acc;
  }, 0);

  const avgGoals = playedMatches ? (goalsScored / playedMatches).toFixed(2) : 0;

  return (
    <div className="relative bg-gradient-to-r from-blue-900 to-blue-700 text-white overflow-hidden shadow-2xl">
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1518605368461-1e1e1fd1d1f0?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center opacity-20 mix-blend-overlay"></div>
      <div className="absolute inset-0 bg-blue-900/60 mix-blend-multiply"></div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 flex flex-col items-center justify-center text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
          <h1 className="text-5xl md:text-7xl font-black mb-4 tracking-tighter drop-shadow-lg text-transparent bg-clip-text bg-gradient-to-r from-accent to-white">
            FIFA WORLD CUP 2026
          </h1>
          <p className="text-xl md:text-2xl font-light mb-8 max-w-2xl mx-auto text-blue-100">
            Canada • Mexico • United States
          </p>
          
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-6 mt-12 w-full max-w-5xl mx-auto px-2">
            <motion.div whileHover={{ y: -5, scale: 1.02 }} className="bg-gradient-to-br from-slate-900/80 to-slate-800/80 backdrop-blur-md border border-slate-700/50 p-4 md:p-6 rounded-2xl flex flex-col items-center shadow-2xl shadow-black/30 group transition-all">
              <CalendarIcon className="w-7 h-7 md:w-9 md:h-9 text-blue-400 mb-2 md:mb-3 group-hover:scale-110 group-hover:text-blue-300 transition-all duration-300" />
              <span className="text-3xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-br from-white to-slate-300 tracking-tight">{totalMatches}</span>
              <span className="text-[10px] md:text-xs uppercase tracking-widest text-slate-400 font-bold mt-2 text-center">Total Matches</span>
            </motion.div>
            
            <motion.div whileHover={{ y: -5, scale: 1.02 }} className="bg-gradient-to-br from-slate-900/80 to-slate-800/80 backdrop-blur-md border border-slate-700/50 p-4 md:p-6 rounded-2xl flex flex-col items-center shadow-2xl shadow-black/30 group transition-all">
              <TrophyIcon className="w-7 h-7 md:w-9 md:h-9 text-accent mb-2 md:mb-3 group-hover:scale-110 group-hover:text-yellow-300 transition-all duration-300" />
              <span className="text-3xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-br from-white to-slate-300 tracking-tight">{playedMatches}</span>
              <span className="text-[10px] md:text-xs uppercase tracking-widest text-slate-400 font-bold mt-2 text-center">Matches Played</span>
            </motion.div>
            
            <motion.div whileHover={{ y: -5, scale: 1.02 }} className="bg-gradient-to-br from-slate-900/80 to-slate-800/80 backdrop-blur-md border border-slate-700/50 p-4 md:p-6 rounded-2xl flex flex-col items-center shadow-2xl shadow-black/30 group transition-all">
              <FireIcon className="w-7 h-7 md:w-9 md:h-9 text-red-500 mb-2 md:mb-3 group-hover:scale-110 group-hover:text-red-400 transition-all duration-300" />
              <span className="text-3xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-br from-white to-slate-300 tracking-tight">{goalsScored}</span>
              <span className="text-[10px] md:text-xs uppercase tracking-widest text-slate-400 font-bold mt-2 text-center">Goals Scored</span>
            </motion.div>
            
            <motion.div whileHover={{ y: -5, scale: 1.02 }} className="bg-gradient-to-br from-slate-900/80 to-slate-800/80 backdrop-blur-md border border-slate-700/50 p-4 md:p-6 rounded-2xl flex flex-col items-center shadow-2xl shadow-black/30 group transition-all">
              <ChartBarIcon className="w-7 h-7 md:w-9 md:h-9 text-green-400 mb-2 md:mb-3 group-hover:scale-110 group-hover:text-green-300 transition-all duration-300" />
              <span className="text-3xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-br from-white to-slate-300 tracking-tight">{avgGoals}</span>
              <span className="text-[10px] md:text-xs uppercase tracking-widest text-slate-400 font-bold mt-2 text-center">Avg Goals/Match</span>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};
export default Hero;
