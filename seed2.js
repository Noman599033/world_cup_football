import fs from 'fs';
import path from 'path';

const src = 'c:\\xampp\\htdocs\\football\\src';

const files = {
  'utils/timeFormat.ts': `
export const formatToBDTime = (utcDateString: string) => {
  const date = new Date(utcDateString);
  return date.toLocaleString('en-US', {
    timeZone: 'Asia/Dhaka',
    month: 'short',
    day: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  });
};
`,
  'components/UpcomingMatchBig.tsx': `import React from 'react';
import { formatToBDTime } from '../utils/timeFormat';
import { motion } from 'framer-motion';

const UpcomingMatchBig = ({ matches }: any) => {
  if (!matches) return null;
  const upcoming = matches.filter((m: any) => m.status === 'TIMED' || m.status === 'SCHEDULED' || new Date(m.utcDate) > new Date()).sort((a: any, b: any) => new Date(a.utcDate).getTime() - new Date(b.utcDate).getTime())[0];
  
  if (!upcoming) return null;

  return (
    <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="my-12 relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-primary to-blue-900 shadow-2xl border border-blue-800">
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1518605368461-1e1e1fd1d1f0?q=80&w=2000&auto=format&fit=crop')] opacity-10 bg-cover bg-center mix-blend-overlay"></div>
      
      <div className="relative z-10 px-6 py-12 md:p-16 flex flex-col items-center">
        <span className="bg-red-600 text-white text-xs font-black px-4 py-1.5 rounded-full tracking-widest uppercase mb-8 shadow-lg shadow-red-600/30 animate-pulse">
          Next Big Match
        </span>
        
        <div className="flex w-full max-w-4xl justify-between items-center space-x-4 md:space-x-12">
          {/* Team 1 */}
          <div className="flex flex-col items-center flex-1">
            <div className="w-24 h-24 md:w-40 md:h-40 bg-white/10 backdrop-blur-md rounded-full shadow-2xl flex items-center justify-center p-4 border border-white/20 mb-4 transform transition hover:scale-110">
              <img src={upcoming.homeTeam.crest} className="w-16 h-16 md:w-28 md:h-28 object-contain drop-shadow-xl" alt={upcoming.homeTeam.name} />
            </div>
            <h3 className="text-xl md:text-3xl text-white font-black text-center break-words">{upcoming.homeTeam.name}</h3>
          </div>
          
          {/* VS */}
          <div className="flex flex-col items-center justify-center -mt-8">
            <span className="text-4xl md:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-b from-accent to-yellow-600 italic">VS</span>
            <div className="mt-6 text-center bg-slate-900/50 backdrop-blur-sm rounded-xl px-4 py-2 border border-slate-700">
              <p className="text-accent font-bold text-sm md:text-lg">{formatToBDTime(upcoming.utcDate)}</p>
              <p className="text-slate-300 text-xs md:text-sm">BD Time</p>
            </div>
          </div>
          
          {/* Team 2 */}
          <div className="flex flex-col items-center flex-1">
            <div className="w-24 h-24 md:w-40 md:h-40 bg-white/10 backdrop-blur-md rounded-full shadow-2xl flex items-center justify-center p-4 border border-white/20 mb-4 transform transition hover:scale-110">
              <img src={upcoming.awayTeam.crest} className="w-16 h-16 md:w-28 md:h-28 object-contain drop-shadow-xl" alt={upcoming.awayTeam.name} />
            </div>
            <h3 className="text-xl md:text-3xl text-white font-black text-center break-words">{upcoming.awayTeam.name}</h3>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
export default UpcomingMatchBig;
`,
  'components/TopScorers.tsx': `import React, { useState } from 'react';

const TopScorers = ({ scorersData }: any) => {
  const [showAll, setShowAll] = useState(false);
  if (!scorersData || !scorersData.scorers || scorersData.scorers.length === 0) return null;

  const scorers = scorersData.scorers;
  const top1 = scorers[0];
  const maxDisplay = showAll ? scorers.filter((s:any) => s.goals > 1).length : 5;
  const listScorers = scorers.filter((s:any) => s.goals > 1).slice(0, Math.max(maxDisplay, 5));

  return (
    <div className="bg-white rounded-xl shadow-lg border border-slate-200 overflow-hidden">
      <div className="bg-gradient-to-r from-blue-900 to-primary p-6 text-white text-center">
        <h3 className="text-lg font-black uppercase tracking-wider mb-6 text-accent">Golden Boot Race</h3>
        
        {/* Top 1 Photo */}
        <div className="relative inline-block">
          <div className="w-24 h-24 rounded-full border-4 border-accent overflow-hidden mx-auto bg-slate-100 flex items-end justify-center shadow-2xl">
            <svg className="w-20 h-20 text-slate-400 -mb-2" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd"></path></svg>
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
      
      <div className="divide-y divide-slate-100">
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
      
      {scorers.filter((s:any) => s.goals > 1).length > 5 && (
        <button 
          onClick={() => setShowAll(!showAll)}
          className="w-full p-4 text-center text-sm font-semibold text-primary hover:bg-slate-50 transition border-t border-slate-100"
        >
          {showAll ? 'Show Top 5 Only' : 'View Full List (>1 Goals)'}
        </button>
      )}
    </div>
  );
};
export default TopScorers;
`,
  'components/TeamGoals.tsx': `import React, { useState } from 'react';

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
  const displayCount = showAll ? allTeams.length : 5;
  const listTeams = allTeams.slice(0, displayCount);

  return (
    <div className="bg-white rounded-xl shadow-lg border border-slate-200 overflow-hidden">
      <div className="bg-slate-100 p-4 border-b border-slate-200">
        <h3 className="font-bold text-slate-800 uppercase tracking-wider text-center">Most Goals by Team</h3>
      </div>
      <div className="divide-y divide-slate-100">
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
      {allTeams.length > 5 && (
        <button 
          onClick={() => setShowAll(!showAll)}
          className="w-full p-4 text-center text-sm font-semibold text-slate-600 hover:bg-slate-50 transition border-t border-slate-100"
        >
          {showAll ? 'Show Top 5 Only' : 'View Full List'}
        </button>
      )}
    </div>
  );
};
export default TeamGoals;
`
};

Object.entries(files).forEach(([filePath, content]) => {
  const fullPath = path.join(src, filePath);
  const dir = path.dirname(fullPath);
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(fullPath, content);
});
console.log('Extensions added.');
