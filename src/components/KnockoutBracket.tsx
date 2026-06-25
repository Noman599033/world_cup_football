import React from 'react';

const getTeam = (standings: any, groupLetter: string, pos: number) => {
  if (!standings || !Array.isArray(standings)) return null;
  const group = standings.find((g: any) => 
    g.group?.toUpperCase() === `GROUP ${groupLetter}` || 
    g.group?.toUpperCase() === `GROUP_${groupLetter}`
  );
  if (!group || group.table.length < pos) return null;
  return group.table[pos - 1].team;
};

const findTeamByName = (standings: any, name: string) => {
  if (!standings || !Array.isArray(standings)) return { name };
  for (const group of standings) {
    for (const row of group.table) {
      if (row.team.name === name) return row.team;
    }
  }
  return { name };
};

const BracketNode = ({ matchInfo }: any) => {
  return (
    <div className="bg-white border border-slate-200 shadow-sm rounded-lg overflow-hidden w-48 xl:w-64 flex-shrink-0 relative z-10 transition hover:border-primary hover:shadow-md">
      <div className="bg-slate-100 px-3 py-1.5 text-[10px] font-bold text-slate-600 flex justify-between uppercase tracking-wider">
        <span>{matchInfo.id ? `Match ${matchInfo.id}` : matchInfo.title}</span>
      </div>
      <div className="p-2 text-xs flex flex-col space-y-2">
        {/* Team 1 */}
        <div className="flex items-center space-x-2">
          <div className="w-5 h-5 bg-slate-50 border border-slate-100 rounded flex items-center justify-center overflow-hidden shrink-0">
            {matchInfo.t1Team?.crest ? <img src={matchInfo.t1Team.crest} alt="" className="w-4 h-4 object-contain" /> : <span className="text-[9px] text-slate-300">?</span>}
          </div>
          <span className={`font-semibold truncate ${matchInfo.t1Team ? 'text-slate-900' : 'text-slate-400'}`} title={matchInfo.t1Team?.name || matchInfo.t1}>
            {matchInfo.t1Team?.name || matchInfo.t1}
          </span>
        </div>
        {/* Team 2 */}
        <div className="flex items-center space-x-2">
          <div className="w-5 h-5 bg-slate-50 border border-slate-100 rounded flex items-center justify-center overflow-hidden shrink-0">
            {matchInfo.t2Team?.crest ? <img src={matchInfo.t2Team.crest} alt="" className="w-4 h-4 object-contain" /> : <span className="text-[9px] text-slate-300">?</span>}
          </div>
          <span className={`font-semibold truncate ${matchInfo.t2Team ? 'text-slate-900' : 'text-slate-400'}`} title={matchInfo.t2Team?.name || matchInfo.t2}>
            {matchInfo.t2Team?.name || matchInfo.t2}
          </span>
        </div>
      </div>
      {(matchInfo.date || matchInfo.venue) && (
        <div className="bg-slate-50 border-t border-slate-100 px-2 py-1 text-[9px] text-slate-400 text-center truncate">
          {matchInfo.date} • {matchInfo.venue}
        </div>
      )}
    </div>
  );
};

const GroupOfMatches = ({ matches, spacingClasses }: any) => (
  <div className={`flex flex-col justify-around ${spacingClasses}`}>
    {matches.map((m: any, i: number) => (
      <div key={m.id || i} className="flex items-center">
        <BracketNode matchInfo={m} />
      </div>
    ))}
  </div>
);

