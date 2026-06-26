import React from 'react';
import { formatToBDTime } from '../utils/timeFormat';
import { motion } from 'framer-motion';
import { useQuery } from '@tanstack/react-query';
import { footballApi } from '../api/football';

const UpcomingMatchBig = ({ matches }: any) => {
  if (!matches || !Array.isArray(matches) || matches.length === 0) return null;
  // Filter matches intelligently: Group Stage matches cannot physically exceed ~120 minutes. 
  // If API gets stuck on IN_PLAY, discard it if older than 120 mins.
  const activeMatches = matches.filter((m: any) => {
    if (!['IN_PLAY', 'PAUSED'].includes(m.status)) return false;
    const delta = Math.floor((new Date().getTime() - new Date(m.utcDate).getTime()) / 60000);
    // Group stage timeout 120 mins. Knockout stages 160 mins.
    const maxDuration = m.stage === 'GROUP_STAGE' ? 120 : 160;
    return delta < maxDuration;
  });

  const scheduledMatches = matches.filter((m: any) => (m.status === 'TIMED' || m.status === 'SCHEDULED') && new Date(m.utcDate) > new Date(Date.now() - 1000 * 60 * 60 * 4)).sort((a: any, b: any) => new Date(a.utcDate).getTime() - new Date(b.utcDate).getTime());

  const upcoming = activeMatches.length > 0 ? activeMatches[0] : scheduledMatches[0];
  if (!upcoming) return null;

  const isLive = ['IN_PLAY', 'PAUSED'].includes(upcoming.status);

  const { data: liveDetails } = useQuery({
    queryKey: ['matchDetails', upcoming.id],
    queryFn: async () => {
      const res = await footballApi.get(`/matches/${upcoming.id}`);
      return res.data;
    },
    enabled: isLive,
    staleTime: 2 * 60 * 1000,
    refetchInterval: 2 * 60 * 1000
  });

  const detailedMatch = isLive && liveDetails ? liveDetails : upcoming;

  const groupGoals = (goalsArr: any[]) => {
    const grouped: any = {};
    goalsArr.forEach((g: any) => {
      const name = g.scorer?.name || 'Unknown Player';
      if (!grouped[name]) grouped[name] = [];
      grouped[name].push(g.minute);
    });
    return Object.keys(grouped).map(name => ({
      name,
      minutes: grouped[name].sort((a: number, b: number) => a - b).join("', ") + "'"
    }));
  };

  const homeGoalsRaw = detailedMatch?.goals?.filter((g: any) => g.team?.id === upcoming.homeTeam?.id) || [];
  const awayGoalsRaw = detailedMatch?.goals?.filter((g: any) => g.team?.id === upcoming.awayTeam?.id) || [];

  const homeScorers = groupGoals(homeGoalsRaw);
  const awayScorers = groupGoals(awayGoalsRaw);

  const isSameDay = (d1: Date, d2: Date) => d1.getDate() === d2.getDate() && d1.getMonth() === d2.getMonth() && d1.getFullYear() === d2.getFullYear();
  const todayMatches = matches.filter((m: any) =>
    m.id !== upcoming.id &&
    ['TIMED', 'SCHEDULED', 'IN_PLAY', 'PAUSED'].includes(m.status) &&
    isSameDay(new Date(m.utcDate), new Date(upcoming.utcDate))
  ).sort((a: any, b: any) => new Date(a.utcDate).getTime() - new Date(b.utcDate).getTime());

  return (
    <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="my-12 relative overflow-hidden rounded-3xl bg-theme-gradient shadow-2xl border border-indigo-500/30 flex flex-col">
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1518605368461-1e1e1fd1d1f0?q=80&w=2000&auto=format&fit=crop')] opacity-10 bg-cover bg-center mix-blend-overlay"></div>

      <div className="relative z-10 px-4 py-8 sm:px-6 sm:py-12 md:p-16 flex flex-col items-center">
        <span className={`text-white text-xs font-black px-4 py-1.5 rounded-full tracking-widest uppercase mb-6 sm:mb-10 shadow-lg ${isLive ? 'bg-red-600 shadow-red-600/30 animate-pulse' : 'bg-white/20 backdrop-blur-md border border-white/30 shadow-indigo-500/30'}`}>
          {isLive ? 'Live Match' : 'Next Big Match'}
        </span>

        <div className="flex w-full max-w-4xl justify-between items-start space-x-2 sm:space-x-6 md:space-x-12">

          {/* Team 1 */}
          <div className="flex flex-col items-center flex-1">
            <span className="text-4xl sm:text-6xl md:text-[7rem] font-bold text-white mb-2 sm:mb-4 leading-none drop-shadow-xl h-14 sm:h-20 md:h-24 flex items-center justify-center">
              {isLive || upcoming.status === 'FINISHED' ? upcoming.score?.fullTime?.home ?? 0 : '-'}
            </span>
            <div className="w-16 h-16 sm:w-24 sm:h-24 md:w-32 md:h-32 bg-white/10 backdrop-blur-md rounded-full shadow-2xl flex items-center justify-center p-3 sm:p-4 border border-white/20 mb-2 sm:mb-4 z-10 relative">
              <img src={upcoming.homeTeam.crest} className="w-10 h-10 sm:w-16 sm:h-16 md:w-24 md:h-24 object-contain drop-shadow-xl" alt={upcoming.homeTeam.name} />
            </div>
            <h3 className="text-sm sm:text-xl md:text-3xl text-white font-black text-center break-words leading-tight">{upcoming.homeTeam.tla || upcoming.homeTeam.name}</h3>

            {homeScorers.length > 0 && (
              <div className="mt-4 flex flex-col items-center space-y-1.5 w-full">
                {homeScorers.map((s: any, i: number) => (
                  <div key={i} className="text-center w-full">
                    <span className="text-[10px] sm:text-xs md:text-[13px] text-white font-bold bg-slate-900/50 px-2 py-0.5 sm:px-3 sm:py-1 rounded shadow block sm:inline-block w-full sm:w-auto break-words z-20 relative">⚽ {s.name} <span className="text-accent ml-1">{s.minutes}</span></span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* VS & Live State Center */}
          <div className="flex flex-col items-center justify-center z-20 mt-4 sm:mt-8 md:mt-[4.5rem]">
            <span className="text-xl sm:text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-b from-accent to-yellow-600 italic">VS</span>
            <div className="mt-4 sm:mt-6 text-center bg-slate-900/50 backdrop-blur-sm rounded-xl px-2 py-1.5 sm:px-4 sm:py-3 border border-slate-700 flex flex-col items-center min-w-[90px] sm:min-w-[140px]">
              {isLive ? (
                <>
                  <p className="text-red-400 font-black text-xs sm:text-sm md:text-lg animate-pulse whitespace-nowrap">MATCH {upcoming.status === 'PAUSED' ? 'HALFTIME' : 'RUNNING'}</p>
                  <a
                    href="https://tv.blogma.sbs/2026/01/hd1.html?live=7"
                    target="_blank"
                    rel="noreferrer"
                    className="mt-2 sm:mt-4 flex items-center justify-center space-x-1 sm:space-x-2 bg-gradient-to-r from-red-600 to-red-500 hover:from-red-500 hover:to-red-400 text-white px-2 py-1 sm:px-4 sm:py-2 rounded-lg font-bold shadow-lg shadow-red-500/40 transition hover:scale-105 whitespace-nowrap"
                  >
                    <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-white rounded-full animate-ping"></div>
                    <span className="text-[10px] sm:text-sm">WATCH LIVE TV</span>
                  </a>
                </>
              ) : (
                <>
                  <p className="text-accent font-bold text-xs sm:text-sm md:text-lg whitespace-nowrap">{formatToBDTime(upcoming.utcDate)}</p>
                  <p className="text-slate-300 text-[10px] sm:text-xs md:text-sm whitespace-nowrap">BD Time</p>
                </>
              )}
            </div>
          </div>

          {/* Team 2 */}
          <div className="flex flex-col items-center flex-1">
            <span className="text-4xl sm:text-6xl md:text-[7rem] font-bold text-white mb-2 sm:mb-4 leading-none drop-shadow-xl h-14 sm:h-20 md:h-24 flex items-center justify-center">
              {isLive || upcoming.status === 'FINISHED' ? upcoming.score?.fullTime?.away ?? 0 : '-'}
            </span>
            <div className="w-16 h-16 sm:w-24 sm:h-24 md:w-32 md:h-32 bg-white/10 backdrop-blur-md rounded-full shadow-2xl flex items-center justify-center p-3 sm:p-4 border border-white/20 mb-2 sm:mb-4 z-10 relative">
              <img src={upcoming.awayTeam.crest} className="w-10 h-10 sm:w-16 sm:h-16 md:w-24 md:h-24 object-contain drop-shadow-xl" alt={upcoming.awayTeam.name} />
            </div>
            <h3 className="text-sm sm:text-xl md:text-3xl text-white font-black text-center break-words leading-tight">{upcoming.awayTeam.tla || upcoming.awayTeam.name}</h3>

            {awayScorers.length > 0 && (
              <div className="mt-4 flex flex-col items-center space-y-1.5 w-full">
                {awayScorers.map((s: any, i: number) => (
                  <div key={i} className="text-center w-full">
                    <span className="text-[10px] sm:text-xs md:text-[13px] text-white font-bold bg-slate-900/50 px-2 py-0.5 sm:px-3 sm:py-1 rounded shadow block sm:inline-block w-full sm:w-auto break-words z-20 relative">⚽ {s.name} <span className="text-accent ml-1">{s.minutes}</span></span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

    </motion.div>
  );
};
export default UpcomingMatchBig;
