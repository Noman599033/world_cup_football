import React, { useEffect } from 'react';
import Swal from 'sweetalert2';
import { useQuery } from '@tanstack/react-query';
import { fetchTournamentDetails, fetchAllMatches, fetchGroupStandings, fetchTopScorers } from '../api/football';
import Hero from '../components/Hero';
import UpcomingMatchBig from '../components/UpcomingMatchBig';
import NextUpcomingMatches from '../components/NextUpcomingMatches';
import StatsCards from '../components/StatsCards';
import TeamGoals from '../components/TeamGoals';
import TournamentAwards from '../components/TournamentAwards';
import LiveMatches from '../components/LiveMatches';
import Standings from '../components/Standings';
import Fixtures from '../components/Fixtures';
import KnockoutBracket from '../components/KnockoutBracket';
import { motion } from 'framer-motion';

const Home = () => {
  const { data: tournament, isLoading: isTournamentLoading, isFetching: isTournamentFetching, isError: isTournamentError } = useQuery({
    queryKey: ['tournament'],
    queryFn: fetchTournamentDetails,
    refetchInterval: 1 * 60 * 1000,
    retry: 3,
    retryDelay: attempt => Math.min(1000 * Math.pow(2, attempt), 30000)
  });
  const { data: matches, isLoading: isMatchesLoading, isFetching: isMatchesFetching, isError: isMatchesError } = useQuery({
    queryKey: ['matches'],
    queryFn: fetchAllMatches,
    refetchInterval: 1 * 60 * 1000,
    retry: 3,
    retryDelay: attempt => Math.min(1000 * Math.pow(2, attempt), 30000)
  });
  const { data: standings, isLoading: isStandingsLoading, isFetching: isStandingsFetching, isError: isStandingsError } = useQuery({
    queryKey: ['standings'],
    queryFn: fetchGroupStandings,
    refetchInterval: 1 * 60 * 1000,
    retry: 3,
    retryDelay: attempt => Math.min(1000 * Math.pow(2, attempt), 30000)
  });
  const { data: scorers, isLoading: isScorersLoading, isFetching: isScorersFetching, isError: isScorersError } = useQuery({
    queryKey: ['scorers'],
    queryFn: fetchTopScorers,
    refetchInterval: 1 * 60 * 1000,
    retry: 3,
    retryDelay: attempt => Math.min(1000 * Math.pow(2, attempt), 30000)
  });

  useEffect(() => {
    if (isTournamentError || isMatchesError || isStandingsError || isScorersError) {
      Swal.fire({
        title: 'Data Fetch Error',
        text: 'There was a problem loading the latest data. Please try again.',
        icon: 'error',
        confirmButtonColor: '#0057B8',
        confirmButtonText: 'Reload Page',
        allowOutsideClick: false
      }).then((result) => {
        if (result.isConfirmed) {
          window.location.reload();
        }
      });
    }
  }, [isTournamentError, isMatchesError, isStandingsError, isScorersError]);

  const isInitialLoad = isTournamentLoading || isMatchesLoading || isStandingsLoading || isScorersLoading;
  const isBackgroundRefreshing = !isInitialLoad && (isMatchesFetching || isStandingsFetching || isScorersFetching || isTournamentFetching);

  return (
    <div className="space-y-16 pb-16 overflow-x-hidden">
      <Hero tournament={tournament} matches={matches} />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <UpcomingMatchBig matches={matches?.matches} />
        <NextUpcomingMatches matches={matches?.matches} />
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 my-12 items-stretch">
          <TournamentAwards scorersData={scorers} />
          <TeamGoals standings={standings?.standings} />
        </div>

        <section id="live" className="scroll-mt-24">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 flex items-center">
            <span className="w-3 h-3 bg-red-500 rounded-full mr-3 animate-pulse"></span>
            Live Matches
          </h2>
          <LiveMatches matches={matches?.matches} />
        </section>

        <section id="matches" className="scroll-mt-24">
          <h2 className="text-3xl font-bold text-slate-800 mb-6">Fixtures & Results</h2>
          <Fixtures matches={matches?.matches} />
        </section>

        <section id="standings" className="scroll-mt-24">
          <h2 className="text-3xl font-bold text-slate-800 mb-6">Group Standings</h2>
          <Standings standings={standings?.standings} />
        </section>

        <section id="bracket" className="scroll-mt-24">
          <h2 className="text-3xl font-bold text-slate-800 mb-6">Knockout Stage</h2>
          <KnockoutBracket matches={matches?.matches} standings={standings?.standings} />
        </section>
      </div>

      {/* Floating Auto-Refresh Indicator */}
      {isBackgroundRefreshing && (
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 50 }}
          className="fixed bottom-6 right-6 bg-slate-900 text-white px-4 py-3 rounded-full shadow-2xl flex items-center space-x-3 z-50 border border-slate-700"
        >
          <div className="w-4 h-4 border-2 border-white/20 border-t-accent rounded-full animate-spin"></div>
          <span className="text-sm font-bold tracking-wider">LIVE SYNCING...</span>
        </motion.div>
      )}
    </div>
  );
};

export default Home;
