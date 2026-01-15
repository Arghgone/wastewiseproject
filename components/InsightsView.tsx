
import React from 'react';
import { WastePattern } from '../types';

const PATTERNS: WastePattern[] = [
  { 
    id: '1', 
    title: 'Overbuying', 
    description: 'You tend to purchase bulk quantities of perishables because they "feel" cheaper, but discard 20% before use.', 
    icon: 'shopping_basket', 
    color: 'text-blue-400', 
    advice: 'Try the "Single Portion" challenge for a week. Buy only what you need for exactly 3 days.' 
  },
  { 
    id: '2', 
    title: 'Attention Shift', 
    description: 'Fresh ingredients are bought with intent, but weekday fatigue leads to ordering takeout instead of cooking.', 
    icon: 'delivery_dining', 
    color: 'text-orange-400', 
    advice: 'Move your "Rescue Mission" items to the eye-level shelf in the fridge to keep intent visible.' 
  },
  { 
    id: '3', 
    title: 'Emotional Cooking', 
    description: 'Cooking extra "just in case" guests arrive or out of hospitality guilt, leading to soggy leftovers.', 
    icon: 'favorite', 
    color: 'text-pink-400', 
    advice: 'Measure your rice and lentils precisely. Use standardized cups to break the habit of "hand-guestimating".' 
  },
  { 
    id: '4', 
    title: 'Operational Fear', 
    description: 'Overbuying staples like milk or tomatoes out of fear of running out, leading to compounding waste cycles.', 
    icon: 'warning', 
    color: 'text-yellow-400', 
    advice: 'Keep a small "Emergency Dry Stash" (Milk powder, Tomato puree) to soothe the fear of empty shelves.' 
  }
];

const InsightsView: React.FC = () => {
  return (
    <div className="space-y-16 animate-in fade-in slide-in-from-bottom-4 duration-500">
       <header>
        <h1 className="text-5xl font-black mb-4 tracking-tighter">Waste Fingerprint</h1>
        <p className="text-slate-500 dark:text-slate-400 text-lg">Learn WHY you waste food so you can change habits.</p>
      </header>

      <section className="bg-white dark:bg-card-dark border border-slate-200 dark:border-slate-800 rounded-[56px] p-12 shadow-xl">
        <h3 className="text-2xl font-black mb-10 flex items-center gap-3">
          <span className="material-icons-outlined text-primary">timeline</span>
          Waste History Timeline
        </h3>
        <div className="relative">
          <div className="absolute left-4 top-0 bottom-0 w-1 bg-slate-100 dark:bg-slate-800 rounded-full"></div>
          <div className="space-y-8 relative">
            {[
              { day: 'Friday', item: 'Milk (500ml)', reason: 'Attention Shift', color: 'bg-orange-400' },
              { day: 'Wednesday', item: 'Tomatoes (200g)', reason: 'Overbuying', color: 'bg-blue-400' },
              { day: 'Monday', item: 'Coriander', reason: 'Operational Fear', color: 'bg-yellow-400' },
            ].map((event, i) => (
              <div key={i} className="flex items-center gap-10 pl-2">
                <div className={`w-5 h-5 rounded-full z-10 border-4 border-white dark:border-card-dark ${event.color}`}></div>
                <div className="flex-1 bg-slate-50 dark:bg-white/5 rounded-3xl p-6 flex justify-between items-center">
                  <div>
                    <p className="font-black text-lg">{event.item}</p>
                    <p className="text-xs text-slate-500 font-bold uppercase tracking-widest">{event.day}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-black opacity-80">{event.reason}</p>
                    <p className="text-[10px] text-slate-400 uppercase tracking-tighter">Impact Logged</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {PATTERNS.map(p => (
          <div key={p.id} className="bg-white dark:bg-card-dark border border-slate-200 dark:border-slate-800 p-10 rounded-[48px] hover:border-primary/30 transition-all flex flex-col group shadow-xl">
            <div className={`p-5 rounded-3xl bg-slate-100 dark:bg-white/5 w-fit mb-8 ${p.color}`}>
              <span className="material-icons-outlined text-4xl">{p.icon}</span>
            </div>
            <h3 className="text-2xl font-black mb-4 tracking-tight">{p.title}</h3>
            <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed mb-8 flex-grow">{p.description}</p>
            <div className="pt-8 border-t border-slate-100 dark:border-slate-800">
               <span className="text-[10px] font-black uppercase tracking-[0.2em] text-primary">Habit Breaker</span>
               <p className="text-sm text-slate-800 dark:text-slate-200 mt-2 font-bold leading-relaxed italic">"{p.advice}"</p>
            </div>
          </div>
        ))}
      </div>

      <section className="bg-primary/5 border border-primary/20 rounded-[56px] p-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl font-black mb-6 leading-tight">Comparison with Similar Households</h2>
            <p className="text-slate-600 dark:text-slate-400 text-xl leading-relaxed">
              Your "Urban Family" peers save <strong>12% more water</strong> on average. Most of their success comes from better tomato storage techniques.
            </p>
          </div>
          <div className="flex flex-col gap-6">
            <div className="space-y-2">
              <div className="flex justify-between font-black uppercase tracking-widest text-[10px] text-slate-500">
                <span>Your Efficiency</span>
                <span>72%</span>
              </div>
              <div className="h-4 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
                <div className="h-full bg-accent-orange rounded-full" style={{ width: '72%' }}></div>
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between font-black uppercase tracking-widest text-[10px] text-slate-500">
                <span>Peer Average</span>
                <span>84%</span>
              </div>
              <div className="h-4 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
                <div className="h-full bg-primary rounded-full" style={{ width: '84%' }}></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="text-center py-10">
        <p className="text-slate-500 font-bold uppercase tracking-[0.4em] mb-4">Key Insight</p>
        <h2 className="text-5xl font-black tracking-tighter text-primary">"Most waste begins on purchase day."</h2>
        <p className="text-slate-500 mt-6 text-lg max-w-2xl mx-auto">Smarter buying leads to effortless saving. Review your patterns before your next grocery run.</p>
      </div>
    </div>
  );
};

export default InsightsView;
