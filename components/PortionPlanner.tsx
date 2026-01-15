
import React, { useState } from 'react';

interface PortionPlannerProps {
  onClose: () => void;
  onDonate: () => void;
}

const STAPLES = [
  { id: 'rice', name: 'Rice (Basmati)', unit: 'grams', perAdult: 80, perChild: 40 },
  { id: 'atta', name: 'Wheat Flour (Atta)', unit: 'grams', perAdult: 60, perChild: 30 },
  { id: 'dal', name: 'Lentils (Dal)', unit: 'grams', perAdult: 40, perChild: 20 },
];

const PortionPlanner: React.FC<PortionPlannerProps> = ({ onClose, onDonate }) => {
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);

  const calculate = (perAdult: number, perChild: number) => {
    return (adults * perAdult) + (children * perChild);
  };

  return (
    <div className="fixed inset-0 z-[150] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-background-dark/90 backdrop-blur-xl" onClick={onClose} />
      <div className="relative bg-white dark:bg-card-dark w-full max-w-2xl rounded-[48px] overflow-hidden shadow-2xl border border-slate-200 dark:border-slate-800 animate-in fade-in zoom-in-95 duration-300">
        <div className="p-12">
          <header className="flex justify-between items-start mb-10">
            <div>
              <h2 className="text-4xl font-black tracking-tighter">Portion Planner</h2>
              <p className="text-slate-500 uppercase text-[10px] font-black tracking-[0.2em] mt-2">Prevent Emotional Over-cooking</p>
            </div>
            <button onClick={onClose} className="p-4 bg-slate-100 dark:bg-slate-800 rounded-full text-slate-400">
              <span className="material-icons-outlined">close</span>
            </button>
          </header>

          <div className="space-y-10">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-slate-50 dark:bg-slate-800/50 p-6 rounded-3xl border border-slate-100 dark:border-slate-700">
                <div className="flex justify-between items-center mb-4">
                  <label className="text-xs font-black uppercase tracking-widest text-slate-500">Adult Guests</label>
                  <span className="text-xl font-black text-primary">{adults}</span>
                </div>
                <input 
                  type="range" min="1" max="20" value={adults} 
                  onChange={(e) => setAdults(parseInt(e.target.value))}
                  className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-primary"
                />
              </div>
              <div className="bg-slate-50 dark:bg-slate-800/50 p-6 rounded-3xl border border-slate-100 dark:border-slate-700">
                <div className="flex justify-between items-center mb-4">
                  <label className="text-xs font-black uppercase tracking-widest text-slate-500">Children</label>
                  <span className="text-xl font-black text-primary">{children}</span>
                </div>
                <input 
                  type="range" min="0" max="10" value={children} 
                  onChange={(e) => setChildren(parseInt(e.target.value))}
                  className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-primary"
                />
              </div>
            </div>

            <div className="space-y-4">
              <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 ml-2">Recommended Dry Weight</p>
              {STAPLES.map(staple => (
                <div key={staple.id} className="flex items-center justify-between p-6 bg-primary/5 border border-primary/10 rounded-3xl">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center text-primary">
                      <span className="material-icons-outlined">{staple.id === 'rice' ? 'grass' : staple.id === 'atta' ? 'bakery_dining' : 'water_drop'}</span>
                    </div>
                    <span className="font-bold text-lg">{staple.name}</span>
                  </div>
                  <div className="text-right">
                    <span className="text-2xl font-black text-slate-900 dark:text-white">{calculate(staple.perAdult, staple.perChild)}</span>
                    <span className="text-xs font-bold text-slate-500 ml-1">g</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-slate-900 dark:bg-slate-800 p-8 rounded-3xl border border-slate-800 flex flex-col md:flex-row items-center gap-6">
              <div className="w-16 h-16 bg-accent-orange/10 rounded-full flex items-center justify-center text-accent-orange shrink-0">
                <span className="material-icons-outlined text-3xl">volunteer_activism</span>
              </div>
              <div>
                <p className="text-white font-bold text-lg leading-tight mb-2">Already cooked too much?</p>
                <p className="text-slate-400 text-sm">Don't let it become waste. Redistribute fresh leftovers to a nearby NGO.</p>
              </div>
              <button 
                onClick={onDonate}
                className="w-full md:w-auto px-8 py-4 bg-accent-orange text-background-dark font-black rounded-2xl whitespace-nowrap hover:scale-105 transition-transform"
              >
                Donate Surplus
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PortionPlanner;
