import React from 'react';
import { motion } from 'framer-motion';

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
          
          <div className="flex flex-wrap justify-center gap-6 mt-8">
            <div className="glass px-6 py-4 rounded-2xl flex flex-col items-center">
              <span className="text-3xl font-bold">{totalMatches}</span>
              <span className="text-xs uppercase tracking-wider text-blue-200">Total Matches</span>
            </div>
            <div className="glass px-6 py-4 rounded-2xl flex flex-col items-center">
              <span className="text-3xl font-bold">{playedMatches}</span>
              <span className="text-xs uppercase tracking-wider text-blue-200">Matches Played</span>
            </div>
            <div className="glass px-6 py-4 rounded-2xl flex flex-col items-center">
              <span className="text-3xl font-bold">{goalsScored}</span>
              <span className="text-xs uppercase tracking-wider text-blue-200">Goals Scored</span>
            </div>
            <div className="glass px-6 py-4 rounded-2xl flex flex-col items-center">
              <span className="text-3xl font-bold">{avgGoals}</span>
              <span className="text-xs uppercase tracking-wider text-blue-200">Avg Goals/Match</span>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};
export default Hero;