const KnockoutBracket = ({ standings }: any) => {
  const roundOf32 = [
    // LEFT SIDE MAP
    { id: 74, date: 'June 29', venue: 'Foxborough', t1: 'Germany', t2: '3rd A/B/C/D/F', t1Team: findTeamByName(standings, 'Germany'), t2Team: getTeam(standings, 'A', 3) },
    { id: 77, date: 'June 30', venue: 'New Jersey', t1: 'Winner I', t2: '3rd C/D/F/G/H', t1Team: getTeam(standings, 'I', 1), t2Team: getTeam(standings, 'B', 3) },
    { id: 90, date: 'June 28', venue: 'Inglewood', t1: 'Runner-up A', t2: 'Runner-up B', t1Team: getTeam(standings, 'A', 2), t2Team: getTeam(standings, 'B', 2) },
    { id: 75, date: 'June 29', venue: 'Guadalupe', t1: 'Winner F', t2: 'Runner-up C', t1Team: getTeam(standings, 'F', 1), t2Team: getTeam(standings, 'C', 2) },
    { id: 98, date: 'July 2', venue: 'Toronto', t1: 'Runner-up K', t2: 'Runner-up L', t1Team: getTeam(standings, 'K', 2), t2Team: getTeam(standings, 'L', 2) },
    { id: 84, date: 'July 2', venue: 'Inglewood', t1: 'Winner H', t2: 'Runner-up J', t1Team: getTeam(standings, 'H', 1), t2Team: getTeam(standings, 'J', 2) },
    { id: 94, date: 'July 1', venue: 'Santa Clara', t1: 'United States', t2: '3rd B/E/F/I/J', t1Team: findTeamByName(standings, 'United States'), t2Team: getTeam(standings, 'C', 3) },
    { id: 82, date: 'July 1', venue: 'Seattle', t1: 'Winner G', t2: '3rd A/E/H/I/J', t1Team: getTeam(standings, 'G', 1), t2Team: getTeam(standings, 'D', 3) },
    
    // RIGHT SIDE MAP
    { id: 102, date: 'June 29', venue: 'Houston', t1: 'Winner C', t2: 'Runner-up F', t1Team: getTeam(standings, 'C', 1), t2Team: getTeam(standings, 'F', 2) },
    { id: 78, date: 'June 30', venue: 'Arlington', t1: 'Runner-up E', t2: 'Runner-up I', t1Team: getTeam(standings, 'E', 2), t2Team: getTeam(standings, 'I', 2) },
    { id: 92, date: 'June 30', venue: 'Mexico City', t1: 'Mexico', t2: '3rd C/E/F/H/I', t1Team: findTeamByName(standings, 'Mexico'), t2Team: getTeam(standings, 'E', 3) },
    { id: 80, date: 'July 1', venue: 'Atlanta', t1: 'Winner L', t2: '3rd E/H/I/J/K', t1Team: getTeam(standings, 'L', 1), t2Team: getTeam(standings, 'F', 3) },
    { id: 100, date: 'July 3', venue: 'Miami', t1: 'Winner J', t2: 'Runner-up H', t1Team: getTeam(standings, 'J', 1), t2Team: getTeam(standings, 'H', 2) },
    { id: 88, date: 'July 3', venue: 'Arlington', t1: 'Runner-up D', t2: 'Runner-up G', t1Team: getTeam(standings, 'D', 2), t2Team: getTeam(standings, 'G', 2) },
    { id: 96, date: 'July 2', venue: 'Vancouver', t1: 'Winner B', t2: '3rd E/F/G/I/J', t1Team: getTeam(standings, 'B', 1), t2Team: getTeam(standings, 'G', 3) },
    { id: 85, date: 'July 3', venue: 'Kansas City', t1: 'Winner K', t2: '3rd D/E/I/J/L', t1Team: getTeam(standings, 'K', 1), t2Team: getTeam(standings, 'H', 3) },
  ];

  const createDummyMatches = (count: number, roundTitle: string) => {
    return Array.from({ length: count }).map((_, i) => ({
      title: `${roundTitle} ${i + 1}`,
      t1: 'TBD', t2: 'TBD'
    }));
  };

  const leftR32 = roundOf32.slice(0, 8);
  const leftR16 = createDummyMatches(4, 'R16');
  const leftQF = createDummyMatches(2, 'QF');
  const leftSF = createDummyMatches(1, 'SF');

  const rightR32 = roundOf32.slice(8, 16);
  const rightR16 = createDummyMatches(4, 'R16');
  const rightQF = createDummyMatches(2, 'QF');
  const rightSF = createDummyMatches(1, 'SF');

  const finalMatch = createDummyMatches(1, 'Final');

  return (
    <div className="bg-slate-50 border border-slate-200 rounded-xl overflow-x-auto p-4 md:p-8">
      <div className="min-w-max">
        {/* Columns: R32 | R16 | QF | SF | FINAL | SF | QF | R16 | R32 */}
        <div className="flex justify-center space-x-4 md:space-x-8">
          
          {/* LEFT BRACKET */}
          <div className="flex space-x-4 md:space-x-8">
            <GroupOfMatches matches={leftR32} spacingClasses="h-full space-y-4" />
            <GroupOfMatches matches={leftR16} spacingClasses="h-full py-12 space-y-16" />
            <GroupOfMatches matches={leftQF} spacingClasses="h-full py-32 space-y-[12rem]" />
            <GroupOfMatches matches={leftSF} spacingClasses="h-full py-64" />
          </div>

          {/* FINAL */}
          <div className="flex flex-col justify-center px-4">
            <div className="text-center mb-8">
              <span className="bg-gradient-to-r from-accent to-yellow-500 text-white font-black px-6 py-2 rounded-full shadow-lg text-lg uppercase tracking-widest block transform scale-110">
                Final Match
              </span>
              <span className="text-slate-400 text-xs mt-2 block font-medium">July 19 - New York/New Jersey</span>
            </div>
            <BracketNode matchInfo={finalMatch[0]} />
          </div>

          {/* RIGHT BRACKET */}
          <div className="flex space-x-4 md:space-x-8 flex-row-reverse">
            <GroupOfMatches matches={rightR32} spacingClasses="h-full space-y-4" />
            <GroupOfMatches matches={rightR16} spacingClasses="h-full py-12 space-y-16 ml-4 md:ml-8" />
            <GroupOfMatches matches={rightQF} spacingClasses="h-full py-32 space-y-[12rem] ml-4 md:ml-8" />
            <GroupOfMatches matches={rightSF} spacingClasses="h-full py-64 ml-4 md:ml-8" />
          </div>

        </div>
      </div>
    </div>
  );
};

export default KnockoutBracket;
