import React, { useState, useEffect, useRef } from 'react';
import Select from 'react-select';
import { formatToBDTime } from '../utils/timeFormat';

const Fixtures = ({ matches }: any) => {
  const [filter, setFilter] = useState('ALL');
  const [groupBy, setGroupBy] = useState('DATE'); // 'DATE' or 'TEAM'
  
  // State for optional single selection (empty string = "All")
  const [selectedDate, setSelectedDate] = useState<string>('');
  const [selectedTeam, setSelectedTeam] = useState<string>('');
  
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  
  const safeMatches = Array.isArray(matches) ? matches : [];
  
  const filteredMatches = safeMatches.filter((m: any) => {
    if (filter === 'FINISHED') return m.status === 'FINISHED';
    if (filter === 'SCHEDULED') return m.status === 'TIMED' || m.status === 'SCHEDULED';
    return true;
  });

  // Extract unique dates and teams for dropdowns
  const uniqueDates = Array.from(new Set(filteredMatches.map((m: any) => formatToBDTime(m.utcDate).split(', ')[0]))).sort();
  const uniqueTeams = Array.from(new Set(filteredMatches.flatMap((m: any) => [m.homeTeam?.name, m.awayTeam?.name]).filter(Boolean))).sort();

  // Reset optional selection when changing Group By
  useEffect(() => {
    if (groupBy === 'DATE') {
       setSelectedTeam('');
    } else {
       setSelectedDate('');
    }
  }, [groupBy]);

  // Grouping Logic
  let groupedMatches: { [key: string]: any[] } = {};
  
  if (groupBy === 'DATE') {
    filteredMatches.forEach((m: any) => {
      const day = formatToBDTime(m.utcDate).split(', ')[0];
      if (!groupedMatches[day]) groupedMatches[day] = [];
      groupedMatches[day].push(m);
    });
  } else {
    // Group by Team Name (Alphabetically)
    filteredMatches.forEach((m: any) => {
      const hTeam = m.homeTeam?.name || 'Unknown';
      const aTeam = m.awayTeam?.name || 'Unknown';
      
      if (!groupedMatches[hTeam]) groupedMatches[hTeam] = [];
      groupedMatches[hTeam].push(m);
      
      if (!groupedMatches[aTeam]) groupedMatches[aTeam] = [];
      groupedMatches[aTeam].push(m);
    });
    
    // Sort keys alphabetically
    const sortedGrouped: { [key: string]: any[] } = {};
    Object.keys(groupedMatches).sort().forEach(key => {
      // Deduplicate within team (since a team plays itself once, just sort by date)
      const uniqueMatches = Array.from(new Set(groupedMatches[key].map(a => a.id)))
        .map(id => groupedMatches[key].find(a => a.id === id))
        .sort((a, b) => new Date(a.utcDate).getTime() - new Date(b.utcDate).getTime());
        
      sortedGrouped[key] = uniqueMatches;
    });
    groupedMatches = sortedGrouped;
  }

  // Filter groupedMatches based on optional selection
  let displayGroupedMatches = { ...groupedMatches };
  if (groupBy === 'DATE' && selectedDate !== '') {
    displayGroupedMatches = { [selectedDate]: groupedMatches[selectedDate] || [] };
  } else if (groupBy === 'TEAM' && selectedTeam !== '') {
    displayGroupedMatches = { [selectedTeam]: groupedMatches[selectedTeam] || [] };
  }

  // Scroll to today if wide open DATE view
  useEffect(() => {
    if (groupBy !== 'DATE' || selectedDate !== '') return;
    if (scrollContainerRef.current) {
      const todayStr = formatToBDTime(new Date().toISOString()).split(', ')[0];
      const todayElement = document.getElementById(`day-${todayStr}`);
      if (todayElement) {
        scrollContainerRef.current.scrollTo({ top: todayElement.offsetTop, behavior: 'smooth' });
      } else {
        const firstScheduled = filteredMatches.find((m: any) => m.status === 'TIMED' || m.status === 'SCHEDULED' || ['IN_PLAY', 'PAUSED'].includes(m.status));
        if (firstScheduled) {
           const schedDay = formatToBDTime(firstScheduled.utcDate).split(', ')[0];
           const schedElement = document.getElementById(`day-${schedDay}`);
           if (schedElement) {
             scrollContainerRef.current.scrollTo({ top: schedElement.offsetTop - 50, behavior: 'smooth' });
           }
        }
      }
    }
  }, [filter, groupBy, filteredMatches, selectedDate]);

  const dateOptions = [
    { value: '', label: 'All Dates' },
    ...uniqueDates.map(date => {
      const isToday = date === formatToBDTime(new Date().toISOString()).split(', ')[0];
      return { value: date, label: `${date} ${isToday ? '(Today)' : ''}` };
    })
  ];

  const teamOptions = [
    { value: '', label: 'All Teams' },
    ...uniqueTeams.map(team => {
       const sampleMatch = filteredMatches.find((m: any) => m.homeTeam?.name === team || m.awayTeam?.name === team);
       const crest = sampleMatch?.homeTeam?.name === team ? sampleMatch.homeTeam.crest : sampleMatch?.awayTeam?.crest;
       return { value: team, label: team, crest };
    })
  ];

  const formatOptionLabel = ({ value, label, crest }: any) => (
    <div className="flex items-center justify-between">
      <span>{label}</span>
      {crest && <img src={crest} alt="crest" className="w-5 h-5 object-contain ml-2 inline-block drop-shadow-sm" />}
    </div>
  );

  const customStyles = {
    control: (base: any) => ({
      ...base,
      backgroundColor: '#f8fafc',
      borderColor: '#e2e8f0',
      borderRadius: '0.5rem',
      padding: '2px',
      boxShadow: 'none',
      fontWeight: 'bold',
      minWidth: '220px',
      '&:hover': {
        borderColor: '#cbd5e1'
      }
    }),
    option: (base: any, state: any) => ({
      ...base,
      backgroundColor: state.isSelected ? '#4f46e5' : state.isFocused ? '#e0e7ff' : 'white',
      color: state.isSelected ? 'white' : '#1e1b4b',
      fontWeight: 'bold',
      cursor: 'pointer'
    }),
    singleValue: (base: any) => ({
      ...base,
      color: '#312e81'
    })
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden flex flex-col h-[600px]">
      {/* Header Tabs */}
      <div className="bg-slate-50 px-4 py-4 sm:px-6 border-b border-slate-200 flex flex-col sm:flex-row justify-between items-center gap-4 shrink-0">
        <div className="flex space-x-2">
          {['ALL', 'FINISHED', 'SCHEDULED'].map(f => (
            <button 
              key={f}
              onClick={() => { setFilter(f); setSelectedDate(''); setSelectedTeam(''); }}
              className={`px-3 py-2 sm:px-5 sm:py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all ${filter === f ? 'bg-theme-gradient text-white shadow-lg' : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'}`}
            >
              {f}
            </button>
          ))}
        </div>
        
        <div className="flex bg-slate-200 p-1 rounded-xl">
           <button 
             onClick={() => setGroupBy('DATE')}
             className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${groupBy === 'DATE' ? 'bg-white text-indigo-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
           >
             By Date
           </button>
           <button 
             onClick={() => setGroupBy('TEAM')}
             className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${groupBy === 'TEAM' ? 'bg-white text-indigo-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
           >
             By Team
           </button>
        </div>
      </div>
      
      {/* Optional Filter Dropdown */}
      <div className="bg-white border-b border-slate-100 p-4 shrink-0 flex items-center justify-center sm:justify-start space-x-3 z-20">
        <span className="text-sm font-black text-slate-400 uppercase tracking-widest">{groupBy === 'DATE' ? 'Filter Date:' : 'Filter Team:'}</span>
        
        {groupBy === 'DATE' ? (
          <Select 
            value={dateOptions.find(o => o.value === selectedDate) || dateOptions[0]}
            onChange={(option: any) => setSelectedDate(option ? option.value : '')}
            options={dateOptions}
            styles={customStyles}
            isSearchable={true}
          />
        ) : (
          <Select 
            value={teamOptions.find(o => o.value === selectedTeam) || teamOptions[0]}
            onChange={(option: any) => setSelectedTeam(option ? option.value : '')}
            options={teamOptions}
            styles={customStyles}
            formatOptionLabel={formatOptionLabel}
            isSearchable={true}
          />
        )}
      </div>

      {/* Scrollable Container */}
      <div ref={scrollContainerRef} className="flex-1 overflow-y-auto scrollbar-thin scrollbar-thumb-slate-300 relative bg-white">
        <div className="divide-y divide-slate-100">
          {Object.entries(displayGroupedMatches).length > 0 ? (
            Object.entries(displayGroupedMatches).map(([groupName, groupItems]) => {
              if (!groupItems || groupItems.length === 0) return null;
              
              const isToday = groupBy === 'DATE' && groupName === formatToBDTime(new Date().toISOString()).split(', ')[0];
              const groupCrest = groupBy === 'TEAM' ? (groupItems[0].homeTeam.name === groupName ? groupItems[0].homeTeam.crest : groupItems[0].awayTeam.crest) : null;

              return (
                <div key={groupName} id={`day-${groupName}`} className="flex flex-col">
                  <div className={`py-2 px-6 shadow-sm border-y border-slate-200 sticky top-0 z-10 flex items-center justify-between ${isToday ? 'bg-purple-100/50 border-purple-200' : 'bg-slate-100'}`}>
                    <div className="flex items-center gap-3">
                      <span className={`font-black tracking-wider uppercase text-sm ${isToday ? 'text-purple-900' : 'text-slate-700'}`}>{groupName}</span>
                      {groupCrest && <img src={groupCrest} alt="" className="w-6 h-6 object-contain drop-shadow-sm" />}
                    </div>
                    {isToday && <span className="bg-theme-gradient text-white text-xs px-2 py-0.5 rounded-full font-bold">TODAY</span>}
                    {groupBy === 'TEAM' && <span className="text-xs font-bold text-slate-400 bg-white px-2 py-0.5 rounded border border-slate-200">{groupItems.length} Matches</span>}
                  </div>
                  
                  {groupItems.map((match: any) => {
                    const bdtString = formatToBDTime(match.utcDate);
                    const timeOnly = bdtString.includes(', ') ? bdtString.split(', ')[1].replace(' (BD Time)', '') : bdtString;
                    const stageName = (match.group || match.stage || '').replace(/_/g, ' ');
                    
                    return (
                      <div key={match.id} className="p-4 sm:p-6 hover:bg-indigo-50/30 transition-all duration-300 flex flex-col sm:flex-row sm:items-center justify-between group border-b border-slate-100 last:border-0 hover:shadow-inner relative overflow-hidden">
                        <div className="absolute left-0 top-0 bottom-0 w-1 bg-theme-gradient opacity-0 group-hover:opacity-100 transition-opacity"></div>
                        
                        <div className="mb-4 sm:mb-0 w-full sm:w-1/4 pl-2">
                          {groupBy === 'TEAM' ? (
                             <p className="text-[13px] font-black text-slate-600 group-hover:text-indigo-900 transition-colors">{bdtString.replace(' (BD Time)', '')}</p>
                          ) : (
                             <p className="text-[15px] font-black text-indigo-900">{timeOnly} <span className="text-[10px] text-slate-400 uppercase tracking-widest ml-1 font-bold">BST</span></p>
                          )}
                          <p className="text-[11px] text-slate-500 font-bold mt-1 uppercase tracking-wider">{stageName}</p>
                        </div>
                        
                        <div className="flex items-center justify-center flex-1 bg-white/50 group-hover:bg-white rounded-2xl py-2 px-2 transition-colors">
                          <div className="flex items-center w-full justify-end pr-4 sm:pr-8">
                            <span className={`font-bold text-sm md:text-base transition-colors ${groupBy === 'TEAM' && match.homeTeam.name === groupName ? 'text-transparent bg-clip-text bg-theme-gradient' : 'text-slate-800'}`}>{match.homeTeam.name}</span>
                            <img src={match.homeTeam.crest} alt="" className="w-8 h-8 md:w-10 md:h-10 ml-3 md:ml-4 object-contain drop-shadow-sm group-hover:scale-110 transition-transform" />
                          </div>
                          
                          <div className="px-2 text-center shrink-0 w-24">
                            {match.status === 'FINISHED' ? (
                              <span className="px-4 py-2 bg-slate-800 text-white font-black rounded-xl text-lg shadow-inner border border-slate-900 block group-hover:bg-theme-gradient group-hover:border-transparent transition-all">
                                {match.score?.fullTime?.home ?? 0} - {match.score?.fullTime?.away ?? 0}
                              </span>
                            ) : ['IN_PLAY', 'PAUSED'].includes(match.status) ? (
                              <span className="px-4 py-2 bg-red-600 shadow-lg shadow-red-500/40 text-white font-black rounded-xl text-lg animate-pulse border border-red-700 block">
                                {match.score?.fullTime?.home ?? 0} - {match.score?.fullTime?.away ?? 0}
                              </span>
                            ) : (
                              <span className="px-4 py-1.5 bg-slate-100 text-slate-400 font-black rounded-xl text-sm border border-slate-200 shadow-sm block group-hover:text-indigo-500 group-hover:bg-indigo-50 transition-colors">
                                VS
                              </span>
                            )}
                          </div>
                          
                          <div className="flex items-center w-full justify-start pl-4 sm:pl-8">
                            <img src={match.awayTeam.crest} alt="" className="w-8 h-8 md:w-10 md:h-10 mr-3 md:mr-4 object-contain drop-shadow-sm group-hover:scale-110 transition-transform" />
                            <span className={`font-bold text-sm md:text-base transition-colors ${groupBy === 'TEAM' && match.awayTeam.name === groupName ? 'text-transparent bg-clip-text bg-theme-gradient' : 'text-slate-800'}`}>{match.awayTeam.name}</span>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              );
            })
          ) : (
            <div className="p-12 text-center text-slate-400 font-medium">No matches found for the selected option.</div>
          )}
        </div>
      </div>
    </div>
  );
};
export default Fixtures;
