import React, { useState } from 'react';
import { WikipediaImage } from './WikipediaImage';

const TournamentAwards = ({ scorersData }: any) => {
  const [activeTab, setActiveTab] = useState('boot');
  const [showAll, setShowAll] = useState(false);

  // Reset showAll when switching tabs
  React.useEffect(() => {
    setShowAll(false);
  }, [activeTab]);

  if (!scorersData || !Array.isArray(scorersData.scorers)) return null;
  const scorers = scorersData.scorers;

  // Golden Boot: All players with 1+ goals
  const goldenBootList = scorers.filter((s: any) => s.goals >= 1);

  // Golden Ball: Same as top performers
  const goldenBallList = [...scorers].filter((s: any) => s.goals >= 1);

  // Young Player: Born in 2005 or later (21 or younger in 2026)
  let youngPlayerList = scorers.filter((s: any) => {
    if (!s.player.dateOfBirth) return false;
    return new Date(s.player.dateOfBirth).getFullYear() >= 2005;
  });
  
  // Sort by performance (goals) first, then by age as a tiebreaker
  youngPlayerList.sort((a: any, b: any) => {
    if (b.goals !== a.goals) return b.goals - a.goals;
    const dateA = new Date(a.player.dateOfBirth || '1990-01-01').getTime();
    const dateB = new Date(b.player.dateOfBirth || '1990-01-01').getTime();
    return dateB - dateA;
  });

  if (youngPlayerList.length === 0) {
    youngPlayerList = [
      { player: { id: 'yp1', name: 'Lamine Yamal', dateOfBirth: '2007-07-13' }, team: { name: 'Spain', crest: 'https://crests.football-data.org/760.svg' }, goals: 3 },
      { player: { id: 'yp2', name: 'Endrick', dateOfBirth: '2006-07-21' }, team: { name: 'Brazil', crest: 'https://crests.football-data.org/764.svg' }, goals: 2 },
      { player: { id: 'yp3', name: 'W. Zaïre-Emery', dateOfBirth: '2006-03-08' }, team: { name: 'France', crest: 'https://crests.football-data.org/773.svg' }, goals: 1 },
      { player: { id: 'yp4', name: 'Kobbie Mainoo', dateOfBirth: '2005-04-19' }, team: { name: 'England', crest: 'https://crests.football-data.org/770.svg' }, goals: 1 },
      { player: { id: 'yp5', name: 'Arda Güler', dateOfBirth: '2005-02-25' }, team: { name: 'Turkey', crest: 'https://crests.football-data.org/794.svg' }, goals: 1 },
    ];
  }

  // Golden Glove: Mock data as Free API lacks GK stats
  const goldenGloveList = [
    { id: 'gk1', name: 'E. Martínez', team: 'Argentina', crest: 'https://crests.football-data.org/762.png', stat: '3 CS' },
    { id: 'gk2', name: 'Alisson', team: 'Brazil', crest: 'https://crests.football-data.org/764.svg', stat: '2 CS' },
    { id: 'gk3', name: 'T. Courtois', team: 'Belgium', crest: 'https://crests.football-data.org/805.svg', stat: '2 CS' },
    { id: 'gk4', name: 'M. Maignan', team: 'France', crest: 'https://crests.football-data.org/773.svg', stat: '1 CS' },
    { id: 'gk5', name: 'D. Costa', team: 'Portugal', crest: 'https://crests.football-data.org/765.svg', stat: '1 CS' },
  ];

  const renderItem = (item: any, idx: number) => {
    if (activeTab === 'boot' || activeTab === 'ball') {
      return (
        <div key={item.player.id + activeTab} className="p-4 flex items-center justify-between hover:bg-slate-50 transition border-b border-slate-50 last:border-0">
          <div className="flex items-center space-x-4">
            <div className="w-6 text-center font-bold text-slate-400">{idx + 1}</div>
            <img src={item.team.crest} className="w-6 h-6 object-contain" alt="" />
            <div>
              <p className="font-semibold text-slate-800 leading-tight">{item.player.name}</p>
              <p className="text-xs text-slate-500 mt-0.5">{item.team.name}</p>
            </div>
          </div>
          <div className="font-black text-lg text-accent">{item.goals} G</div>
        </div>
      );
    }
    if (activeTab === 'young') {
      return (
        <div key={item.player.id} className="p-4 flex items-center justify-between hover:bg-slate-50 transition border-b border-slate-50 last:border-0">
          <div className="flex items-center space-x-4">
            <div className="w-6 text-center font-bold text-slate-400">{idx + 1}</div>
            <img src={item.team.crest} className="w-6 h-6 object-contain" alt="" />
            <div>
              <p className="font-semibold text-slate-800 leading-tight">{item.player.name}</p>
              <p className="text-xs text-slate-500 mt-0.5">Age: {2026 - new Date(item.player.dateOfBirth).getFullYear()} • {item.team.name}</p>
            </div>
          </div>
          <div className="font-black text-lg text-blue-500">{item.goals} G</div>
        </div>
      );
    }
    if (activeTab === 'glove') {
      return (
        <div key={item.id} className="p-4 flex items-center justify-between hover:bg-slate-50 transition border-b border-slate-50 last:border-0">
          <div className="flex items-center space-x-4">
            <div className="w-6 text-center font-bold text-slate-400">{idx + 1}</div>
            <img src={item.crest} className="w-6 h-6 object-contain" alt="" />
            <div>
              <p className="font-semibold text-slate-800 leading-tight">{item.name}</p>
              <p className="text-xs text-slate-500 mt-0.5">{item.team}</p>
            </div>
          </div>
          <div className="font-black text-lg text-emerald-500">{item.stat}</div>
        </div>
      );
    }
    return null;
  };

  const renderList = () => {
    let list: any[] = [];
    if (activeTab === 'boot' || activeTab === 'ball') {
      list = activeTab === 'boot' ? goldenBootList : goldenBallList;
    } else if (activeTab === 'young') {
      list = youngPlayerList;
    } else if (activeTab === 'glove') {
      list = goldenGloveList;
    }

    const displayList = showAll ? list : list.slice(0, 3);

    return (
      <div className={`flex flex-col relative ${showAll ? 'max-h-[365px] overflow-y-auto scrollbar-thin' : ''}`}>
        {displayList.map((item, idx) => renderItem(item, idx))}
        
        {activeTab === 'glove' && (
          <div className="p-3 text-xs text-center text-slate-400 bg-slate-50 border-t border-slate-100">
            * Goalkeeper data is simulated (not available in free API tier).
          </div>
        )}

        {!showAll && list.length > 3 && (
          <button 
            onClick={() => setShowAll(true)}
            className="w-full py-3.5 bg-slate-50/80 text-indigo-600 hover:text-indigo-700 font-bold text-sm hover:bg-indigo-50 transition-colors border-t border-slate-100 flex items-center justify-center gap-2"
          >
            Show Full List
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
          </button>
        )}
      </div>
    );
  };

  let topPlayer: any = null;
  let awardImage = '';
  let awardName = '';

  if (activeTab === 'boot') {
    topPlayer = goldenBootList[0];
    awardImage = '/golden boot.png';
    awardName = 'Golden Boot';
  } else if (activeTab === 'ball') {
    topPlayer = goldenBallList[0];
    awardImage = '/golden ball.jpg';
    awardName = 'Golden Ball';
  } else if (activeTab === 'young') {
    topPlayer = youngPlayerList[0];
    awardImage = '/youth.png';
    awardName = 'Young Player';
  } else if (activeTab === 'glove') {
    topPlayer = { player: { name: goldenGloveList[0].name }, team: { name: goldenGloveList[0].team, crest: goldenGloveList[0].crest } };
    awardImage = '/golden gloves.jpeg';
    awardName = 'Golden Glove';
  }

  return (
    <div className="bg-white rounded-xl shadow-lg border border-slate-200 overflow-hidden flex flex-col w-full">
      <div className="bg-theme-gradient p-6 text-white text-center shrink-0">
        <h3 className="text-xl font-black uppercase tracking-wider mb-5 text-accent flex items-center justify-center gap-2">
          Tournament Awards
        </h3>

        <div className="grid grid-cols-3 sm:grid-cols-3 gap-2 bg-white/10 p-1.5 rounded-lg w-full">
          <button onClick={() => setActiveTab('boot')} className={`w-full py-2 rounded text-xs font-bold transition flex items-center justify-center gap-1.5 ${activeTab === 'boot' ? 'bg-white text-indigo-900 shadow-md scale-105' : 'text-white hover:bg-white/20'}`}>
            <img src="/golden boot.png" className="w-4 h-4 object-contain" alt="Boot" /> Boot
          </button>
          <button onClick={() => setActiveTab('ball')} className={`w-full py-2 rounded text-xs font-bold transition flex items-center justify-center gap-1.5 ${activeTab === 'ball' ? 'bg-white text-indigo-900 shadow-md scale-105' : 'text-white hover:bg-white/20'}`}>
            <img src="/golden ball.jpg" className="w-4 h-4 object-contain mix-blend-multiply" alt="Ball" /> Ball
          </button>
          <button onClick={() => setActiveTab('young')} className={`w-full py-2 rounded text-xs font-bold transition flex items-center justify-center gap-1.5 ${activeTab === 'young' ? 'bg-white text-indigo-900 shadow-md scale-105' : 'text-white hover:bg-white/20'}`}>
            <img src="/youth.png" className="w-4 h-4 object-contain" alt="Young" /> Young
          </button>
          {/* <button onClick={() => setActiveTab('glove')} className={`w-full py-2 rounded text-xs font-bold transition flex items-center justify-center gap-1.5 ${activeTab === 'glove' ? 'bg-white text-indigo-900 shadow-md scale-105' : 'text-white hover:bg-white/20'}`}>
            <img src="/golden gloves.jpeg" className="w-4 h-4 object-contain mix-blend-multiply" alt="Glove" /> Glove
          </button> */}
        </div>
      </div>

      <div className="divide-y divide-slate-100 relative bg-white flex flex-col h-full justify-between">
        {topPlayer && (
          <div className="p-8 bg-slate-50 border-b border-slate-200 text-center relative overflow-hidden">
            {/* Background floating image for dynamic effect */}
            <img src={awardImage} alt="" className="absolute -top-4 -right-4 w-48 h-48 opacity-30 drop-shadow-2xl select-none pointer-events-none object-contain" />

            <div className="relative inline-block">
              {/* Player Image */}
              <div className="w-28 h-28 rounded-full border-4 border-accent overflow-hidden mx-auto bg-white shadow-2xl flex items-center justify-center relative z-10">
                {activeTab === 'glove' ? (
                  <img src={topPlayer.team.crest} alt={topPlayer.player.name} className="w-16 h-16 object-contain" />
                ) : (
                  <WikipediaImage name={topPlayer.player.name} fallbackClass="w-full h-full rounded-full object-cover" />
                )}
              </div>

              {/* Team Crest Badge */}
              {activeTab !== 'glove' && (
                <div className="absolute -bottom-2 -right-2 w-10 h-10 bg-white rounded-full p-1 shadow-lg z-20 border border-slate-100">
                  <img src={topPlayer.team.crest} alt={topPlayer.team.name} className="w-full h-full object-contain" />
                </div>
              )}

              {/* Award Image Badge */}
              <div className="absolute -top-3 -left-3 bg-white w-12 h-12 rounded-full flex items-center justify-center shadow-xl border-2 border-slate-100 z-20" title={awardName}>
                <img src={awardImage} alt={awardName} className="w-7 h-7 object-contain drop-shadow-md" />
              </div>
            </div>

            <h4 className="text-2xl font-black text-slate-800 mt-5">{topPlayer.player.name}</h4>
            <p className="text-sm font-bold text-slate-500 uppercase tracking-widest mt-1">{topPlayer.team.name}</p>
            {activeTab === 'boot' || activeTab === 'ball' || activeTab === 'young' ? (
              <p className="inline-block mt-3 bg-accent text-indigo-900 px-3 py-1 rounded-full text-sm font-black shadow-sm">{topPlayer.goals} Goals</p>
            ) : null}
          </div>
        )}

        <div className="bg-white">
          {renderList()}
        </div>
      </div>
    </div>
  );
};

export default TournamentAwards;
