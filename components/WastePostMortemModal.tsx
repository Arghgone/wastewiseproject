
import React from 'react';
import { PantryItem } from '../types';

interface WastePostMortemProps {
  item: PantryItem;
  onConfirm: (reason: string) => void;
  onCancel: () => void;
}

const REASONS = [
  { id: 'forgot', label: 'Forgot about it', sub: 'Out of sight, out of mind' },
  { id: 'plans', label: 'Plans changed', sub: 'Life disrupted routine' },
  { id: 'spoiled', label: 'Spoiled early', sub: 'Storage mismatch' },
  { id: 'too_much', label: 'Cooked too much', sub: 'Portion blindness' },
];

const WastePostMortemModal: React.FC<WastePostMortemProps> = ({ item, onConfirm, onCancel }) => {
  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/80 backdrop-blur-md" onClick={onCancel}></div>
      <div className="relative bg-background-dark border border-slate-800 w-full max-w-lg rounded-[32px] overflow-hidden shadow-2xl animate-in fade-in zoom-in duration-300">
        <div className="p-8 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-800 mb-6">
            <span className="material-icons-outlined text-sm text-primary">psychology</span>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Waste Post-Mortem</span>
          </div>
          <h2 className="text-3xl font-bold text-white mb-2">Why did this happen?</h2>
          <p className="text-slate-400 mb-8">Understanding the cause is the first step to prevention.</p>
          
          <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-4 mb-8 flex items-center gap-4 text-left">
            <img src={item.imageUrls[0]} className="w-16 h-16 rounded-xl object-cover grayscale" />
            <div>
              <p className="font-bold text-white">{item.name}</p>
              <p className="text-sm text-slate-500">₹{item.price} • {item.quantity}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 mb-8">
            {REASONS.map(r => (
              <button
                key={r.id}
                onClick={() => onConfirm(r.label)}
                className="w-full p-4 rounded-2xl bg-slate-900 border border-slate-800 hover:border-primary/50 text-left transition-all group"
              >
                <p className="font-bold text-white group-hover:text-primary transition-colors">{r.label}</p>
                <p className="text-xs text-slate-500">{r.sub}</p>
              </button>
            ))}
          </div>

          <button onClick={onCancel} className="text-slate-500 text-sm hover:text-white transition-colors">Skip reflection</button>
        </div>
      </div>
    </div>
  );
};

export default WastePostMortemModal;
