
import React, { useState } from 'react';
import { UserProfile } from '../types';

interface OnboardingModalProps {
  onComplete: (profile: UserProfile) => void;
}

const STEPS = [
  {
    title: "Food waste is a resource crisis.",
    desc: "Every item thrown away is lost water, labor, and ecological effort. WasteWise helps you honor these resources.",
    icon: "eco",
    img: "https://images.unsplash.com/photo-1542838132-92c53300491e?w=800"
  },
  {
    title: "Rescue missions, not just lists.",
    desc: "Our AI prioritizes items nearing expiry, giving you smart recipes and conservation tips to prevent loss.",
    icon: "auto_awesome",
    img: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800"
  },
  {
    title: "See your ripple effect.",
    desc: "Track the water and money you save through mindful consumption. Your small changes heal the planet.",
    icon: "water_drop",
    img: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=800"
  }
];

const OnboardingModal: React.FC<OnboardingModalProps> = ({ onComplete }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [profileChoice, setProfileChoice] = useState<UserProfile>({
    name: '',
    avatar: 'anonymous',
    isAnonymous: true
  });

  const next = () => {
    if (currentStep < 3) setCurrentStep(s => s + 1);
    else onComplete(profileChoice);
  };

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-background-dark/95 backdrop-blur-2xl" />
      <div className="relative w-full max-w-4xl bg-white dark:bg-card-dark rounded-[56px] overflow-hidden shadow-2xl border border-slate-200 dark:border-slate-800 flex flex-col md:flex-row min-h-[500px] md:h-[600px] animate-in fade-in zoom-in-95 duration-500">
        <div className="md:w-1/2 h-40 md:h-full relative overflow-hidden bg-slate-100 dark:bg-slate-900">
          <img
            src={currentStep < 3 ? STEPS[currentStep].img : "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=800"}
            className="w-full h-full object-cover transition-transform duration-1000 scale-105"
            alt="Onboarding"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background-dark/80 md:from-transparent to-transparent" />
        </div>
        <div className="flex-1 p-8 md:p-16 flex flex-col justify-center">
          {currentStep < 3 ? (
            <>
              <div className="w-12 h-12 md:w-16 md:h-16 bg-primary rounded-2xl md:rounded-3xl flex items-center justify-center mb-6 md:mb-10 text-background-dark shadow-2xl">
                <span className="material-icons-outlined text-2xl md:text-3xl">{STEPS[currentStep].icon}</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-black mb-4 md:mb-6 tracking-tighter leading-tight text-slate-900 dark:text-white">
                {STEPS[currentStep].title}
              </h2>
              <p className="text-slate-500 dark:text-slate-400 text-base md:text-lg leading-relaxed mb-8 md:mb-12">
                {STEPS[currentStep].desc}
              </p>
            </>
          ) : (
            <div className="animate-in fade-in slide-in-from-right-4 duration-500">
              <h2 className="text-3xl md:text-4xl font-black mb-4 md:mb-6 tracking-tighter leading-tight text-slate-900 dark:text-white">
                Choose Identity
              </h2>
              <p className="text-slate-500 mb-6 md:mb-8 font-bold uppercase tracking-widest text-[10px]">A VMuff Initiative</p>
              <div className="space-y-4">
                <div className="flex gap-2 md:gap-4">
                  {(['male', 'female', 'anonymous'] as const).map(type => (
                    <button
                      key={type}
                      onClick={() => setProfileChoice({ ...profileChoice, avatar: type, isAnonymous: type === 'anonymous' })}
                      className={`flex-1 p-3 md:p-4 rounded-2xl md:rounded-3xl border-2 transition-all flex flex-col items-center gap-2 ${profileChoice.avatar === type ? 'border-primary bg-primary/10 shadow-lg scale-105' : 'border-slate-100 dark:border-slate-800 opacity-60'}`}
                    >
                      <div className="w-10 h-10 md:w-12 md:h-12 rounded-full overflow-hidden border-2 border-slate-200">
                        <img
                          src={type === 'anonymous' ? 'https://api.dicebear.com/7.x/bottts/svg?seed=anon' : (type === 'male' ? 'https://api.dicebear.com/7.x/thumbs/svg?seed=dog&backgroundColor=ffffff&shapeColor=87CEEB' : 'https://api.dicebear.com/7.x/thumbs/svg?seed=cat&backgroundColor=ffffff&shapeColor=FFB6C1')}
                          className="w-full h-full object-cover"
                          alt={type}
                        />
                      </div>
                      <span className="text-[8px] md:text-[10px] font-black uppercase tracking-tighter text-slate-600 dark:text-slate-300">{type}</span>
                    </button>
                  ))}
                </div>
                {profileChoice.avatar !== 'anonymous' && (
                  <input
                    type="text"
                    placeholder="Enter Your Name"
                    value={profileChoice.name}
                    onChange={(e) => setProfileChoice({ ...profileChoice, name: e.target.value })}
                    className="w-full px-5 py-3 md:px-6 md:py-4 rounded-2xl bg-slate-50 dark:bg-slate-900 border-none text-sm font-bold shadow-inner text-slate-900 dark:text-white focus:ring-primary transition-all"
                  />
                )}
              </div>
            </div>
          )}

          <div className="mt-8 md:mt-12 flex items-center justify-between">
            <div className="flex gap-1.5 md:gap-2">
              {[0, 1, 2, 3].map((_, i) => (
                <div key={i} className={`h-1.5 md:h-2 rounded-full transition-all ${i === currentStep ? 'w-6 md:w-8 bg-primary' : 'w-1.5 md:w-2 bg-slate-200 dark:bg-slate-800'}`} />
              ))}
            </div>
            <button
              onClick={next}
              disabled={currentStep === 3 && profileChoice.avatar !== 'anonymous' && !profileChoice.name}
              className="bg-primary text-background-dark font-black px-6 py-4 md:px-10 md:py-5 rounded-2xl md:rounded-3xl hover:bg-green-400 transition-all flex items-center gap-2 group shadow-xl disabled:opacity-50 text-sm md:text-base"
            >
              {currentStep === 3 ? "Launch App" : "Next"}
              <span className="material-icons-outlined group-hover:translate-x-1 transition-transform text-lg">arrow_forward</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OnboardingModal;
