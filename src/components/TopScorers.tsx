import React, { useState } from 'react';
import { WikipediaImage } from './WikipediaImage';

const TopScorers = ({ scorersData }: any) => {
  const [showAll, setShowAll] = useState(false);
  if (!scorersData || !scorersData.scorers || scorersData.scorers.length === 0) return null;

  const scorers = scorersData.scorers;
  const top1 = scorers[0];
  const maxDisplay = showAll ? scorers.length : 5;
  const listScorers = scorers.filter((s:any) => s.goals >= 1).slice(0, maxDisplay);

  return (
    <div className="bg-white rounded-xl shadow-lg border border-slate-200 overflow-hidden flex flex-col h-full w-full">
      <div className="bg-gradient-to-r from-blue-900 to-primary p-6 text-white text-center shrink-0">
        <h3 className="text-lg font-black uppercase tracking-wider mb-6 text-accent">Golden Boot Race</h3>
        
        {/* Top 1 Photo */}
        <div className="relative inline-block">
          <div className="w-24 h-24 rounded-full border-4 border-accent overflow-hidden mx-auto bg-slate-100 flex items-center justify-center shadow-2xl">
            <WikipediaImage name={top1.player.name} fallbackClass="w-full h-full rounded-full" />
          </div>
          <div className="absolute -bottom-3 -right-3 w-10 h-10 bg-white rounded-full p-1 shadow-md">
            <img src={top1.team.crest} alt={top1.team.name} className="w-full h-full object-contain" />
          </div>
          <div className="absolute -top-3 -left-3 bg-accent text-blue-900 w-8 h-8 rounded-full flex items-center justify-center font-black shadow-md border-2 border-white">
            1
          </div>
        </div>
        <h4 className="text-xl font-bold mt-4">{top1.player.name}</h4>
        <p className="text-blue-200 font-medium">{top1.goals} Goals</p>
      </div>
      
      <div className={`divide-y divide-slate-100 flex-1 ${showAll ? 'max-h-[360px] overflow-y-auto scrollbar-thin' : ''}`}>
        {listScorers.map((s: any, idx: number) => (
          <div key={s.player.id} className="p-4 flex items-center justify-between hover:bg-slate-50 transition">
            <div className="flex items-center space-x-4">
              <div className="w-6 text-center font-bold text-slate-400">{idx + 1}</div>
              <img src={s.team.crest} className="w-6 h-6 object-contain" />
              <div>
                <p className="font-semibold text-slate-800">{s.player.name}</p>
                <p className="text-xs text-slate-500">{s.team.name}</p>
              </div>
            </div>
            <div className="font-black text-lg text-primary">{s.goals}</div>
          </div>
        ))}
      </div>
      
      {scorers.filter((s:any) => s.goals >= 1).length > 5 && (
        <button 
          onClick={() => setShowAll(!showAll)}
          className="w-full p-4 text-center text-sm font-semibold text-primary hover:bg-slate-50 transition border-t border-slate-100 shrink-0 mt-auto"
        >
          {showAll ? 'Show Top 5 Only' : 'View Full List (1+ Goals)'}
        </button>
      )}
    </div>
  );
};
export default TopScorers;
