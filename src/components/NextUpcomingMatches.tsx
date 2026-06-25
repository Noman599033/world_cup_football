import React from 'react';
import { motion } from 'framer-motion';
import { formatToBDTime } from '../utils/timeFormat';

const NextUpcomingMatches = ({ matches }: any) => {
  if (!matches || !Array.isArray(matches) || matches.length === 0) return null;

  const activeMatches = matches.filter((m: any) => {
    if (!['IN_PLAY', 'PAUSED'].includes(m.status)) return false;
    const delta = Math.floor((new Date().getTime() - new Date(m.utcDate).getTime()) / 60000);
    const maxDuration = m.stage === 'GROUP_STAGE' ? 120 : 160;
    return delta < maxDuration;
  });

  const scheduledMatches = matches.filter((m: any) => 
    (m.status === 'TIMED' || m.status === 'SCHEDULED') && new Date(m.utcDate) > new Date(Date.now() - 1000 * 60 * 60 * 4)
  ).sort((a: any, b: any) => new Date(a.utcDate).getTime() - new Date(b.utcDate).getTime());

  const upcomingBig = activeMatches.length > 0 ? activeMatches[0] : scheduledMatches[0];

  const upcomingMatches = scheduledMatches
    .filter((m: any) => upcomingBig && m.id !== upcomingBig.id)
    .slice(0, 3);

  if (upcomingMatches.length === 0) return null;

  return (
    <div className="w-full my-8">
      <h2 className="text-2xl font-bold text-slate-800 mb-6 uppercase tracking-wider border-b-2 border-slate-200 pb-2">Upcoming Next Matches</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {upcomingMatches.map((m: any, i: number) => (
          <motion.div 
             key={m.id}
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             transition={{ delay: i * 0.1 }}
             className="bg-white rounded-2xl shadow-lg border border-slate-100 p-6 flex flex-col hover:shadow-xl transition-shadow"
          >
            <div className="flex justify-between items-start text-xs text-slate-500 font-bold mb-4">
               <span className="mt-1">MATCH {i + 1}</span>
               <div className="text-indigo-600 bg-indigo-50 px-2.5 py-1.5 rounded-lg flex flex-col items-end text-right leading-tight">
                  {(() => {
                    const parts = formatToBDTime(m.utcDate).split(', ');
                    const time = parts.pop();
                    const date = parts.join(', ');
                    return (
                      <>
                        <span>{date}</span>
                        <span className="font-black mt-0.5">{time}</span>
                      </>
                    );
                  })()}
               </div>
            </div>
            
            <div className="flex items-center justify-between mb-4 flex-1">
              {/* Home */}
              <div className="flex flex-col items-center flex-1">
                <img src={m.homeTeam?.crest} className="w-12 h-12 object-contain mb-2" alt={m.homeTeam?.name} />
                <span className="text-sm font-black text-center leading-tight w-full break-words">{m.homeTeam?.tla || m.homeTeam?.name}</span>
              </div>
              
              <div className="px-4 text-slate-300 font-black italic">VS</div>
              
              {/* Away */}
              <div className="flex flex-col items-center flex-1">
                <img src={m.awayTeam?.crest} className="w-12 h-12 object-contain mb-2" alt={m.awayTeam?.name} />
                <span className="text-sm font-black text-center leading-tight w-full break-words">{m.awayTeam?.tla || m.awayTeam?.name}</span>
              </div>
            </div>
            
            <div className="mt-auto bg-slate-50 text-center py-2 rounded-lg text-xs font-semibold text-slate-600 border border-slate-100 uppercase tracking-wider">
              {(m.group || m.stage || '').replace(/_/g, ' ')}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default NextUpcomingMatches;
