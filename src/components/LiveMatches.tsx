import React from 'react';
import { motion } from 'framer-motion';

const LiveMatches = ({ matches }: any) => {
  const liveMatches = (Array.isArray(matches) ? matches : [])?.filter((m: any) => ['IN_PLAY', 'PAUSED'].includes(m.status)) || [];

  if (liveMatches.length === 0) {
    return (
      <div className="bg-white rounded-xl shadow-soft p-12 text-center border border-slate-100">
        <svg className="mx-auto h-12 w-12 text-slate-300 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        <p className="text-lg text-slate-500 font-medium">No live matches at the moment</p>
        <p className="text-sm text-slate-400 mt-2">Check the fixtures section for upcoming games</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {liveMatches.map((match: any) => (
        <motion.div key={match.id} className="bg-white rounded-xl border border-red-100 shadow-lg overflow-hidden" whileHover={{ y: -4 }}>
          <div className="bg-red-50 px-4 py-2 flex justify-between items-center border-b border-red-100">
            <span className="text-xs font-bold text-red-600 flex items-center">
              <span className="w-2 h-2 bg-red-600 rounded-full mr-2 animate-ping"></span>
              {match.status === 'PAUSED' ? 'HT' : match.minute ? `${match.minute}'` : 'LIVE'}
            </span>
            <span className="text-xs text-slate-500 font-medium">{match.stage.replace(/_/g, ' ')}</span>
          </div>
          <div className="p-6">
            <div className="flex justify-between items-center space-x-4">
              <div className="flex flex-col items-center flex-1">
                <img src={match.homeTeam.crest} alt={match.homeTeam.name} className="w-12 h-12 object-contain mb-2" />
                <span className="text-sm font-bold text-center">{match.homeTeam.tla || match.homeTeam.name}</span>
              </div>
              <div className="flex flex-col items-center justify-center px-4">
                <div className="text-3xl font-black mb-1 bg-slate-900 text-white px-4 py-2 rounded-lg tracking-widest">
                  {match.score.fullTime.home ?? 0} - {match.score.fullTime.away ?? 0}
                </div>
              </div>
              <div className="flex flex-col items-center flex-1">
                <img src={match.awayTeam.crest} alt={match.awayTeam.name} className="w-12 h-12 object-contain mb-2" />
                <span className="text-sm font-bold text-center">{match.awayTeam.tla || match.awayTeam.name}</span>
              </div>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
};
export default LiveMatches;
