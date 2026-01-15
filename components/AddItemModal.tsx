
import React, { useState, useRef, useEffect } from 'react';
import { PantryItem, CulturalContext } from '../types';
import { getFoodInsight, scanReceipt } from '../services/geminiService';

interface AddItemModalProps {
  onClose: () => void;
  onAdd: (item: PantryItem | PantryItem[]) => void;
  context?: CulturalContext;
  editItem?: PantryItem | null;
}

const CATEGORIES = ['Vegetables', 'Fruit', 'Dairy', 'Bakery', 'Prepared', 'Grains', 'Other'];

const AddItemModal: React.FC<AddItemModalProps> = ({ onClose, onAdd, context, editItem }) => {
  const [activeTab, setActiveTab] = useState<'manual' | 'scan'>(editItem ? 'manual' : 'manual');
  const [loading, setLoading] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const cameraInputRef = useRef<HTMLInputElement>(null);
  
  const [formData, setFormData] = useState({
    name: editItem?.name || '',
    price: editItem?.price.toString() || '',
    quantity: editItem?.quantity || '',
    expiryDate: editItem?.expiryDate ? editItem.expiryDate.split('T')[0] : '',
    category: editItem?.category || 'Other',
    isBulk: editItem?.isBulk || false
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const insight = editItem ? { tip: editItem.tip, waterImpact: editItem.waterImpact, rescueRecipe: editItem.rescueRecipe } : await getFoodInsight(formData.name, context);
      
      const newItem: PantryItem = {
        id: editItem?.id || Math.random().toString(36).substr(2, 9),
        name: formData.name,
        category: formData.category,
        expiryDate: formData.expiryDate ? new Date(formData.expiryDate).toISOString() : new Date(Date.now() + 86400000 * 3).toISOString(),
        purchasedDate: editItem?.purchasedDate || new Date().toISOString(),
        tip: insight.tip || "Store in a cool dry place.",
        price: parseInt(formData.price) || 0,
        waterImpact: insight.waterImpact || 100,
        quantity: formData.quantity || '1 unit',
        imageUrls: editItem?.imageUrls || [
          `https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=800&sig=${formData.name}1`,
          `https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&q=80&w=800&sig=${formData.name}2`,
          `https://images.unsplash.com/photo-1490818387583-1baba5e638af?auto=format&fit=crop&q=80&w=800&sig=${formData.name}3`,
          `https://images.unsplash.com/photo-1543362906-acfc16c67564?auto=format&fit=crop&q=80&w=800&sig=${formData.name}4`,
          `https://images.unsplash.com/photo-1506755855567-92ff770e8d30?auto=format&fit=crop&q=80&w=800&sig=${formData.name}5`
        ],
        isBulk: formData.isBulk || (context?.festival !== 'None'),
        status: editItem?.status || 'fresh',
        rescueRecipe: insight.rescueRecipe
      };

      onAdd(newItem);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const processFile = async (file: File) => {
    setLoading(true);
    const reader = new FileReader();
    reader.onload = async () => {
      const base64 = (reader.result as string).split(',')[1];
      try {
        const results = await scanReceipt(base64);
        if (results.length > 0) {
          const newItems: PantryItem[] = results.map(p => ({
            id: Math.random().toString(36).substr(2, 9),
            name: p.name,
            category: p.category,
            expiryDate: new Date(Date.now() + 86400000 * p.expiryDays).toISOString(),
            purchasedDate: new Date().toISOString(),
            tip: p.tip,
            price: p.price,
            waterImpact: p.waterImpact,
            quantity: p.quantity,
            imageUrls: [
              `https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=800&sig=${p.name}1`,
              `https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&q=80&w=800&sig=${p.name}2`,
              `https://images.unsplash.com/photo-1490818387583-1baba5e638af?auto=format&fit=crop&q=80&w=800&sig=${p.name}3`,
              `https://images.unsplash.com/photo-1543362906-acfc16c67564?auto=format&fit=crop&q=80&w=800&sig=${p.name}4`,
              `https://images.unsplash.com/photo-1506755855567-92ff770e8d30?auto=format&fit=crop&q=80&w=800&sig=${p.name}5`
            ],
            isBulk: context?.festival !== 'None',
            status: 'fresh',
            rescueRecipe: p.rescueRecipe
          }));
          onAdd(newItems);
        }
      } catch (err) {
        alert("Could not read document. Try manual entry.");
      } finally {
        setLoading(false);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) processFile(file);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-slate-900/80 backdrop-blur-xl" onClick={onClose}></div>
      <div className="relative bg-white dark:bg-card-dark w-full max-w-xl rounded-[40px] overflow-hidden shadow-2xl border border-slate-200 dark:border-slate-800 animate-in fade-in zoom-in-95 duration-300">
        <div className="p-8">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-black tracking-tight">{editItem ? 'Edit Entry' : 'New Entry'}</h2>
            {!editItem && (
              <div className="flex bg-slate-100 dark:bg-slate-800 p-1 rounded-2xl">
                <button onClick={() => setActiveTab('manual')} className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${activeTab === 'manual' ? 'bg-primary text-background-dark shadow-md' : 'text-slate-400'}`}>Manual</button>
                <button onClick={() => setActiveTab('scan')} className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${activeTab === 'scan' ? 'bg-primary text-background-dark shadow-md' : 'text-slate-400'}`}>Magic Scan</button>
              </div>
            )}
          </div>

          {activeTab === 'manual' ? (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-[10px] font-black mb-2 uppercase tracking-widest text-slate-400">What did you buy?</label>
                <input required type="text" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} placeholder="e.g., Amul Milk" className="w-full px-6 py-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border-none font-bold text-slate-900 dark:text-white" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-black mb-2 uppercase tracking-widest text-slate-400">Price (₹)</label>
                  <input type="number" value={formData.price} onChange={e => setFormData({...formData, price: e.target.value})} className="w-full px-6 py-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border-none font-bold text-slate-900 dark:text-white" />
                </div>
                <div>
                  <label className="block text-[10px] font-black mb-2 uppercase tracking-widest text-slate-400">Quantity</label>
                  <input type="text" value={formData.quantity} onChange={e => setFormData({...formData, quantity: e.target.value})} placeholder="1kg" className="w-full px-6 py-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border-none font-bold text-slate-900 dark:text-white" />
                </div>
              </div>
              <div>
                <label className="block text-[10px] font-black mb-2 uppercase tracking-widest text-slate-400">Expiry Date (Manual Entry)</label>
                <input required type="date" value={formData.expiryDate} onChange={e => setFormData({...formData, expiryDate: e.target.value})} className="w-full px-6 py-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border-none font-bold text-slate-900 dark:text-white appearance-none" />
              </div>
              <button disabled={loading} className="w-full bg-primary text-background-dark font-black py-5 rounded-2xl shadow-xl shadow-primary/20 flex items-center justify-center gap-2">
                {loading ? 'Processing...' : (editItem ? 'Update Item' : 'Add to Pantry')}
              </button>
            </form>
          ) : (
            <div 
              onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={handleDrop}
              className={`text-center py-12 rounded-[32px] border-4 border-dashed transition-all ${isDragging ? 'border-primary bg-primary/5' : 'border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50'}`}
            >
              <div className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center text-primary mx-auto mb-8 border-2 border-dashed border-primary">
                <span className="material-icons-outlined text-4xl">{loading ? 'sync' : 'document_scanner'}</span>
              </div>
              <h3 className="text-2xl font-black mb-2">{isDragging ? 'Drop it here!' : 'Magic Document Scanner'}</h3>
              <p className="text-slate-500 text-sm mb-10 leading-relaxed px-8">Snap, drop or upload images/PDFs of your bills. VMuff AI extracts everything instantly.</p>
              
              <input type="file" accept="image/*" className="hidden" ref={fileInputRef} onChange={e => e.target.files?.[0] && processFile(e.target.files[0])} />
              <input type="file" accept="image/*" capture="environment" className="hidden" ref={cameraInputRef} onChange={e => e.target.files?.[0] && processFile(e.target.files[0])} />
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center px-8">
                <button 
                  onClick={() => cameraInputRef.current?.click()}
                  disabled={loading}
                  className="bg-primary text-background-dark font-black px-8 py-5 rounded-2xl shadow-xl shadow-primary/20 flex items-center gap-3 transition-transform hover:scale-105"
                >
                  <span className="material-icons-outlined">photo_camera</span>
                  Camera
                </button>
                <button 
                  onClick={() => fileInputRef.current?.click()}
                  disabled={loading}
                  className="bg-white dark:bg-slate-800 text-slate-700 dark:text-white border border-slate-200 dark:border-slate-700 font-black px-8 py-5 rounded-2xl shadow-xl transition-transform hover:scale-105"
                >
                  <span className="material-icons-outlined">upload_file</span>
                  Upload
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AddItemModal;
