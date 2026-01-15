
import React, { useState, useEffect } from 'react';
import { PantryItem } from '../types';

interface ItemDetailModalProps {
  item: PantryItem;
  onClose: () => void;
  onUse: (id: string) => void;
  onWaste: (id: string) => void;
  onRecipeRequest: (itemName: string) => void;
  onRemix?: () => void;
}

const ItemDetailModal: React.FC<ItemDetailModalProps> = ({ item, onClose, onUse, onWaste, onRecipeRequest, onRemix }) => {
  const [currentIdx, setCurrentIdx] = useState(0);

  useEffect(() => {
    if (item.imageUrls.length <= 1) return;
    const interval = setInterval(() => {
      setCurrentIdx(prev => (prev + 1) % item.imageUrls.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [item.imageUrls]);

  return (
    <div className="fixed inset-0 z-[105] flex items-center justify-center p-4 sm:p-6 overflow-hidden">
      <div className="absolute inset-0 bg-black/90 backdrop-blur-xl" onClick={onClose}></div>
      <div className="relative w-full max-w-4xl bg-card-dark rounded-[40px] border border-slate-800 shadow-2xl overflow-y-auto max-h-[95vh] custom-scrollbar animate-in fade-in zoom-in-95 duration-300">
        <button onClick={onClose} className="absolute top-6 right-6 z-20 p-3 rounded-full bg-black/40 text-white hover:bg-black/60 transition-colors">
          <span className="material-icons-outlined">close</span>
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2">
          <div className="relative h-64 md:h-auto min-h-[300px] overflow-hidden">
            {item.imageUrls.map((url, i) => (
              <img 
                key={url}
                src={url} 
                className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${i === currentIdx ? 'opacity-100' : 'opacity-0'}`} 
                alt={item.name} 
              />
            ))}
            <div className="absolute inset-0 bg-gradient-to-t from-background-dark via-transparent to-transparent"></div>
            
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
              {item.imageUrls.map((_, i) => (
                <div 
                  key={i} 
                  className={`h-1 rounded-full transition-all duration-500 ${i === currentIdx ? 'w-6 bg-primary' : 'w-2 bg-white/30'}`} 
                />
              ))}
            </div>

            {item.status === 'leftover' && (
              <div className="absolute top-8 left-8 bg-accent-orange text-background-dark px-4 py-2 rounded-2xl font-black text-xs uppercase tracking-widest shadow-2xl">
                Leftover
              </div>
            )}
          </div>
          
          <div className="p-8 md:p-10 flex flex-col justify-center">
            <div className="mb-6 flex items-center gap-3">
              <span className="bg-primary/20 text-primary text-xs font-black px-3 py-1 rounded-full uppercase tracking-widest">{item.category}</span>
              {item.status === 'critical' && (
                <span className="bg-accent-red/20 text-accent-red text-xs font-black px-3 py-1 rounded-full uppercase animate-pulse">Critical</span>
              )}
            </div>
            
            <h2 className="text-4xl font-black mb-4 leading-tight text-white">{item.name}</h2>
            
            <div className="grid grid-cols-2 gap-4 mb-8">
              <div className="p-4 rounded-3xl bg-slate-900/50 border border-slate-800">
                <p className="text-[10px] text-slate-500 font-bold uppercase mb-1">Water Footprint</p>
                <p className="text-2xl font-black text-primary">{item.waterImpact}L</p>
              </div>
              <div className="p-4 rounded-3xl bg-slate-900/50 border border-slate-800">
                <p className="text-[10px] text-slate-500 font-bold uppercase mb-1">Market Value</p>
                <p className="text-2xl font-black text-white">₹{item.price}</p>
              </div>
            </div>

            <button 
              onClick={() => onRecipeRequest(item.name)}
              className="bg-primary/5 rounded-3xl p-6 border border-primary/10 mb-10 text-left hover:bg-primary/10 transition-colors w-full"
            >
              <h4 className="flex items-center gap-2 font-bold mb-3 text-primary">
                <span className="material-icons-outlined text-lg">auto_awesome</span>
                Rescue Strategy
              </h4>
              <p className="text-slate-300 text-sm leading-relaxed mb-4">{item.tip}</p>
              <div className="flex items-center gap-2 text-xs font-bold text-slate-500">
                <span className="material-icons-outlined text-sm">skillet</span>
                AI Recommended: {item.rescueRecipe || 'Quick Sauté'}
              </div>
            </button>

            <div className="flex flex-col sm:flex-row gap-4 mt-auto">
              {onRemix && (
                <button 
                  onClick={onRemix}
                  className="flex-1 bg-accent-orange text-background-dark font-black py-5 rounded-2xl hover:opacity-90 active:scale-95 transition-all shadow-lg flex items-center justify-center gap-2"
                >
                  <span className="material-icons-outlined">shuffle</span>
                  Remix
                </button>
              )}
              <button 
                onClick={() => onUse(item.id)}
                className="flex-1 bg-primary text-background-dark font-black py-5 rounded-2xl hover:opacity-90 active:scale-95 transition-all shadow-lg"
              >
                Use
              </button>
              <button 
                onClick={() => onWaste(item.id)}
                className="flex-1 bg-slate-800 text-white font-bold py-5 rounded-2xl hover:bg-slate-700 transition-all"
              >
                Waste
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ItemDetailModal;
