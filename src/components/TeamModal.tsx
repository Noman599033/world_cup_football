import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const TeamModal = ({ team, isOpen, onClose }: any) => {
  if (!isOpen || !team) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.9 }}
          className="bg-white dark:bg-slate-800 rounded-2xl shadow-2xl max-w-lg w-full overflow-hidden relative"
        >
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 rounded-full p-2 text-slate-500 transition"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
          
          <div className="bg-primary p-8 text-center text-white">
            <img src={team.crest} alt={team.name} className="w-24 h-24 mx-auto mb-4 object-contain bg-white rounded-full p-2 shadow-lg" />
            <h2 className="text-3xl font-black mb-1">{team.name}</h2>
            <p className="text-blue-200 text-sm font-medium uppercase tracking-wider">{team.tla}</p>
          </div>
          
          <div className="p-8">
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-slate-50 dark:bg-slate-700 p-4 rounded-xl text-center border border-slate-100 dark:border-slate-600">
                <p className="text-xs text-slate-500 dark:text-slate-400 uppercase tracking-wide">Stadium</p>
                <p className="font-bold text-slate-800 dark:text-white mt-1">{team.venue || 'TBA'}</p>
              </div>
              <div className="bg-slate-50 dark:bg-slate-700 p-4 rounded-xl text-center border border-slate-100 dark:border-slate-600">
                <p className="text-xs text-slate-500 dark:text-slate-400 uppercase tracking-wide">Founded</p>
                <p className="font-bold text-slate-800 dark:text-white mt-1">{team.founded || 'N/A'}</p>
              </div>
              <div className="bg-slate-50 dark:bg-slate-700 p-4 rounded-xl text-center border border-slate-100 dark:border-slate-600 col-span-2">
                <p className="text-xs text-slate-500 dark:text-slate-400 uppercase tracking-wide">Colors</p>
                <p className="font-bold text-slate-800 dark:text-white mt-1">{team.clubColors || 'N/A'}</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default TeamModal;
