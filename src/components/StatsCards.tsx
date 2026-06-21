import React from 'react';
import { motion } from 'framer-motion';

const StatsCards = ({ tournament, matches, standings }: any) => {
  const matchesList = matches?.matches || [];
  const totalMatches = matchesList.length || 104;
  const playedMatches = matchesList.filter((m: any) => m.status === 'FINISHED').length;
  
  const goalsScored = matchesList.reduce((acc: number, m: any) => {
    if (m.status === 'FINISHED') {
      return acc + (m.score?.fullTime?.home || 0) + (m.score?.fullTime?.away || 0);
    }
    return acc;
  }, 0);

  const stats = [
    { label: 'Total Matches', value: totalMatches, color: 'border-l-blue-500' },
    { label: 'Matches Played', value: playedMatches, color: 'border-l-green-500' },
    { label: 'Goals Scored', value: goalsScored, color: 'border-l-yellow-500' },
    { label: 'Avg Goals/Match', value: playedMatches ? (goalsScored / playedMatches).toFixed(2) : 0, color: 'border-l-purple-500' }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 -mt-8 relative z-10">
      {stats.map((stat, i) => (
        <motion.div 
          key={stat.label}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.1 }}
          className={`bg-white rounded-xl shadow-lg p-6 border-l-4 ${stat.color}`}
        >
          <dt className="text-sm font-medium text-slate-500 truncate">{stat.label}</dt>
          <dd className="mt-1 text-3xl font-bold text-slate-900">{stat.value}</dd>
        </motion.div>
      ))}
    </div>
  );
};
export default StatsCards;
