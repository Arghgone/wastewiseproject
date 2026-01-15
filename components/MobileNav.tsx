
import React from 'react';
import { ViewType } from '../types';

interface MobileNavProps {
  activeView: ViewType;
  onViewChange: (view: ViewType) => void;
}

const MobileNav: React.FC<MobileNavProps> = ({ activeView, onViewChange }) => {
  return (
    <footer className="fixed bottom-0 left-0 right-0 bg-white/80 dark:bg-background-dark/80 backdrop-blur-xl border-t border-slate-200 dark:border-slate-800 px-6 py-4 flex justify-around items-center md:hidden z-50">
      <button 
        onClick={() => onViewChange('pantry')}
        className={`flex flex-col items-center gap-1 ${activeView === 'pantry' ? 'text-primary' : 'text-slate-400'}`}
      >
        <span className="material-icons-outlined">home</span>
        <span className="text-[10px] font-bold">Home</span>
      </button>
      <button 
        onClick={() => onViewChange('insights')}
        className={`flex flex-col items-center gap-1 ${activeView === 'insights' ? 'text-primary' : 'text-slate-400'}`}
      >
        <span className="material-icons-outlined">insights</span>
        <span className="text-[10px] font-bold">Insights</span>
      </button>
      <button 
        onClick={() => onViewChange('alerts')}
        className={`flex flex-col items-center gap-1 relative ${activeView === 'alerts' ? 'text-primary' : 'text-slate-400'}`}
      >
        <span className="material-icons-outlined">notifications</span>
        <span className="text-[10px] font-bold">Alerts</span>
        <span className="absolute top-0 right-0 w-2 h-2 bg-accent-red rounded-full"></span>
      </button>
      <button 
        onClick={() => onViewChange('impact')}
        className={`flex flex-col items-center gap-1 ${activeView === 'impact' ? 'text-primary' : 'text-slate-400'}`}
      >
        <span className="material-icons-outlined">leaderboard</span>
        <span className="text-[10px] font-bold">Impact</span>
      </button>
      <button 
        onClick={() => onViewChange('more')}
        className={`flex flex-col items-center gap-1 ${activeView === 'more' ? 'text-primary' : 'text-slate-400'}`}
      >
        <span className="material-icons-outlined">more_horiz</span>
        <span className="text-[10px] font-bold">More</span>
      </button>
    </footer>
  );
};

export default MobileNav;
