
import React from 'react';
import { HouseholdProfile } from '../types';

interface SettingsModalProps {
  onClose: () => void;
  darkMode: boolean;
  onToggleTheme: () => void;
  currentHousehold: HouseholdProfile;
  onHouseholdChange: (id: string) => void;
}

const SettingsModal: React.FC<SettingsModalProps> = ({ 
  onClose, darkMode, onToggleTheme, currentHousehold, onHouseholdChange
}) => {
  return (
    <div className="fixed inset-0 z-[150] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-background-dark/90 backdrop-blur-xl" onClick={onClose} />
      <div className="relative bg-white dark:bg-card-dark w-full max-w-xl rounded-[48px] overflow-hidden shadow-2xl border border-slate-200 dark:border-slate-800 animate-in fade-in zoom-in-95 duration-300">
        <div className="p-12">
          <header className="flex justify-between items-start mb-10">
            <div>
              <h2 className="text-4xl font-black tracking-tighter text-slate-900 dark:text-white">VMuff Config</h2>
              <p className="text-slate-500 uppercase text-[10px] font-black tracking-[0.2em] mt-2">Personalize App Preferences</p>
            </div>
            <button onClick={onClose} className="p-4 bg-slate-100 dark:bg-slate-800 rounded-full text-slate-400 hover:text-primary transition-colors">
              <span className="material-icons-outlined">close</span>
            </button>
          </header>

          <div className="space-y-12">
             <section>
               <h3 className="text-xl font-black mb-6 text-slate-900 dark:text-white flex items-center gap-2">
                 <span className="material-icons-outlined text-primary">groups</span>
                 Household Type
               </h3>
               <div className="grid grid-cols-1 gap-4">
                {[
                  { id: 'urban_family', label: 'Urban Family' },
                  { id: 'working_couple', label: 'Working Couple' },
                  { id: 'hostel_student', label: 'Hostel Student' }
                ].map(p => (
                  <button
                    key={p.id}
                    onClick={() => onHouseholdChange(p.id)}
                    className={`w-full text-left p-6 rounded-3xl border-2 transition-all flex items-center justify-between ${
                      currentHousehold.id === p.id 
                        ? 'bg-primary/10 border-primary shadow-lg' 
                        : 'bg-slate-50 dark:bg-slate-800/30 border-transparent text-slate-400'
                    }`}
                  >
                    <span className="font-black text-sm text-slate-900 dark:text-white">{p.label}</span>
                    {currentHousehold.id === p.id && <span className="material-icons-outlined text-primary text-sm">done</span>}
                  </button>
                ))}
               </div>
             </section>

             <section className="flex items-center justify-between p-8 rounded-[32px] bg-slate-900 text-white border border-slate-800">
                <div>
                  <h4 className="font-black text-lg">System Theme</h4>
                  <p className="text-xs text-slate-400 uppercase tracking-widest">{darkMode ? 'Dark Forest' : 'Sunlit Kitchen'}</p>
                </div>
                <button onClick={onToggleTheme} className="p-4 bg-slate-800 hover:bg-slate-700 rounded-2xl text-primary transition-colors">
                  <span className="material-icons-outlined">{darkMode ? 'dark_mode' : 'light_mode'}</span>
                </button>
             </section>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SettingsModal;
