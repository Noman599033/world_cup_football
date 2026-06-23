import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { GlobeAltIcon, EllipsisVerticalIcon, XMarkIcon, ChevronDownIcon } from '@heroicons/react/24/solid';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isMobileLiveTvOpen, setIsMobileLiveTvOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 backdrop-blur-xl bg-slate-900/90 border-b border-slate-700/50 shadow-soft transition-all duration-300">
      <div className="bg-theme-gradient h-1 w-full" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 justify-between items-center relative">

          {/* Logo */}
          <div className="flex items-center space-x-3 group cursor-pointer">
            <div className="p-2 bg-white/10 rounded-xl group-hover:bg-theme-gradient transition-all duration-300">
              <GlobeAltIcon className="h-7 w-7 text-white" />
            </div>
            <span className="font-black text-xl tracking-tight text-white bg-clip-text group-hover:text-transparent group-hover:bg-theme-gradient transition-all">World Cup 2026</span>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center space-x-8 text-sm font-bold">
            <Link to="/" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="text-slate-300 hover:text-white transition relative after:content-[''] after:absolute after:-bottom-1.5 after:left-0 after:w-0 after:h-0.5 after:bg-theme-gradient hover:after:w-full after:transition-all after:duration-300">Dashboard</Link>
            <a href="#matches" className="text-slate-300 hover:text-white transition relative after:content-[''] after:absolute after:-bottom-1.5 after:left-0 after:w-0 after:h-0.5 after:bg-theme-gradient hover:after:w-full after:transition-all after:duration-300">Matches</a>
            <a href="#standings" className="text-slate-300 hover:text-white transition relative after:content-[''] after:absolute after:-bottom-1.5 after:left-0 after:w-0 after:h-0.5 after:bg-theme-gradient hover:after:w-full after:transition-all after:duration-300">Standings</a>
            <a href="#bracket" className="text-slate-300 hover:text-white transition relative after:content-[''] after:absolute after:-bottom-1.5 after:left-0 after:w-0 after:h-0.5 after:bg-theme-gradient hover:after:w-full after:transition-all after:duration-300">Knockout</a>

            <div className="relative group py-2">
              <button className="text-slate-300 hover:text-white transition flex items-center gap-1 relative after:content-[''] after:absolute after:-bottom-1.5 after:left-0 after:w-0 after:h-0.5 after:bg-theme-gradient hover:after:w-full after:transition-all after:duration-300">
                <span className="font-bold text-transparent bg-clip-text bg-theme-gradient group-hover:text-white transition-colors">Live TV</span>
                <svg className="w-4 h-4 text-purple-400 transition-transform group-hover:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </button>
              <div className="absolute top-full right-0 w-48 bg-slate-800 rounded-2xl shadow-2xl py-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 border border-slate-700/50 transform translate-y-2 group-hover:translate-y-0">
                <a href="https://tv.blogma.sbs/2026/01/hd1.html?live=1" target="_blank" rel="noreferrer" className="block px-5 py-2.5 text-sm text-slate-300 hover:bg-slate-700/50 hover:text-white transition border-l-2 border-transparent hover:border-purple-500">TV Server 1</a>
                <a href="https://livekhelatv.com/" target="_blank" rel="noreferrer" className="block px-5 py-2.5 text-sm text-slate-300 hover:bg-slate-700/50 hover:text-white transition border-l-2 border-transparent hover:border-purple-500">TV Server 2</a>
                <a href="https://toffeelive.com/en" target="_blank" rel="noreferrer" className="block px-5 py-2.5 text-sm text-slate-300 hover:bg-slate-700/50 hover:text-white transition border-l-2 border-transparent hover:border-purple-500">TV Server 3</a>
              </div>
            </div>
          </nav>

          {/* Mobile 3-Dot Toggle */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 transition"
            >
              {isMenuOpen ? <XMarkIcon className="h-7 w-7" /> : <EllipsisVerticalIcon className="h-8 w-8" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      <div className={`md:hidden absolute top-full left-0 w-full bg-slate-900 border-b border-slate-800 transition-all duration-300 overflow-hidden ${isMenuOpen ? 'max-h-96 border-b' : 'max-h-0 border-transparent'}`}>
        <div className="px-4 py-4 space-y-1">
          <Link to="/" onClick={() => setIsMenuOpen(false)} className="block px-4 py-3 rounded-xl text-base font-bold text-slate-300 hover:text-white hover:bg-slate-800 transition">Dashboard</Link>
          <a href="#matches" onClick={() => setIsMenuOpen(false)} className="block px-4 py-3 rounded-xl text-base font-bold text-slate-300 hover:text-white hover:bg-slate-800 transition">Matches</a>
          <a href="#standings" onClick={() => setIsMenuOpen(false)} className="block px-4 py-3 rounded-xl text-base font-bold text-slate-300 hover:text-white hover:bg-slate-800 transition">Standings</a>

          <div className="px-2">
            <button
              onClick={() => setIsMobileLiveTvOpen(!isMobileLiveTvOpen)}
              className="w-full flex items-center justify-between px-4 py-3 rounded-xl text-base font-bold text-slate-300 hover:text-white hover:bg-slate-800 transition"
            >
              <span>Live TV Servers</span>
              <ChevronDownIcon className={`w-5 h-5 transition-transform duration-300 ${isMobileLiveTvOpen ? 'rotate-180 text-white' : ''}`} />
            </button>
            <div className={`overflow-hidden transition-all duration-300 ${isMobileLiveTvOpen ? 'max-h-40 opacity-100 mt-2' : 'max-h-0 opacity-0'}`}>
              <div className="grid grid-cols-1 gap-2 px-4 pb-3">
                <a href="https://tv.blogma.sbs/2026/01/hd1.html?live=1" target="_blank" rel="noreferrer" className="bg-theme-gradient text-white text-center rounded-lg py-2.5 text-sm font-bold">Watch Server 1</a>
                <a href="https://livekhelatv.com/" className="bg-slate-800/80 border border-slate-700 text-slate-300 text-center rounded-lg py-2.5 text-sm font-bold hover:bg-slate-700 transition">Server 2</a>
                <a href="https://toffeelive.com/en" className="bg-slate-800/80 border border-slate-700 text-slate-300 text-center rounded-lg py-2.5 text-sm font-bold hover:bg-slate-700 transition">Server 3</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
