
import React, { useState, useMemo } from 'react';
import { HouseholdProfile, PantryItem, CulturalContext, Season, Festival, DietaryFilter } from '../types';

interface MoreViewProps {
  items: PantryItem[];
  culturalContext: CulturalContext;
  setCulturalContext: React.Dispatch<React.SetStateAction<CulturalContext>>;
  currentProfile: HouseholdProfile;
  onProfileChange: (id: string) => void;
  darkMode: boolean;
  onToggleTheme: () => void;
}

interface AdviceItem {
  id: string;
  title: string;
  desc: string;
  detail: string;
  takeaways: string[];
  icon: string;
  img: string;
}

const ADVICE_DATA: AdviceItem[] = [
  {
    id: 'audit',
    title: 'The Grocery List Audit',
    desc: 'Check alerts before you shop.',
    detail: 'The biggest cause of waste is "inventory amnesia"—buying what you already have. An audit forces a mental map of your pantry before you encounter the marketing triggers of a supermarket.',
    takeaways: [
      'Take a "Fridge Selfie" before leaving home to verify stocks.',
      'Check the WasteWise "Anti-List" tab for active items.',
      'Shop with a "Replacement Only" mindset for perishables.'
    ],
    icon: 'fact_check',
    img: 'https://images.unsplash.com/photo-1534723452862-4c874018d66d?w=800'
  },
  {
    id: 'eyelevel',
    title: 'The Eye-Level Rule',
    desc: 'Critical items at eye-level.',
    detail: 'Humans are visual foragers. If an item is in the crisper drawer or the back of the shelf, it effectively doesn\'t exist. By moving items nearing expiry to the "Hot Zone" (middle shelf), you increase usage by 40%.',
    takeaways: [
      'Reserve the middle fridge shelf strictly for items expiring in 48h.',
      'Use a clear "Eat Me First" bin for loose veggies.',
      'Rotate newer milk cartons to the back, older ones to the front.'
    ],
    icon: 'visibility',
    img: 'https://images.unsplash.com/photo-1584568694244-14fbdf83bd30?w=800'
  },
  {
    id: 'bulk',
    title: 'Bulk Wisdom',
    desc: 'Buy grains bulk, perishables small.',
    detail: 'Bulk deals on tomatoes or milk are often "waste traps." The savings per gram are lost if even 10% is discarded. Focus your bulk buying only on non-perishables with 6+ month shelf lives.',
    takeaways: [
      'Limit bulk purchases to Rice, Atta, and Pulses.',
      'Buy "Aadhaa kilo" (500g) of veggies even if 1kg is 20% cheaper.',
      'Use the WasteWise "Bulk vs. Waste" calculator to verify deals.'
    ],
    icon: 'paid',
    img: 'https://images.unsplash.com/photo-1549931319-a545dcf3bc73?w=800'
  },
  {
    id: 'fifo',
    title: 'FIFO (First In, First Out)',
    desc: 'The professional kitchen standard.',
    detail: 'Commercial kitchens survive on FIFO. It ensures that the oldest stock is used before new shipments. Applying this at home prevents "stacking" where new groceries bury older ones.',
    takeaways: [
      'Label containers with the date they were opened/bought.',
      'When unpacking groceries, move older items to the right/front.',
      'Finish the "opened" packet before opening a fresh one.'
    ],
    icon: 'reorder',
    img: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800'
  },
  {
    id: 'ethylene',
    title: 'The Ethylene Watch',
    desc: 'Separate gas-emitters from sensitive items.',
    detail: 'Certain fruits like bananas and apples release ethylene gas, which acts like a "ripening hormone" for nearby vegetables. Keeping them together causes premature spoilage.',
    takeaways: [
      'Keep Bananas and Apples in a separate basket from greens.',
      'Never store Onions and Potatoes together (Onions make Spuds sprout).',
      'Store citrus in the fridge to stop mold spread to other fruits.'
    ],
    icon: 'science',
    img: 'https://images.unsplash.com/photo-1619566636858-adf3ef46400b?w=800'
  },
  {
    id: 'hydration',
    title: 'Herb Hydration',
    desc: 'Treat herbs like flowers.',
    detail: 'Dhaniya (Coriander) and Pudina (Mint) wilt because they lose moisture to the fridge\'s dry air. Storing them in a "vase" setup keeps them crisp for weeks instead of days.',
    takeaways: [
      'Trim herb stems and place them in a glass with 1 inch of water.',
      'Cover the herb "bouquet" with a reusable plastic/cloth bag.',
      'Change the water every 2 days to prevent slime.'
    ],
    icon: 'water_drop',
    img: 'https://images.unsplash.com/photo-1466637574441-749b8f19452f?w=800'
  },
  {
    id: 'freezer',
    title: 'The Freezer Sanctuary',
    desc: 'A pause button for food life.',
    detail: 'The freezer isn\'t just for ice cream. Almost any ingredient nearing its end can be "saved" by freezing, extending its life from 1 day to 3 months.',
    takeaways: [
      'Puree wilting tomatoes and freeze in ice cube trays.',
      'Chop and freeze ginger/garlic paste for instant cooking.',
      'Freeze bread slices if the pack won\'t be finished by tomorrow.'
    ],
    icon: 'ac_unit',
    img: 'https://images.unsplash.com/photo-1604152135912-04a022e23696?w=800'
  },
  {
    id: 'scraps',
    title: 'Smart Scraps Cooking',
    desc: 'Zero-waste flavor extraction.',
    detail: 'Many "scraps" are actually flavor goldmines. Vegetable peels, stalks, and ends contain intense nutrients and aroma often discarded due to habit.',
    takeaways: [
      'Use cauliflower stalks in paratha stuffing or stir-fries.',
      'Save vegetable ends in a freezer bag to make broth later.',
      'Dry-roast watermelon seeds for a nutritious snack.'
    ],
    icon: 'soup_kitchen',
    img: 'https://images.unsplash.com/photo-1476718406336-bb5a9690ee2a?w=800'
  }
];

