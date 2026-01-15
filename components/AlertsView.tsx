
import React, { useState, useEffect } from 'react';
import { PantryItem, CulturalContext } from '../types';

interface AlertsViewProps {
  items: PantryItem[];
  culturalContext: CulturalContext;
  onUse: (id: string) => void;
  onWaste: (id: string) => void;
  onRecipeRequest: (itemName: string) => void;
  onSmartAction: (id: string, action: 'freeze' | 'compost' | 'donate') => void;
}

const AlertsView: React.FC<AlertsViewProps> = ({ items, culturalContext, onUse, onWaste, onRecipeRequest, onSmartAction }) => {
  const critical = items.filter(i => i.status === 'critical');
  const warning = items.filter(i => i.status === 'warning');

  // Seasonal Logic: Monsoon Guard
  const fungusProneNames = ['bread', 'pav', 'onion', 'garlic', 'ginger', 'flour', 'atta', 'mithai', 'sweets'];
  const monsoonProne = items.filter(i =>
    culturalContext.season === 'Monsoon' &&
    fungusProneNames.some(name => i.name.toLowerCase().includes(name)) &&
    i.status !== 'critical'
  );

  if (critical.length === 0 && warning.length === 0 && monsoonProne.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-32 text-center animate-in fade-in duration-500">
        <div className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center mb-8 text-primary">
          <span className="material-icons-outlined text-5xl">check_circle</span>
        </div>
        <h2 className="text-3xl font-black mb-4 text-slate-800 dark:text-white">Pantry Healthy</h2>
        <p className="text-slate-500 text-lg max-w-sm mx-auto">No items require immediate rescue. Every ingredient is safe for now.</p>
      </div>
    );
  }

  return (
    <div className="space-y-16 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-12">
      <header>
        <h1 className="text-5xl font-black mb-4 tracking-tighter">Rescue Missions</h1>
        <p className="text-slate-500 dark:text-slate-400 text-lg">High-priority actions to ensure zero waste in your kitchen today.</p>
      </header>

      {/* Monsoon Guard Banner */}
      {monsoonProne.length > 0 && (
        <section className="bg-primary/5 border border-primary/20 rounded-[40px] p-8 md:p-12 animate-in slide-in-from-top-4 duration-500">
          <div className="flex flex-col md:flex-row items-center gap-8">
            <div className="w-20 h-20 bg-primary/20 rounded-full flex items-center justify-center text-primary shrink-0 animate-bounce">
              <span className="material-icons-outlined text-4xl">thunderstorm</span>
            </div>
            <div className="flex-1 text-center md:text-left">
              <h3 className="text-2xl font-black mb-2 text-primary">Monsoon Guard Active</h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                Humidity is high! Items like {monsoonProne.slice(0, 3).map(i => i.name).join(', ')} are at high risk of fungus today. Check their containers for moisture.
              </p>
            </div>
          </div>
        </section>
      )}

      {culturalContext.festival !== 'None' && (
        <section className="bg-accent-orange/5 border border-accent-orange/20 rounded-[40px] p-8 md:p-12">
          <div className="flex flex-col md:flex-row items-center gap-8">
            <div className="w-20 h-20 bg-accent-orange/20 rounded-full flex items-center justify-center text-accent-orange shrink-0">
              <span className="material-icons-outlined text-4xl">celebration</span>
            </div>
            <div className="flex-1 text-center md:text-left">
              <h3 className="text-2xl font-black mb-2 text-accent-orange">{culturalContext.festival} Mode</h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                Large quantities detected. Remember to redistribute extra catering food or Sweets early to nearby NGOs if you don't plan to use them by tomorrow.
              </p>
            </div>
          </div>
        </section>
      )}

      {critical.length > 0 && (
        <section className="space-y-8">
          <h3 className="text-accent-red font-black flex items-center gap-3 uppercase tracking-[0.2em] text-xs">
            <span className="material-icons-outlined animate-pulse text-lg">error_outline</span>
            Critical: Rescue Today
          </h3>
          <div className="grid gap-8">
            {critical.map(item => (
              <div key={item.id} className="bg-white dark:bg-card-dark border border-slate-200 dark:border-slate-800 rounded-[48px] overflow-hidden flex flex-col xl:flex-row shadow-2xl hover:border-accent-red/30 transition-all group">
                <div className="xl:w-80 aspect-video xl:aspect-auto overflow-hidden bg-slate-100 dark:bg-slate-800">
                  <img
                    src={item.imageUrls[0]}
                    className="w-full h-full object-cover grayscale-[0.2] group-hover:grayscale-0 transition-all duration-700"
                    alt={item.name}
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.onerror = null;
                      target.src = 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500';
                    }}
                  />
                </div>
                <div className="p-10 flex-1 flex flex-col">
                  <div className="flex flex-col sm:flex-row justify-between items-start gap-4 mb-6">
                    <div>
                      <h4 className="text-3xl font-black mb-1">{item.name}</h4>
                      <p className="text-slate-400 font-bold text-sm">Stock: {item.quantity} • {item.waterImpact}L Water footprint at risk</p>
                    </div>
                    <div className="bg-accent-red/10 text-accent-red px-4 py-2 rounded-2xl border border-accent-red/20 text-[10px] font-black tracking-widest uppercase">
                      Peak Risk
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                    <button
                      onClick={() => onRecipeRequest(item.name)}
                      className="bg-primary/5 rounded-3xl p-6 border border-primary/10 text-left hover:bg-primary/10 transition-colors"
                    >
                      <div className="flex items-center gap-2 mb-3 text-primary">
                        <span className="material-icons-outlined text-sm">restaurant_menu</span>
                        <span className="text-[10px] font-black uppercase tracking-widest">AI Rescue Recipe</span>
                      </div>
                      <p className="text-xl font-bold mb-1 text-slate-800 dark:text-slate-200">{item.rescueRecipe || 'Traditional Rescue Curry'}</p>
                      <p className="text-sm text-slate-500 leading-relaxed italic">Click to ask AI for step-by-step instructions.</p>
                    </button>
                    <div className="bg-slate-50 dark:bg-white/5 rounded-3xl p-6 border border-slate-100 dark:border-white/10 flex flex-col justify-center">
                      <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2">Conservation Tip</p>
                      <p className="text-sm font-medium text-slate-600 dark:text-slate-300 leading-relaxed">{item.tip}</p>
                    </div>
                  </div>

                  <div className="mt-auto grid grid-cols-2 sm:grid-cols-4 gap-4">
                    <button
                      onClick={() => onUse(item.id)}
                      className="flex flex-col items-center justify-center p-4 bg-primary text-background-dark font-black rounded-2xl hover:bg-green-400 transition-all shadow-xl shadow-primary/20 gap-2"
                    >
                      <span className="material-icons-outlined">skillet</span>
                      <span className="text-[10px] uppercase">Cook It</span>
                    </button>
                    <button
                      onClick={() => onSmartAction(item.id, 'freeze')}
                      className="flex flex-col items-center justify-center p-4 bg-blue-500/10 text-blue-500 font-black rounded-2xl border border-blue-500/20 hover:bg-blue-500/20 transition-all gap-2"
                    >
                      <span className="material-icons-outlined">ac_unit</span>
                      <span className="text-[10px] uppercase">Freeze It</span>
                    </button>
                    <button
                      onClick={() => onSmartAction(item.id, 'donate')}
                      className="flex flex-col items-center justify-center p-4 bg-purple-500/10 text-purple-500 font-black rounded-2xl border border-purple-500/20 hover:bg-purple-500/20 transition-all gap-2"
                    >
                      <span className="material-icons-outlined">volunteer_activism</span>
                      <span className="text-[10px] uppercase">Donate It</span>
                    </button>
                    <button
                      onClick={() => onSmartAction(item.id, 'compost')}
                      className="flex flex-col items-center justify-center p-4 bg-orange-500/10 text-orange-500 font-black rounded-2xl border border-orange-500/20 hover:bg-orange-500/20 transition-all gap-2"
                    >
                      <span className="material-icons-outlined">recycling</span>
                      <span className="text-[10px] uppercase">Compost</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};

export default AlertsView;
