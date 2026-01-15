
import React, { useMemo, useState, useEffect } from 'react';
import { ImpactRecord } from '../types';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  Legend,
  AreaChart,
  Area
} from 'recharts';

interface ImpactDashboardProps {
  records: ImpactRecord[];
}

const AnimatedNumber = ({ value, suffix = "" }: { value: number | string, suffix?: string }) => {
  const [displayValue, setDisplayValue] = useState(0);
  const numValue = typeof value === 'string' ? parseFloat(value) : value;

  useEffect(() => {
    let start = 0;
    const end = numValue;
    if (isNaN(end) || start === end) return;

    let totalDuration = 1000;
    let increment = end / (totalDuration / 16);
    
    let timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setDisplayValue(end);
        clearInterval(timer);
      } else {
        setDisplayValue(Math.floor(start));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [numValue]);

  return <span>{typeof value === 'string' ? displayValue.toFixed(1) : displayValue.toLocaleString()}{suffix}</span>;
};

const ImpactDashboard: React.FC<ImpactDashboardProps> = ({ records }) => {
  const [range, setRange] = useState<'week' | 'month' | 'year'>('week');

  const filteredRecords = useMemo(() => {
    const now = new Date();
    const days = range === 'week' ? 7 : range === 'month' ? 30 : 365;
    const cutoff = new Date(now.setDate(now.getDate() - days));
    return records.filter(r => new Date(r.date) >= cutoff);
  }, [records, range]);

  const stats = useMemo(() => {
    return filteredRecords.reduce((acc, curr) => ({
      totalSavedWater: acc.totalSavedWater + curr.savedWater,
      totalWastedWater: acc.totalWastedWater + curr.wastedWater,
      totalSavedMoney: acc.totalSavedMoney + curr.savedMoney,
      totalWastedMoney: acc.totalWastedMoney + curr.wastedMoney,
    }), {
      totalSavedWater: 0,
      totalWastedWater: 0,
      totalSavedMoney: 0,
      totalWastedMoney: 0,
    });
  }, [filteredRecords]);

  // A meal is roughly 250 liters of water footprint average in India
  const mealsSavedCount = Math.round(stats.totalSavedWater / 250);
  const mealsWastedCount = Math.round(stats.totalWastedWater / 250);

  const chartData = useMemo(() => {
    if (filteredRecords.length === 0) return [];
    const groups: { [key: string]: any } = {};
    filteredRecords.forEach(r => { 
      const date = new Date(r.date).toLocaleDateString('en-IN', { day: '2-digit', month: 'short' });
      if (!groups[date]) {
        groups[date] = { date, savedWater: r.savedWater, wastedWater: r.wastedWater, savedMoney: r.savedMoney, wastedMoney: r.wastedMoney };
      } else {
        groups[date].savedWater += r.savedWater;
        groups[date].wastedWater += r.wastedWater;
        groups[date].savedMoney += r.savedMoney;
        groups[date].wastedMoney += r.wastedMoney;
      }
    });
    return Object.values(groups).slice(-15);
  }, [filteredRecords]);

  return (
    <div className="space-y-12 animate-in fade-in duration-500 pb-20">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-5xl font-black mb-2 tracking-tighter">Impact Tracker</h1>
          <p className="text-slate-500 dark:text-slate-400">Ecological ripple effects of your kitchen choices.</p>
        </div>
        <div className="flex bg-slate-100 dark:bg-slate-800/50 p-1 rounded-2xl w-fit">
          {['week', 'month', 'year'].map((r) => (
            <button
              key={r}
              onClick={() => setRange(r as any)}
              className={`px-6 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${
                range === r ? 'bg-primary text-background-dark shadow-md' : 'text-slate-500 hover:text-primary'
              }`}
            >
              {r}
            </button>
          ))}
        </div>
      </header>

      {/* India Contrast Split Screen Visual */}
      <section className="relative w-full rounded-[48px] overflow-hidden bg-slate-900 border border-slate-800 shadow-2xl h-[500px] flex flex-col md:flex-row group">
        <div className="relative flex-1 overflow-hidden h-full">
          <img src="https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=1200" className="w-full h-full object-cover opacity-40 transition-transform duration-[3000ms] group-hover:scale-110 grayscale" alt="Waste" />
          <div className="absolute inset-0 bg-gradient-to-t from-background-dark via-transparent to-transparent"></div>
          <div className="absolute bottom-12 left-12 max-w-xs z-10">
            <span className="text-accent-red font-black uppercase tracking-[0.2em] text-[10px] bg-accent-red/10 px-3 py-1 rounded-full mb-4 inline-block">Reality of Plenty</span>
            <h3 className="text-6xl font-black mt-2 leading-none text-white"><AnimatedNumber value={mealsWastedCount} /></h3>
            <p className="text-slate-300 text-xl font-bold mt-1">Meals Discarded</p>
            <p className="text-slate-500 text-sm mt-4 leading-relaxed">Resources lost to landfills and decay, representing vital agricultural labor wasted.</p>
          </div>
        </div>
        
        <div className="hidden md:flex w-16 h-full items-center justify-center bg-slate-800 border-x border-slate-700 z-10 relative">
          <div className="w-px h-full bg-slate-700 absolute"></div>
          <span className="material-icons-outlined text-primary bg-background-dark rounded-full p-2 z-20">contrast</span>
        </div>

        <div className="relative flex-1 overflow-hidden h-full">
          <img src="https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&q=80&w=1200" className="w-full h-full object-cover opacity-40 transition-transform duration-[3000ms] group-hover:scale-110" alt="Scarcity" />
          <div className="absolute inset-0 bg-gradient-to-t from-background-dark via-transparent to-transparent"></div>
          <div className="absolute bottom-12 left-12 max-w-xs z-10">
            <span className="text-primary font-black uppercase tracking-[0.2em] text-[10px] bg-primary/10 px-3 py-1 rounded-full mb-4 inline-block">Reality of Scarcity</span>
            <h3 className="text-6xl font-black mt-2 leading-none text-primary"><AnimatedNumber value={mealsSavedCount} /></h3>
            <p className="text-slate-300 text-xl font-bold mt-1">Meals Honored</p>
            <p className="text-slate-500 text-sm mt-4 leading-relaxed">Nourishment preserved through your mindful consumption and timely rescues.</p>
          </div>
        </div>
      </section>

      {/* Impact Metric Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Water Saved', value: stats.totalSavedWater, suffix: "L", color: 'text-primary', icon: 'water_drop' },
          { label: 'Water Lost', value: stats.totalWastedWater, suffix: "L", color: 'text-accent-red', icon: 'water_drop' },
          { label: 'Money Saved', value: stats.totalSavedMoney, prefix: "₹", color: 'text-primary', icon: 'payments' },
          { label: 'Money Lost', value: stats.totalWastedMoney, prefix: "₹", color: 'text-accent-red', icon: 'payments' },
        ].map((stat, i) => (
          <div key={i} className="bg-white dark:bg-card-dark p-8 rounded-[40px] border border-slate-200 dark:border-slate-800 shadow-xl transition-all hover:-translate-y-1 hover:border-primary/20">
            <div className={`${stat.color} mb-4 flex items-center gap-2 opacity-70`}>
              <span className="material-icons-outlined text-[14px]">{stat.icon}</span>
              <span className="font-black text-[9px] uppercase tracking-widest">{stat.label}</span>
            </div>
            <div className="text-4xl font-black tracking-tighter text-slate-900 dark:text-white">
              {stat.prefix}<AnimatedNumber value={stat.value} suffix={stat.suffix} />
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white dark:bg-card-dark p-10 rounded-[48px] border border-slate-200 dark:border-slate-800 shadow-xl">
          <h3 className="text-lg font-bold mb-8 flex items-center gap-2">
            <span className="material-icons-outlined text-primary">analytics</span>
            Water Trend (L)
          </h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorSaved" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#4ade80" stopOpacity={0.1}/><stop offset="95%" stopColor="#4ade80" stopOpacity={0}/></linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#88888811" />
                <XAxis dataKey="date" stroke="#888" fontSize={10} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ borderRadius: '16px', border: 'none', backgroundColor: '#1a2e22', color: '#fff' }} />
                <Area type="monotone" dataKey="savedWater" stroke="#4ade80" fill="url(#colorSaved)" strokeWidth={3} name="Saved" />
                <Area type="monotone" dataKey="wastedWater" stroke="#ef4444" fill="transparent" strokeWidth={2} name="Lost" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white dark:bg-card-dark p-10 rounded-[48px] border border-slate-200 dark:border-slate-800 shadow-xl">
          <h3 className="text-lg font-bold mb-8 flex items-center gap-2">
            <span className="material-icons-outlined text-primary">savings</span>
            Cash Flow (₹)
          </h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#88888811" />
                <XAxis dataKey="date" stroke="#888" fontSize={10} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ borderRadius: '16px', border: 'none', backgroundColor: '#1a2e22', color: '#fff' }} />
                <Bar dataKey="savedMoney" fill="#4ade80" radius={[6, 6, 0, 0]} name="Saved" />
                <Bar dataKey="wastedMoney" fill="#ef4444" radius={[6, 6, 0, 0]} name="Wasted" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ImpactDashboard;
