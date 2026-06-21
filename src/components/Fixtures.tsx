import React, { useState } from 'react';
import { formatToBDTime } from '../utils/timeFormat';

const Fixtures = ({ matches }: any) => {
  const [filter, setFilter] = useState('ALL');
  const [displayCount, setDisplayCount] = useState(30);
  
  if (!matches) return null;
  
  const filteredMatches = matches.filter((m: any) => {
    if (filter === 'FINISHED') return m.status === 'FINISHED';
    if (filter === 'SCHEDULED') return m.status === 'TIMED' || m.status === 'SCHEDULED';
    // By default sort by date mostly
    return true;
  });

  const visibleMatches = filteredMatches.slice(0, displayCount);

  // Group by Date string
  const groupedMatches: { [key: string]: any[] } = {};
  visibleMatches.forEach((m: any) => {
    const day = formatToBDTime(m.utcDate).split(', ')[0];
    if (!groupedMatches[day]) groupedMatches[day] = [];
    groupedMatches[day].push(m);
  });

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
      <div className="bg-slate-50 px-6 py-4 border-b border-slate-200 flex space-x-4">
        {['ALL', 'FINISHED', 'SCHEDULED'].map(f => (
          <button 
            key={f}
            onClick={() => { setFilter(f); setDisplayCount(30); }}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition ${filter === f ? 'bg-primary text-white shadow' : 'bg-white text-slate-600 hover:bg-slate-100'}`}
          >
            {f}
          </button>
        ))}
      </div>
      
      <div className="divide-y divide-slate-100">
        {Object.entries(groupedMatches).map(([day, dayMatches]) => (
          <div key={day} className="flex flex-col">
            <div className="bg-slate-100 py-2 px-6 shadow-inner border-y border-slate-200 sticky top-0 z-10">
              <span className="font-black text-slate-700 tracking-wider uppercase text-sm">{day}</span>
            </div>
            
            {dayMatches.map((match: any) => {
               const bdtString = formatToBDTime(match.utcDate);
               const timeOnly = bdtString.includes(', ') ? bdtString.split(', ')[1].replace(' (BD Time)', '') : bdtString;
               
               return (
                <div key={match.id} className="p-4 sm:px-6 hover:bg-slate-50 transition flex flex-col sm:flex-row sm:items-center justify-between group">
                  <div className="mb-4 sm:mb-0 w-full sm:w-1/4">
                    <p className="text-[14px] font-black text-primary">{timeOnly} <span className="text-xs text-slate-400 uppercase tracking-widest ml-1">BST</span></p>
                    <p className="text-xs text-slate-500 font-bold mt-1">{match.group || match.stage.replace(/_/g, ' ')}</p>
                  </div>
                  
                  <div className="flex items-center justify-center flex-1">
                    <div className="flex items-center w-full justify-end pr-4 sm:pr-8">
                      <span className="font-semibold text-slate-800 text-sm md:text-base">{match.homeTeam.name}</span>
                      <img src={match.homeTeam.crest} alt="" className="w-8 h-8 ml-3 object-contain" />
                    </div>
                    
                    <div className="px-4 text-center shrink-0">
                      {match.status === 'FINISHED' ? (
                        <span className="px-3 py-1 bg-slate-900 text-white font-bold rounded text-lg">
                          {match.score?.fullTime?.home ?? 0} - {match.score?.fullTime?.away ?? 0}
                        </span>
                      ) : ['IN_PLAY', 'PAUSED'].includes(match.status) ? (
                        <span className="px-3 py-1 bg-red-600 shadow-lg shadow-red-500/40 text-white font-bold rounded text-lg animate-pulse">
                          {match.score?.fullTime?.home ?? 0} - {match.score?.fullTime?.away ?? 0}
                        </span>
                      ) : (
                        <span className="px-3 py-1 bg-slate-100 text-slate-600 font-bold rounded text-sm whitespace-nowrap">
                          VS
                        </span>
                      )}
                    </div>
                    
                    <div className="flex items-center w-full justify-start pl-4 sm:pl-8">
                      <img src={match.awayTeam.crest} alt="" className="w-8 h-8 mr-3 object-contain" />
                      <span className="font-semibold text-slate-800 text-sm md:text-base">{match.awayTeam.name}</span>
                    </div>
                  </div>
                </div>
               );
            })}
          </div>
        ))}
      </div>
      
      {filteredMatches.length > displayCount && (
        <button 
          onClick={() => setDisplayCount(prev => prev + 30)}
          className="w-full p-4 text-center text-sm font-semibold text-primary hover:bg-blue-50 transition border-t border-slate-200"
        >
          Load More Matches
        </button>
      )}
    </div>
  );
};
export default Fixtures;
