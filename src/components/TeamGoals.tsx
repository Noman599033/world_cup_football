import React, { useState } from 'react';

const TeamGoals = ({ standings }: any) => {
  const [showAll, setShowAll] = useState(false);
  if (!standings) return null;

  const allTeams: any[] = [];
  standings.forEach((g: any) => {
    g.table.forEach((row: any) => {
      allTeams.push({
        team: row.team,
        goalsFor: row.goalsFor || 0
      });
    });
  });


  allTeams.sort((a, b) => b.goalsFor - a.goalsFor);
  const displayCount = showAll ? allTeams.length : 10;
  const listTeams = allTeams.slice(0, displayCount);

  return (
    <div className="bg-white rounded-xl shadow-lg border border-slate-200 overflow-hidden flex flex-col h-full w-full">
      <div className="bg-theme-gradient p-6 text-white text-center shrink-0">
        <h3 className="text-xl font-black uppercase tracking-wider text-accent flex items-center justify-center gap-2">
          Most Goals by Team
        </h3>
      </div>
      <div className={`divide-y divide-slate-100 flex-1 ${showAll ? 'max-h-[600px] overflow-y-auto scrollbar-thin' : ''}`}>
        {listTeams.map((t: any, idx: number) => (
          <div key={t.team.id} className="p-4 flex items-center justify-between hover:bg-slate-50 transition border-b border-slate-50 last:border-0">
            <div className="flex items-center space-x-4">
              <div className="w-6 text-center font-bold text-slate-400">{idx + 1}</div>
              <img src={t.team.crest} className="w-8 h-8 object-contain drop-shadow-sm" alt={t.team.name} />
              <p className="font-semibold text-slate-800 leading-tight">{t.team.name}</p>
            </div>
            <div className="bg-theme-gradient text-white rounded-lg px-3 py-1 font-black shadow-md flex items-center gap-1">
              <span>{t.goalsFor}</span>
              <span className="text-xs opacity-80"></span>
            </div>
          </div>
        ))}
      </div>
      {allTeams.length > 10 && (
        <button
          onClick={() => setShowAll(!showAll)}
          className="w-full p-4 text-center text-sm font-semibold text-slate-600 hover:bg-slate-50 transition border-t border-slate-100 shrink-0 mt-auto"
        >
          {showAll ? 'Show Top 10 Only' : 'View Full List'}
        </button>
      )}
    </div>
  );
};
export default TeamGoals;
