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
      <div className="bg-slate-100 p-4 border-b border-slate-200 shrink-0">
        <h3 className="font-bold text-slate-800 uppercase tracking-wider text-center">Most Goals by Team</h3>
      </div>
      <div className={`divide-y divide-slate-100 flex-1 ${showAll ? 'max-h-[600px] overflow-y-auto scrollbar-thin' : ''}`}>
        {listTeams.map((t: any, idx: number) => (
          <div key={t.team.id} className="p-4 flex items-center justify-between hover:bg-slate-50 transition">
            <div className="flex items-center space-x-3">
              <div className="w-6 text-center font-bold text-slate-400">{idx + 1}</div>
              <img src={t.team.crest} className="w-6 h-6 object-contain" />
              <p className="font-semibold text-slate-800">{t.team.name}</p>
            </div>
            <div className="bg-primary text-white rounded px-2 py-1 font-bold text-sm">{t.goalsFor}</div>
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