const NGO_DATA = [
  { id: 1, name: 'Robin Hood Army - Delhi', type: 'NGO', dist: '1.2km', desc: 'Zero-funds volunteer organization.', phone: '+91 98XXX XXXX' },
  { id: 2, name: 'Feeding India - Zomato', type: 'Community', dist: '2.5km', desc: 'Verified food rescue partner.', phone: '+91 88XXX XXXX' },
  { id: 3, name: 'Happy Fridge - Saket', type: 'Fridge', dist: '0.8km', desc: '24/7 access community fridge.', phone: 'Community Managed' },
  { id: 4, name: 'Roti Bank - Mumbai Central', type: 'NGO', dist: '3.1km', desc: 'Picks up cooked food after weddings.', phone: '+91 77XXX XXXX' },
  { id: 5, name: 'Feeding Mumbai', type: 'NGO', dist: '4.5km', desc: 'Providing meals to daily wage earners.', phone: '+91 99XXX XXXX' },
];

const MoreView: React.FC<MoreViewProps> = ({ items, culturalContext, setCulturalContext, currentProfile, onProfileChange, darkMode, onToggleTheme }) => {
  const [activeTab, setActiveTab] = useState<'map' | 'cultural' | 'shopping' | 'advice' | 'mission'>('map');
  const [mapSearch, setMapSearch] = useState('');
  const [expandedAdviceId, setExpandedAdviceId] = useState<string | null>(null);

  const filteredNgos = NGO_DATA.filter(n =>
    n.name.toLowerCase().includes(mapSearch.toLowerCase()) ||
    n.desc.toLowerCase().includes(mapSearch.toLowerCase())
  );

  const [calc, setCalc] = useState({
    qtyStandard: 1,
    priceStandard: 50,
    qtyBulk: 5,
    priceBulk: 200,
    daysToExpiry: 7,
    portionsPerDay: 0.5
  });

  const calcResult = useMemo(() => {
    const unitPriceStandard = calc.priceStandard / calc.qtyStandard;
    const unitPriceBulk = calc.priceBulk / calc.qtyBulk;
    const bulkSavingsPerUnit = unitPriceStandard - unitPriceBulk;

    const totalPotentialUsage = calc.daysToExpiry * calc.portionsPerDay;
    const potentialWasteQty = Math.max(0, calc.qtyBulk - totalPotentialUsage);
    const wasteValue = potentialWasteQty * unitPriceBulk;
    const absoluteSavings = (calc.qtyBulk * unitPriceStandard) - calc.priceBulk;

    const isWorthy = unitPriceBulk < unitPriceStandard && wasteValue < absoluteSavings;
    const trapValue = wasteValue > absoluteSavings ? wasteValue - absoluteSavings : 0;

    return { isWorthy, unitPriceStandard, unitPriceBulk, absoluteSavings, wasteValue, trapValue, potentialWasteQty };
  }, [calc]);

  const antiList = useMemo(() => {
    return items.filter(item => item.status === 'fresh');
  }, [items]);

  const updateContext = (key: keyof CulturalContext, value: any) => {
    setCulturalContext(prev => ({ ...prev, [key]: value }));
  };

  const toggleAdvice = (id: string) => {
    setExpandedAdviceId(expandedAdviceId === id ? null : id);
  };

  return (
    <div className="space-y-16 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-8">
        <div>
          <h1 className="text-5xl font-black mb-4 tracking-tighter text-slate-900 dark:text-white">Resources</h1>
          <p className="text-slate-500 dark:text-slate-400 text-lg">Prevention, Context, and Community.</p>
        </div>
        <div className="flex bg-slate-100 dark:bg-slate-800/50 p-2 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-inner overflow-x-auto custom-scrollbar no-scrollbar">
          {['map', 'cultural', 'shopping', 'advice', 'mission'].map((tab) => (
            <button
              key={tab}
              onClick={() => {
                setActiveTab(tab as any);
                setExpandedAdviceId(null);
              }}
              className={`px-6 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all whitespace-nowrap ${activeTab === tab
                  ? 'bg-primary text-background-dark shadow-xl'
                  : 'text-slate-400 hover:text-slate-600 dark:hover:text-slate-200'
                }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </header>

      {activeTab === 'map' && (
        <section className="bg-white dark:bg-card-dark border border-slate-200 dark:border-slate-800 rounded-[56px] p-12 shadow-xl animate-in fade-in duration-500">
          <div className="flex flex-col md:flex-row justify-between gap-8 mb-12">
            <div>
              <h3 className="text-3xl font-black mb-4 flex items-center gap-4 text-slate-900 dark:text-white">
                <span className="material-icons-outlined text-primary text-4xl">location_on</span>
                WasteWise NGO Network
              </h3>
              <p className="text-slate-500 text-lg">Find verified food rescue drop-off points nearby.</p>
            </div>
            <div className="flex-1 max-w-md">
              <div className="relative">
                <span className="material-icons-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">search</span>
                <input
                  type="text"
                  value={mapSearch}
                  onChange={(e) => setMapSearch(e.target.value)}
                  placeholder="Search locality (e.g., Delhi, Mumbai)..."
                  className="w-full pl-12 pr-6 py-4 rounded-2xl bg-slate-50 dark:bg-slate-900 border-none text-sm font-bold shadow-inner dark:text-white focus:ring-primary transition-all"
                />
              </div>
            </div>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 h-[500px]">
            <div className="lg:col-span-2 aspect-video w-full bg-slate-100 dark:bg-slate-900 rounded-[40px] relative overflow-hidden border border-slate-200 dark:border-slate-800 group">
              <img src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?w=1200" className="w-full h-full object-cover opacity-40 grayscale group-hover:opacity-50 transition-all duration-[3000ms]" alt="Map View" />
              <div className="absolute top-1/2 left-1/3 animate-bounce">
                <div className="bg-primary p-3 rounded-full text-background-dark shadow-2xl">
                  <span className="material-icons-outlined">volunteer_activism</span>
                </div>
              </div>
              <div className="absolute top-1/4 right-1/4 animate-pulse">
                <div className="bg-accent-orange p-3 rounded-full text-background-dark shadow-2xl">
                  <span className="material-icons-outlined">kitchen</span>
                </div>
              </div>
            </div>
            <div className="overflow-y-auto custom-scrollbar space-y-4 pr-2">
              <h4 className="text-[10px] font-black uppercase tracking-widest text-slate-400 sticky top-0 bg-white dark:bg-card-dark py-2">Nearby Drop-offs</h4>
              {filteredNgos.map(ngo => (
                <div key={ngo.id} className="p-6 bg-slate-50 dark:bg-slate-800/50 rounded-3xl border border-transparent hover:border-primary transition-all cursor-pointer group">
                  <div className="flex justify-between items-start mb-2">
                    <p className="font-black text-slate-900 dark:text-white leading-tight group-hover:text-primary transition-colors">{ngo.name}</p>
                    <span className="text-[9px] font-bold text-primary bg-primary/10 px-2 py-1 rounded-md">{ngo.dist}</span>
                  </div>
                  <p className="text-xs text-slate-500 mb-3">{ngo.desc}</p>
                  <p className="text-[10px] font-black text-slate-400 flex items-center gap-1">
                    <span className="material-icons-outlined text-sm">phone</span>
                    {ngo.phone}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {activeTab === 'cultural' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 animate-in fade-in slide-in-from-bottom-8 duration-500">
          <section className="bg-white dark:bg-card-dark border border-slate-200 dark:border-slate-800 rounded-[56px] p-12 shadow-xl">
            <h3 className="text-2xl font-black mb-4 flex items-center gap-4 text-slate-900 dark:text-white">
              <span className="material-icons-outlined text-primary text-3xl">thunderstorm</span>
              Seasonal Awareness
            </h3>
            <p className="text-slate-500 text-sm mb-10 leading-relaxed italic">The Indian climate dictates food longevity. High humidity in Monsoon or heat in Summer accelerates microbial activity. Contextual storage is vital.</p>
            <div className="grid grid-cols-2 gap-4">
              {(['Normal', 'Monsoon', 'Summer', 'Winter'] as Season[]).map(s => (
                <button
                  key={s}
                  onClick={() => updateContext('season', s)}
                  className={`p-6 rounded-[32px] border-2 transition-all flex flex-col items-center gap-3 ${culturalContext.season === s
                      ? 'bg-primary/10 border-primary shadow-lg text-slate-900 dark:text-white'
                      : 'bg-slate-50 dark:bg-slate-800/30 border-transparent text-slate-500'
                    }`}
                >
                  <span className="material-icons-outlined text-2xl">
                    {s === 'Monsoon' ? 'thunderstorm' : s === 'Summer' ? 'wb_sunny' : s === 'Winter' ? 'ac_unit' : 'routine'}
                  </span>
                  <span className="text-xs font-black uppercase tracking-widest">{s}</span>
                </button>
              ))}
            </div>
          </section>

          <section className="bg-white dark:bg-card-dark border border-slate-200 dark:border-slate-800 rounded-[56px] p-12 shadow-xl">
            <h3 className="text-2xl font-black mb-4 flex items-center gap-4 text-slate-900 dark:text-white">
              <span className="material-icons-outlined text-accent-orange text-3xl">celebration</span>
              Festival / Bulk Mode
            </h3>
            <p className="text-slate-500 text-sm mb-10 leading-relaxed italic">Festivals often involve bulk distribution and large-scale cooking. This mode enables proactive redistribution alerts to prevent surplus from reaching landfills.</p>
            <div className="grid grid-cols-2 gap-4">
              {(['None', 'Diwali', 'Wedding', 'Navratri'] as Festival[]).map(f => (
                <button
                  key={f}
                  onClick={() => updateContext('festival', f)}
                  className={`p-6 rounded-[32px] border-2 transition-all flex flex-col items-center gap-3 ${culturalContext.festival === f
                      ? 'bg-accent-orange/10 border-accent-orange shadow-lg text-slate-900 dark:text-white'
                      : 'bg-slate-50 dark:bg-slate-800/30 border-transparent text-slate-500'
                    }`}
                >
                  <span className="material-icons-outlined text-2xl">
                    {f === 'None' ? 'block' : f === 'Diwali' ? 'flare' : f === 'Wedding' ? 'favorite' : 'self_improvement'}
                  </span>
                  <span className="text-xs font-black uppercase tracking-widest">{f}</span>
                </button>
              ))}
            </div>
          </section>

          <section className="lg:col-span-2 bg-slate-900 dark:bg-card-dark border border-slate-800 rounded-[56px] p-12 shadow-xl text-white">
            <h3 className="text-2xl font-black mb-4 flex items-center gap-4">
              <span className="material-icons-outlined text-blue-400 text-3xl">set_meal</span>
              Dietary Filters (Lent / Pitru Paksha)
            </h3>
            <p className="text-slate-400 text-sm mb-10 leading-relaxed italic">Respecting specific dietary constraints ensures that suggested rescue recipes remain relevant and respectful of your household traditions.</p>
            <div className="flex flex-wrap gap-4">
              {(['None', 'No Onion-Garlic', 'Pure Veg'] as DietaryFilter[]).map(d => (
                <button
                  key={d}
                  onClick={() => updateContext('dietaryFilter', d)}
                  className={`px-8 py-5 rounded-full border-2 transition-all flex items-center gap-3 ${culturalContext.dietaryFilter === d
                      ? 'bg-blue-400/20 border-blue-400 shadow-lg text-white'
                      : 'bg-slate-800 border-transparent text-slate-500'
                    }`}
                >
                  <span className="text-xs font-black uppercase tracking-widest">{d}</span>
                  {culturalContext.dietaryFilter === d && <span className="material-icons-outlined text-sm">check</span>}
                </button>
              ))}
            </div>
          </section>
        </div>
      )}

      {activeTab === 'shopping' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 animate-in fade-in slide-in-from-right-4 duration-500">
          <section className="bg-white dark:bg-card-dark border border-slate-200 dark:border-slate-800 rounded-[56px] p-12 shadow-xl">
            <h3 className="text-2xl font-black mb-2 flex items-center gap-4 text-slate-900 dark:text-white">
              <span className="material-icons-outlined text-accent-red text-3xl">block</span>
              The "Anti-List"
            </h3>
            <p className="text-slate-500 mb-10 text-sm font-medium">Items you already have. Don't waste money by over-buying!</p>
            <div className="space-y-4 max-h-[400px] overflow-y-auto custom-scrollbar pr-4">
              {antiList.map(item => (
                <div key={item.id} className="flex items-center justify-between p-6 bg-slate-50 dark:bg-slate-800/50 rounded-3xl border border-transparent hover:border-accent-red/20 transition-all group">
                  <div className="flex items-center gap-4">
                    <img src={item.imageUrls[0]} className="w-12 h-12 rounded-xl object-cover grayscale opacity-50 group-hover:grayscale-0 group-hover:opacity-100 transition-all" />
                    <div>
                      <p className="font-bold text-slate-900 dark:text-white">{item.name}</p>
                      <p className="text-xs text-slate-500 uppercase tracking-widest font-black">Stock: {item.quantity}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="bg-slate-900 dark:bg-card-dark border border-slate-800 rounded-[56px] p-12 shadow-xl text-white">
            <h3 className="text-2xl font-black mb-2 flex items-center gap-4">
              <span className="material-icons-outlined text-primary text-3xl">calculate</span>
              Bulk vs. Waste Analyzer
            </h3>
            <p className="text-slate-400 mb-10 text-sm font-medium">Does the larger pack save money or trap resources?</p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
              <div className="space-y-4">
                <p className="text-[10px] font-black uppercase text-slate-500 tracking-widest">Standard Pack</p>
                <div className="flex gap-4">
                  <div className="flex-1">
                    <label className="text-[9px] font-bold text-slate-600 block mb-1">Qty</label>
                    <input type="number" value={calc.qtyStandard} onChange={e => setCalc({ ...calc, qtyStandard: Number(e.target.value) })} className="w-full bg-slate-800 border-none rounded-xl p-3 font-bold" />
                  </div>
                  <div className="flex-1">
                    <label className="text-[9px] font-bold text-slate-600 block mb-1">Price (₹)</label>
                    <input type="number" value={calc.priceStandard} onChange={e => setCalc({ ...calc, priceStandard: Number(e.target.value) })} className="w-full bg-slate-800 border-none rounded-xl p-3 font-bold" />
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <p className="text-[10px] font-black uppercase text-primary tracking-widest">Bulk Pack</p>
                <div className="flex gap-4">
                  <div className="flex-1">
                    <label className="text-[9px] font-bold text-slate-600 block mb-1">Qty</label>
                    <input type="number" value={calc.qtyBulk} onChange={e => setCalc({ ...calc, qtyBulk: Number(e.target.value) })} className="w-full bg-slate-800 border-none rounded-xl p-3 font-bold" />
                  </div>
                  <div className="flex-1">
                    <label className="text-[9px] font-bold text-slate-600 block mb-1">Price (₹)</label>
                    <input type="number" value={calc.priceBulk} onChange={e => setCalc({ ...calc, priceBulk: Number(e.target.value) })} className="w-full bg-slate-800 border-none rounded-xl p-3 font-bold" />
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-4 mb-10 p-6 bg-slate-800/50 rounded-3xl">
              <div className="flex justify-between items-center">
                <p className="text-xs font-bold text-slate-500">How long will it stay fresh?</p>
                <span className="text-primary font-black">{calc.daysToExpiry} days</span>
              </div>
              <input type="range" min="1" max="30" value={calc.daysToExpiry} onChange={e => setCalc({ ...calc, daysToExpiry: Number(e.target.value) })} className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-primary" />
            </div>

            <div className={`p-8 rounded-[32px] border-2 transition-all ${calcResult.isWorthy ? 'bg-primary/10 border-primary' : 'bg-accent-red/10 border-accent-red'}`}>
              <div className="flex items-center justify-between mb-4">
                <p className="text-xl font-black">{calcResult.isWorthy ? 'WORTH BUYING!' : 'IT\'S A TRAP!'}</p>
                <span className="material-icons-outlined text-3xl">{calcResult.isWorthy ? 'sentiment_very_satisfied' : 'sentiment_very_dissatisfied'}</span>
              </div>

              {calcResult.isWorthy ? (
                <p className="text-sm leading-relaxed text-slate-300">
                  By choosing bulk, you save <strong>₹{calcResult.absoluteSavings.toFixed(0)}</strong> total. You will consume the entire amount before it expires.
                </p>
              ) : (
                <p className="text-sm leading-relaxed text-slate-300">
                  Even though the unit price is lower, you will waste <strong>{calcResult.potentialWasteQty.toFixed(1)} units</strong> due to expiry.
                  This creates a value trap of <strong>₹{calcResult.trapValue.toFixed(0)}</strong>.
                </p>
              )}
            </div>
          </section>
        </div>
      )}

      {activeTab === 'advice' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 animate-in fade-in duration-500 max-w-6xl mx-auto">
          {ADVICE_DATA.map((item) => {
            const isExpanded = expandedAdviceId === item.id;
            return (
              <div
                key={item.id}
                className={`bg-white dark:bg-card-dark border border-slate-200 dark:border-slate-800 rounded-[56px] shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-700 cursor-pointer flex flex-col ${isExpanded ? 'ring-2 ring-primary ring-offset-4 dark:ring-offset-background-dark' : ''}`}
                onClick={() => toggleAdvice(item.id)}
              >
                <div className={`relative ${isExpanded ? 'h-64' : 'h-48'} overflow-hidden transition-all duration-700 shrink-0`}>
                  <img src={item.img} className="w-full h-full object-cover transition-transform duration-[2000ms] hover:scale-110" alt={item.title} />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-6 left-10 flex items-center gap-3">
                    <div className="w-10 h-10 bg-primary/20 backdrop-blur-md rounded-full flex items-center justify-center text-primary border border-primary/30">
                      <span className="material-icons-outlined text-xl">{item.icon}</span>
                    </div>
                    <h4 className="text-xl font-black text-white leading-tight">{item.title}</h4>
                  </div>
                </div>

                <div className="p-10 flex-1 flex flex-col">
                  <p className={`text-slate-500 text-lg font-medium leading-relaxed ${isExpanded ? 'mb-8' : ''}`}>
                    {item.desc}
                  </p>

                  {isExpanded && (
                    <div className="animate-in fade-in slide-in-from-top-4 duration-700 space-y-8">
                      <div className="bg-slate-50 dark:bg-slate-800/50 p-8 rounded-[40px] border border-slate-100 dark:border-slate-700">
                        <h5 className="text-[10px] font-black uppercase tracking-[0.2em] text-primary mb-4">Deep Dive</h5>
                        <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed italic">
                          "{item.detail}"
                        </p>
                      </div>

                      <div>
                        <h5 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-6">Techniques & Takeaways</h5>
                        <ul className="space-y-4">
                          {item.takeaways.map((point, idx) => (
                            <li key={idx} className="flex items-start gap-4">
                              <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                                <span className="material-icons-outlined text-[14px] text-primary">check</span>
                              </div>
                              <span className="text-sm text-slate-600 dark:text-slate-300 font-medium">{point}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {activeTab === 'mission' && (
        <div className="max-w-4xl mx-auto space-y-12 animate-in fade-in slide-in-from-bottom-8 duration-700 text-center pb-20">
          <div className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center text-primary mx-auto mb-10">
            <span className="material-icons-outlined text-5xl">auto_awesome</span>
          </div>
          <h2 className="text-6xl font-black tracking-tighter leading-tight text-slate-900 dark:text-white">A Movement Towards Conscious Consumption.</h2>
          <div className="space-y-6">
            <p className="text-2xl text-slate-500 dark:text-slate-400 leading-relaxed max-w-2xl mx-auto">
              WasteWise isn't just an app; it's a silent revolution in our kitchens. Every year, 1/3rd of all food produced globally is wasted.
            </p>
            <p className="text-xl text-slate-500 dark:text-slate-500 leading-relaxed max-w-2xl mx-auto italic">
              "We believe that by making the invisible resources—the water, the soil, the human labor—visible, we can restore our respect for every morsel."
            </p>
          </div>
          <div className="pt-16 border-t border-slate-200 dark:border-slate-800">
            <p className="text-slate-400 font-bold uppercase tracking-[0.4em]">Initiative by VMuff</p>
            <p className="text-xs text-slate-500 mt-2 font-black">India 2026 • Respect Sustenance</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default MoreView;
