
import React from 'react';
import { PantryItem } from '../types';
import PantryCard from './PantryCard';

interface PantryGridProps {
  items: PantryItem[];
  onUse: (id: string) => void;
  onWaste: (id: string) => void;
  onSelect: (item: PantryItem) => void;
  onOpenAdd: () => void;
  onEdit: (item: PantryItem) => void;
}

const PantryGrid: React.FC<PantryGridProps> = ({ items, onUse, onWaste, onSelect, onOpenAdd, onEdit }) => {
  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-32 text-center animate-in fade-in zoom-in duration-500">
        <div className="w-32 h-32 bg-slate-200 dark:bg-slate-800/50 rounded-full flex items-center justify-center mb-8">
          <span className="material-icons-outlined text-6xl text-slate-400">inventory_2</span>
        </div>
        <h2 className="text-3xl font-black mb-4">Food waste begins with invisibility.</h2>
        <p className="text-slate-500 max-w-md mx-auto text-lg leading-relaxed">
          Bring your pantry into the light. Start by logging what matters.
        </p>
        <button 
          onClick={onOpenAdd}
          className="mt-8 text-primary font-bold hover:underline flex items-center gap-2 group"
        >
          Logging New Items
          <span className="material-icons-outlined text-sm group-hover:translate-x-1 transition-transform">keyboard_arrow_right</span>
        </button>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
      {items.map(item => (
        <div key={item.id} onClick={() => onSelect(item)} className="cursor-pointer">
          <PantryCard 
            item={item} 
            onUse={(id) => { event?.stopPropagation(); onUse(id); }} 
            onWaste={(id) => { event?.stopPropagation(); onWaste(id); }} 
            onEdit={onEdit}
          />
        </div>
      ))}
    </div>
  );
};

export default PantryGrid;
