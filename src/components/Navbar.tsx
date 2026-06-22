import React from 'react';
import { Link } from 'react-router-dom';
import { GlobeAltIcon } from '@heroicons/react/24/solid';

const Navbar = () => {
  return (
    <header className="sticky top-0 z-50 backdrop-blur-md bg-primary  border-b border-white/10 text-white shadow-soft">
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
