
import React, { useState } from 'react';
import { PantryItem } from '../types';

interface PendingItemsModalProps {
  items: PantryItem[];
  onConfirm: (confirmed: PantryItem[]) => void;
  onCancel: () => void;
}

const PendingItemsModal: React.FC<PendingItemsModalProps> = ({ items, onConfirm, onCancel }) => {
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set(items.map(i => i.id)));

  const toggleItem = (id: string) => {
    const next = new Set(selectedIds);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    setSelectedIds(next);
  };

  const handleConfirm = () => {
    const confirmed = items.filter(i => selectedIds.has(i.id));
    onConfirm(confirmed);
  };

  return (
    <div className="fixed inset-0 z-[220] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-background-dark/90 backdrop-blur-xl" onClick={onCancel} />
      <div className="relative bg-white dark:bg-card-dark w-full max-w-2xl rounded-[48px] overflow-hidden shadow-2xl border border-slate-200 dark:border-slate-800 flex flex-col max-h-[90vh] animate-in zoom-in-95 duration-300">
        <div className="p-10 overflow-y-auto custom-scrollbar">
          <header className="mb-10">
            <h2 className="text-4xl font-black tracking-tighter">Review New Items</h2>
            <p className="text-slate-500 font-bold uppercase tracking-widest text-[10px] mt-2">Confirm before adding to your pantry</p>
          </header>

          <div className="space-y-4">
            {items.map(item => (
              <div 
                key={item.id} 
                onClick={() => toggleItem(item.id)}
                className={`p-6 rounded-[32px] border-2 cursor-pointer transition-all flex items-center justify-between ${
                  selectedIds.has(item.id) 
                    ? 'bg-primary/10 border-primary shadow-lg' 
                    : 'bg-slate-50 dark:bg-slate-800/50 border-transparent opacity-60'
                }`}
              >
                <div className="flex items-center gap-6">
                  <div className="w-16 h-16 rounded-2xl overflow-hidden shadow-md">
                    <img src={item.imageUrls[0]} className="w-full h-full object-cover" alt={item.name} />
                  </div>
                  <div>
                    <p className="font-black text-lg">{item.name}</p>
                    <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">₹{item.price} • {item.quantity}</p>
                  </div>
                </div>
                <div className={`w-10 h-10 rounded-full flex items-center justify-center border-2 ${
                  selectedIds.has(item.id) ? 'bg-primary border-primary text-background-dark' : 'border-slate-300 dark:border-slate-700 text-transparent'
                }`}>
                  <span className="material-icons-outlined text-sm">done</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="p-10 bg-slate-50 dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 grid grid-cols-2 gap-4 shrink-0">
          <button 
            onClick={onCancel}
            className="py-5 px-8 bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-black rounded-3xl hover:bg-slate-300 dark:hover:bg-slate-700 transition-all"
          >
            Cancel
          </button>
          <button 
            onClick={handleConfirm}
            disabled={selectedIds.size === 0}
            className="py-5 px-8 bg-primary text-background-dark font-black rounded-3xl shadow-xl shadow-primary/20 hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-50"
          >
            Add {selectedIds.size} Items
          </button>
        </div>
      </div>
    </div>
  );
};

export default PendingItemsModal;
