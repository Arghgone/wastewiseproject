
import React, { useState, useEffect } from 'react';
import { PantryItem } from '../types';

interface PantryCardProps {
  item: PantryItem;
  onUse: (id: string) => void;
  onWaste: (id: string) => void;
  onEdit?: (item: PantryItem) => void;
}

const PantryCard: React.FC<PantryCardProps> = ({ item, onUse, onWaste, onEdit }) => {
  const [isActing, setIsActing] = useState<'use' | 'waste' | null>(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [validImages, setValidImages] = useState<string[]>(item.imageUrls);

  // Auto carousel effect
  useEffect(() => {
    if (validImages.length <= 1) return;
    const interval = setInterval(() => {
      setCurrentImageIndex(prev => (prev + 1) % validImages.length);
    }, 4000); // Cycle every 4 seconds
    return () => clearInterval(interval);
  }, [validImages]);

  const getStatusColor = (status: PantryItem['status']) => {
    switch (status) {
      case 'critical': return 'bg-accent-red shadow-accent-red/50 animate-pulse';
      case 'warning': return 'bg-accent-orange shadow-accent-orange/50';
      case 'leftover': return 'bg-blue-400 shadow-blue-400/50';
      default: return 'bg-primary shadow-primary/50';
    }
  };

  const getExpiryText = () => {
    const diff = new Date(item.expiryDate).getTime() - Date.now();
    const hours = diff / (1000 * 60 * 60);
    const days = Math.ceil(hours / 24);
    
    if (hours <= 0) return 'Expired';
    if (hours <= 24) return `Rescue in ${Math.round(hours)}h!`;
    if (days === 1) return 'Due Tomorrow';
    return `${days}d left`;
  };

  const statusTextClass = item.status === 'critical' ? 'text-accent-red font-black' : item.status === 'warning' ? 'text-accent-orange' : item.status === 'leftover' ? 'text-blue-400' : 'text-primary';

  const handleAction = (type: 'use' | 'waste', e: React.MouseEvent) => {
    e.stopPropagation();
    setIsActing(type);
    setTimeout(() => {
      if (type === 'use') onUse(item.id);
      else onWaste(item.id);
      setIsActing(null);
    }, 2000); // Slower feedback as requested
  };

  const handleImageError = (index: number) => {
    const newValidImages = validImages.filter((_, i) => i !== index);
    if (newValidImages.length === 0) {
      setValidImages(['https://images.unsplash.com/photo-1490818387583-1baba5e638af?w=500']);
    } else {
      setValidImages(newValidImages);
    }
    setCurrentImageIndex(0);
  };

  return (
    <div className="group item-card bg-white dark:bg-card-dark rounded-[48px] overflow-hidden border border-slate-100 dark:border-slate-800 flex flex-col transition-all hover:shadow-3xl hover:-translate-y-2 duration-500 shadow-xl relative">
      <div className="relative h-72 overflow-hidden bg-slate-100 dark:bg-slate-900">
        {validImages.map((url, index) => (
          <img 
            key={url}
            alt={item.name} 
            className={`absolute inset-0 w-full h-full object-cover transition-all duration-1000 group-hover:scale-110 ${index === currentImageIndex ? 'opacity-100' : 'opacity-0'}`} 
            src={url}
            onError={() => handleImageError(index)}
          />
        ))}
        
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500" />
        
        {/* Carousel Indicators */}
        {validImages.length > 1 && (
          <div className="absolute bottom-16 left-1/2 -translate-x-1/2 flex gap-1.5 z-10 opacity-0 group-hover:opacity-100 transition-all duration-300">
            {validImages.map((_, i) => (
              <div 
                key={i} 
                className={`w-1.5 h-1.5 rounded-full transition-all duration-500 ${i === currentImageIndex ? 'bg-primary w-4' : 'bg-white/40'}`} 
              />
            ))}
          </div>
        )}

        <div className={`absolute top-8 right-8 w-6 h-6 rounded-full border-4 border-white dark:border-card-dark ${getStatusColor(item.status)}`}></div>
        
        <div className="absolute top-8 left-8 opacity-0 group-hover:opacity-100 transition-all">
          <button 
            onClick={(e) => { e.stopPropagation(); onEdit?.(item); }}
            className="p-3 bg-white/20 backdrop-blur-xl border border-white/30 rounded-2xl text-white hover:bg-primary hover:text-background-dark transition-all"
          >
            <span className="material-icons-outlined text-sm">edit</span>
          </button>
        </div>

        <div className="absolute bottom-6 left-8 bg-white/20 backdrop-blur-xl px-4 py-2 rounded-2xl text-white text-sm font-black border border-white/30">
          ₹{item.price}
        </div>
        
        {/* Action feedback overlay - Slower Fade Out */}
        {isActing && (
          <div className="absolute inset-0 bg-primary/95 backdrop-blur-md flex items-center justify-center animate-in fade-in zoom-in duration-500 z-20">
            <div className="text-center text-background-dark animate-out fade-out duration-[1500ms] delay-1000 fill-mode-forwards">
              <span className="material-icons-outlined text-7xl mb-2 animate-bounce">check_circle</span>
              <p className="font-black text-2xl uppercase tracking-tighter">
                {isActing === 'use' ? 'Consumed!' : 'Logged!'}
              </p>
            </div>
          </div>
        )}
      </div>
      <div className="p-10 flex flex-col flex-grow">
        <div className="flex justify-between items-center mb-4">
          <div className="flex items-center gap-2">
            {item.isBulk && (
              <span className="text-[10px] font-black tracking-widest uppercase text-primary bg-primary/10 px-3 py-1 rounded-full border border-primary/20">Bulk</span>
            )}
            <span className="text-[10px] font-black tracking-widest uppercase text-slate-400 bg-slate-100 dark:bg-slate-800/50 px-3 py-1 rounded-full">{item.category}</span>
          </div>
          <span className={`text-xs font-bold uppercase tracking-widest ${statusTextClass}`}>
            {getExpiryText()}
          </span>
        </div>
        <h3 className="text-3xl font-black mb-6 tracking-tight group-hover:text-primary transition-colors truncate">{item.name}</h3>
        
        <div className="bg-slate-50 dark:bg-slate-800/30 rounded-3xl p-6 mb-8 flex items-start gap-4 border border-slate-100 dark:border-slate-700/30 group-hover:border-primary/20 transition-all min-h-[100px]">
          <span className="material-icons-outlined text-primary text-xl">tips_and_updates</span>
          <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed font-medium line-clamp-2">{item.tip}</p>
        </div>

        <div className="flex items-center gap-8 mb-10">
          <div className="flex flex-col">
            <span className="text-[9px] font-black uppercase tracking-widest text-slate-400 mb-1">Impact Risk</span>
            <div className="flex items-center gap-1.5 text-primary font-bold">
              <span className="material-icons-outlined text-sm">water_drop</span> 
              {item.waterImpact}L
            </div>
          </div>
          <div className="flex flex-col">
            <span className="text-[9px] font-black uppercase tracking-widest text-slate-400 mb-1">Stock</span>
            <div className="text-slate-900 dark:text-slate-200 font-bold">{item.quantity}</div>
          </div>
        </div>

        <div className="mt-auto grid grid-cols-2 gap-5">
          <button 
            onClick={(e) => handleAction('use', e)}
            disabled={!!isActing}
            className="bg-primary text-background-dark font-black py-5 rounded-3xl hover:bg-green-400 transition-all transform active:scale-95 shadow-xl shadow-primary/20 disabled:opacity-50"
          >
            Consumed
          </button>
          <button 
            onClick={(e) => handleAction('waste', e)}
            disabled={!!isActing}
            className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold py-5 rounded-3xl hover:bg-slate-200 dark:hover:bg-slate-700 transition-all active:scale-95 disabled:opacity-50"
          >
            Wasted
          </button>
        </div>
      </div>
    </div>
  );
};

export default PantryCard;
