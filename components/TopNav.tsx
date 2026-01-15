
import React from 'react';
import { UserProfile } from '../types';

interface TopNavProps {
  darkMode: boolean;
  onToggleTheme: () => void;
  userProfile: UserProfile | null;
  onSettingsClick: () => void;
  onProfileClick: () => void;
}

const TopNav: React.FC<TopNavProps> = ({ darkMode, onToggleTheme, userProfile, onSettingsClick, onProfileClick }) => {
  const getAvatarUrl = () => {
    if (!userProfile || userProfile.avatar === 'anonymous') {
      return "https://api.dicebear.com/7.x/bottts/svg?seed=anon";
    }
    return userProfile.avatar === 'male'
      ? "https://api.dicebear.com/7.x/thumbs/svg?seed=dog&backgroundColor=ffffff&shapeColor=87CEEB"
      : "https://api.dicebear.com/7.x/thumbs/svg?seed=cat&backgroundColor=ffffff&shapeColor=FFB6C1";
  };

  return (
    <nav className="sticky top-0 z-50 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => window.location.reload()}>
          <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
            <span className="material-icons-outlined text-background-dark">eco</span>
          </div>
          <span className="text-2xl font-bold tracking-tight">WasteWise</span>
        </div>
        <div className="flex items-center gap-6">
          <button
            onClick={onToggleTheme}
            className="hidden sm:block p-2 hover:bg-slate-200 dark:hover:bg-slate-800 rounded-full transition-colors"
            title="Toggle Theme"
          >
            <span className="material-icons-outlined">
              {darkMode ? 'light_mode' : 'dark_mode'}
            </span>
          </button>
          <button
            onClick={onSettingsClick}
            className="p-2 hover:bg-slate-200 dark:hover:bg-slate-800 rounded-full transition-colors"
            title="System Settings"
          >
            <span className="material-icons-outlined">tune</span>
          </button>
          <div
            onClick={onProfileClick}
            className="flex items-center gap-3 bg-slate-100 dark:bg-slate-800/50 py-1 pl-1 pr-4 rounded-full border border-slate-200 dark:border-slate-700 cursor-pointer hover:border-primary transition-all group"
          >
            <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-primary shrink-0 group-hover:scale-105 transition-transform">
              <img
                alt="User Profile"
                src={getAvatarUrl()}
                className="w-full h-full object-cover"
              />
            </div>
            <span className="text-xs font-black uppercase tracking-widest hidden md:block">
              {userProfile?.name || 'Guest'}
            </span>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default TopNav;
