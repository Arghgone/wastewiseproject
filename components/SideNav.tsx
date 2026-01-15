
import React from 'react';
import { ViewType } from '../types';

interface SideNavProps {
  activeView: ViewType;
  onViewChange: (view: ViewType) => void;
}

const SideNav: React.FC<SideNavProps> = ({ activeView, onViewChange }) => {
  return (
    <div className="hidden md:flex fixed left-10 top-1/2 -translate-y-1/2 flex-col gap-8 bg-white dark:bg-card-dark p-4 rounded-full shadow-2xl border border-slate-200 dark:border-slate-800 z-40">
      <button 
        onClick={() => onViewChange('pantry')}
        className={`p-3 rounded-full transition-all ${
          activeView === 'pantry' 
            ? 'bg-primary text-background-dark shadow-lg shadow-primary/30' 
            : 'text-slate-400 hover:text-primary'
        }`}
      >
        <span className="material-icons-outlined">home</span>
      </button>
      <button 
        onClick={() => onViewChange('insights')}
        className={`p-3 rounded-full transition-all ${
          activeView === 'insights' 
            ? 'bg-primary text-background-dark shadow-lg shadow-primary/30' 
            : 'text-slate-400 hover:text-primary'
        }`}
      >
        <span className="material-icons-outlined">insights</span>
      </button>
      <button 
        onClick={() => onViewChange('alerts')}
        className={`p-3 rounded-full transition-all relative ${
          activeView === 'alerts' 
            ? 'bg-primary text-background-dark shadow-lg shadow-primary/30' 
            : 'text-slate-400 hover:text-primary'
        }`}
      >
        <span className="material-icons-outlined">notifications</span>
        <span className="absolute top-2 right-2 w-2 h-2 bg-accent-red rounded-full"></span>
      </button>
      <button 
        onClick={() => onViewChange('impact')}
        className={`p-3 rounded-full transition-all ${
          activeView === 'impact' 
            ? 'bg-primary text-background-dark shadow-lg shadow-primary/30' 
            : 'text-slate-400 hover:text-primary'
        }`}
      >
        <span className="material-icons-outlined">leaderboard</span>
      </button>
      <button 
        onClick={() => onViewChange('more')}
        className={`p-3 rounded-full transition-all ${
          activeView === 'more' 
            ? 'bg-primary text-background-dark shadow-lg shadow-primary/30' 
            : 'text-slate-400 hover:text-primary'
        }`}
      >
        <span className="material-icons-outlined">more_horiz</span>
      </button>
    </div>
  );
};

export default SideNav;
