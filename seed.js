import fs from 'fs';
import path from 'path';

const basePath = 'c:\\xampp\\htdocs\\football\\src';

const files = {
  'main.tsx': `import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
`,
  'App.tsx': `import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000,
      refetchInterval: 60 * 1000,
    },
  },
});

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Router>
        <div className="flex flex-col min-h-screen bg-slate-50 text-slate-900 transition-colors duration-300">
          <Navbar />
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<Home />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </QueryClientProvider>
  );
}

export default App;
`,
  'components/Navbar.tsx': `import React from 'react';
import { Link } from 'react-router-dom';
import { GlobeAltIcon } from '@heroicons/react/24/solid';

const Navbar = () => {
  return (
    <header className="sticky top-0 z-50 glass backdrop-blur-md bg-primary text-white shadow-soft">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 justify-between items-center">
          <div className="flex items-center space-x-3">
            <GlobeAltIcon className="h-8 w-8 text-white" />
            <span className="font-bold text-xl tracking-tight">World Cup 2026 Live Center</span>
          </div>
          <nav className="flex space-x-6 text-sm font-medium">
            <Link to="/" className="hover:text-accent transition">Dashboard</Link>
            <a href="#matches" className="hover:text-accent transition">Matches</a>
            <a href="#standings" className="hover:text-accent transition">Standings</a>
            <a href="#bracket" className="hover:text-accent transition">Knockout</a>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
`,
  'components/Footer.tsx': `import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-slate-900 text-white py-8 mt-12">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <p className="text-slate-400">&copy; 2026 World Cup Live Center. Not affiliated with FIFA.</p>
      </div>
    </footer>
  );
};

export default Footer;
`,
  'pages/Home.tsx': `import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { fetchTournamentDetails, fetchAllMatches, fetchGroupStandings } from '../api/football';
import Hero from '../components/Hero';
import StatsCards from '../components/StatsCards';
import LiveMatches from '../components/LiveMatches';
import Standings from '../components/Standings';
import Fixtures from '../components/Fixtures';
import KnockoutBracket from '../components/KnockoutBracket';
import { motion } from 'framer-motion';

const Home = () => {
  const { data: tournament, isLoading: isTournamentLoading } = useQuery({ queryKey: ['tournament'], queryFn: fetchTournamentDetails });
  const { data: matches, isLoading: isMatchesLoading } = useQuery({ queryKey: ['matches'], queryFn: fetchAllMatches });
  const { data: standings, isLoading: isStandingsLoading } = useQuery({ queryKey: ['standings'], queryFn: fetchGroupStandings });

  if (isTournamentLoading || isMatchesLoading || isStandingsLoading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="space-y-16 pb-16">
      <Hero tournament={tournament} />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        <StatsCards tournament={tournament} matches={matches} standings={standings} />
        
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
          <KnockoutBracket matches={matches?.matches} />
        </section>
      </div>
    </div>
  );
};

export default Home;
`,
  'components/Hero.tsx': `import React from 'react';
import { motion } from 'framer-motion';

const Hero = ({ tournament }: any) => {
  return (
    <div className="relative bg-gradient-to-r from-blue-900 to-blue-700 text-white overflow-hidden shadow-2xl">
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1518605368461-1e1e1fd1d1f0?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center opacity-20 mix-blend-overlay"></div>
      <div className="absolute inset-0 bg-blue-900/60 mix-blend-multiply"></div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 flex flex-col items-center justify-center text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
          <h1 className="text-5xl md:text-7xl font-black mb-4 tracking-tighter drop-shadow-lg text-transparent bg-clip-text bg-gradient-to-r from-accent to-white">
            FIFA WORLD CUP 2026
          </h1>
          <p className="text-xl md:text-2xl font-light mb-8 max-w-2xl mx-auto text-blue-100">
            Canada • Mexico • United States
          </p>
          
          <div className="flex flex-wrap justify-center gap-6 mt-8">
            <div className="glass px-6 py-4 rounded-2xl flex flex-col items-center">
              <span className="text-3xl font-bold">{tournament?.area?.name || 'North America'}</span>
              <span className="text-xs uppercase tracking-wider text-blue-200">Host Region</span>
            </div>
            <div className="glass px-6 py-4 rounded-2xl flex flex-col items-center">
              <span className="text-3xl font-bold">48</span>
              <span className="text-xs uppercase tracking-wider text-blue-200">Total Teams</span>
            </div>
            <div className="glass px-6 py-4 rounded-2xl flex flex-col items-center">
              <span className="text-3xl font-bold">104</span>
              <span className="text-xs uppercase tracking-wider text-blue-200">Matches</span>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};
export default Hero;
`,
  'components/StatsCards.tsx': `import React from 'react';
import { motion } from 'framer-motion';

const StatsCards = ({ tournament, matches, standings }: any) => {
  const matchesList = matches?.matches || [];
  const totalMatches = matchesList.length || 104;
  const playedMatches = matchesList.filter((m: any) => m.status === 'FINISHED').length;
  
  const goalsScored = matchesList.reduce((acc: number, m: any) => {
    if (m.status === 'FINISHED') {
      return acc + (m.score?.fullTime?.home || 0) + (m.score?.fullTime?.away || 0);
    }
    return acc;
  }, 0);

  const stats = [
    { label: 'Total Matches', value: totalMatches, color: 'border-l-blue-500' },
    { label: 'Matches Played', value: playedMatches, color: 'border-l-green-500' },
    { label: 'Goals Scored', value: goalsScored, color: 'border-l-yellow-500' },
    { label: 'Avg Goals/Match', value: playedMatches ? (goalsScored / playedMatches).toFixed(2) : 0, color: 'border-l-purple-500' }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 -mt-8 relative z-10">
      {stats.map((stat, i) => (
        <motion.div 
          key={stat.label}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.1 }}
          className={\`bg-white rounded-xl shadow-lg p-6 border-l-4 \${stat.color}\`}
        >
          <dt className="text-sm font-medium text-slate-500 truncate">{stat.label}</dt>
          <dd className="mt-1 text-3xl font-bold text-slate-900">{stat.value}</dd>
        </motion.div>
      ))}
    </div>
  );
};
export default StatsCards;
`,
  'components/LiveMatches.tsx': `import React from 'react';
import { motion } from 'framer-motion';

const LiveMatches = ({ matches }: any) => {
  const liveMatches = matches?.filter((m: any) => ['IN_PLAY', 'PAUSED'].includes(m.status)) || [];

  if (liveMatches.length === 0) {
    return (
      <div className="bg-white rounded-xl shadow-soft p-12 text-center border border-slate-100">
        <svg className="mx-auto h-12 w-12 text-slate-300 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        <p className="text-lg text-slate-500 font-medium">No live matches at the moment</p>
        <p className="text-sm text-slate-400 mt-2">Check the fixtures section for upcoming games</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {liveMatches.map((match: any) => (
        <motion.div key={match.id} className="bg-white rounded-xl border border-red-100 shadow-lg overflow-hidden" whileHover={{ y: -4 }}>
          <div className="bg-red-50 px-4 py-2 flex justify-between items-center border-b border-red-100">
            <span className="text-xs font-bold text-red-600 flex items-center">
              <span className="w-2 h-2 bg-red-600 rounded-full mr-2 animate-ping"></span>
              {match.status === 'PAUSED' ? 'HT' : match.minute ? \`\${match.minute}'\` : 'LIVE'}
            </span>
            <span className="text-xs text-slate-500 font-medium">{match.stage.replace(/_/g, ' ')}</span>
          </div>
          <div className="p-6">
            <div className="flex justify-between items-center space-x-4">
              <div className="flex flex-col items-center flex-1">
                <img src={match.homeTeam.crest} alt={match.homeTeam.name} className="w-12 h-12 object-contain mb-2" />
                <span className="text-sm font-bold text-center">{match.homeTeam.tla || match.homeTeam.name}</span>
              </div>
              <div className="flex flex-col items-center justify-center px-4">
                <div className="text-3xl font-black mb-1 bg-slate-900 text-white px-4 py-2 rounded-lg tracking-widest">
                  {match.score.fullTime.home ?? 0} - {match.score.fullTime.away ?? 0}
                </div>
              </div>
              <div className="flex flex-col items-center flex-1">
                <img src={match.awayTeam.crest} alt={match.awayTeam.name} className="w-12 h-12 object-contain mb-2" />
                <span className="text-sm font-bold text-center">{match.awayTeam.tla || match.awayTeam.name}</span>
              </div>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
};
export default LiveMatches;
`,
  'components/Fixtures.tsx': `import React, { useState } from 'react';
import { format } from 'date-fns';

const Fixtures = ({ matches }: any) => {
  const [filter, setFilter] = useState('ALL');
  
  if (!matches) return null;
  
  const filteredMatches = matches.filter((m: any) => {
    if (filter === 'FINISHED') return m.status === 'FINISHED';
    if (filter === 'SCHEDULED') return m.status === 'TIMED' || m.status === 'SCHEDULED';
    return true;
  }).slice(0, 20); // Just showing first 20 for simplicity

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
      <div className="bg-slate-50 px-6 py-4 border-b border-slate-200 flex space-x-4">
        {['ALL', 'FINISHED', 'SCHEDULED'].map(f => (
          <button 
            key={f}
            onClick={() => setFilter(f)}
            className={\`px-4 py-2 rounded-lg text-sm font-medium transition \${filter === f ? 'bg-primary text-white shadow' : 'bg-white text-slate-600 hover:bg-slate-100'}\`}
          >
            {f}
          </button>
        ))}
      </div>
      <div className="divide-y divide-slate-100">
        {filteredMatches.map((match: any) => (
          <div key={match.id} className="p-4 sm:px-6 hover:bg-slate-50 transition flex flex-col sm:flex-row sm:items-center justify-between group">
            <div className="mb-4 sm:mb-0 w-full sm:w-1/4">
              <p className="text-sm font-medium text-slate-900">{format(new Date(match.utcDate), 'MMM dd, yyyy')}</p>
              <p className="text-xs text-slate-500">{format(new Date(match.utcDate), 'HH:mm')} Local Time</p>
              <p className="text-xs text-slate-400 mt-1">{match.group || match.stage.replace(/_/g, ' ')}</p>
            </div>
            
            <div className="flex items-center justify-center flex-1">
              <div className="flex items-center w-full justify-end pr-4 sm:pr-8">
                <span className="font-semibold text-slate-800 text-sm md:text-base">{match.homeTeam.name}</span>
                <img src={match.homeTeam.crest} alt="" className="w-8 h-8 ml-3 object-contain" />
              </div>
              
              <div className="px-4 text-center shrink-0">
                {match.status === 'FINISHED' ? (
                  <span className="px-3 py-1 bg-slate-900 text-white font-bold rounded text-lg">
                    {match.score.fullTime.home} - {match.score.fullTime.away}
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
        ))}
      </div>
    </div>
  );
};
export default Fixtures;
`,
  'components/Standings.tsx': `import React from 'react';

const Standings = ({ standings }: any) => {
  if (!standings) return null;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {standings.map((group: any) => (
        <div key={group.group} className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="bg-primary text-white py-3 px-4 font-bold text-lg">
            {group.group.replace('_', ' ')}
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="text-xs text-slate-500 bg-slate-50 uppercase border-b border-slate-200">
                <tr>
                  <th className="px-4 py-3">#</th>
                  <th className="px-4 py-3">Team</th>
                  <th className="px-2 py-3 text-center" title="Played">P</th>
                  <th className="px-2 py-3 text-center" title="Goal Difference">GD</th>
                  <th className="px-3 py-3 text-center font-bold">Pts</th>
                </tr>
              </thead>
              <tbody>
                {group.table.map((row: any, index: number) => (
                  <tr key={row.team.id} className={\`border-b last:border-0 hover:bg-slate-50 \${index < 2 ? 'border-l-4 border-l-green-500' : ''}\`}>
                    <td className="px-4 py-3 font-medium text-slate-600">{row.position}</td>
                    <td className="px-4 py-3 flex items-center mb-0">
                      <img src={row.team.crest} alt="" className="w-6 h-6 mr-2 object-contain" />
                      <span className="font-semibold truncate max-w-[100px]" title={row.team.name}>{row.team.tla || row.team.name}</span>
                    </td>
                    <td className="px-2 py-3 text-center">{row.playedGames}</td>
                    <td className="px-2 py-3 text-center">{row.goalDifference > 0 ? '+' : ''}{row.goalDifference}</td>
                    <td className="px-3 py-3 text-center font-bold text-slate-900">{row.points}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ))}
    </div>
  );
};
export default Standings;
`,
  'components/KnockoutBracket.tsx': `import React from 'react';

const KnockoutBracket = ({ matches }: any) => {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-8 text-center text-slate-500">
      <div className="max-w-2xl mx-auto">
        <svg className="mx-auto h-16 w-16 text-slate-300 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 002-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
        </svg>
        <h3 className="text-xl font-bold text-slate-700 mb-2">Bracket Generation</h3>
        <p>The knockout stage bracket will be automatically populated once the group stage concludes and participants are finalized.</p>
      </div>
    </div>
  );
};
export default KnockoutBracket;
`
};

Object.entries(files).forEach(([filePath, content]) => {
  const fullPath = path.join(basePath, filePath);
  const dir = path.dirname(fullPath);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  fs.writeFileSync(fullPath, content);
});
console.log('Seed successful');
