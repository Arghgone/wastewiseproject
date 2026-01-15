
import React from 'react';
import { UserProfile } from '../types';

interface ProfileModalProps {
  onClose: () => void;
  userProfile: UserProfile | null;
  onProfileUpdate: (p: UserProfile) => void;
}

const ProfileModal: React.FC<ProfileModalProps> = ({ onClose, userProfile, onProfileUpdate }) => {
  return (
    <div className="fixed inset-0 z-[150] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-background-dark/90 backdrop-blur-xl" onClick={onClose} />
      <div className="relative bg-white dark:bg-card-dark w-full max-w-md rounded-[48px] overflow-hidden shadow-2xl border border-slate-200 dark:border-slate-800 animate-in fade-in zoom-in-95 duration-300">
        <div className="p-10 text-center">
          <header className="flex justify-between items-start mb-8 text-left">
            <div>
              <h2 className="text-4xl font-black tracking-tighter text-slate-900 dark:text-white">
                {userProfile?.name ? `Namaste, ${userProfile.name}` : 'Profile'}
              </h2>
              <p className="text-slate-500 uppercase text-[10px] font-black tracking-[0.2em] mt-2">Your Identity</p>
            </div>
            <button onClick={onClose} className="p-4 bg-slate-100 dark:bg-slate-800 rounded-full text-slate-400">
              <span className="material-icons-outlined">close</span>
            </button>
          </header>

          <div className="space-y-8">
            <div className="flex flex-col items-center gap-6">
              <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-primary shadow-2xl ring-4 ring-primary/20">
                <img
                  src={userProfile?.avatar === 'anonymous' ? 'https://api.dicebear.com/7.x/bottts/svg?seed=anon' : (userProfile?.avatar === 'male' ? 'https://api.dicebear.com/7.x/thumbs/svg?seed=dog&backgroundColor=ffffff&shapeColor=87CEEB' : 'https://api.dicebear.com/7.x/thumbs/svg?seed=cat&backgroundColor=ffffff&shapeColor=FFB6C1')}
                  className="w-full h-full object-cover"
                  alt="Current Avatar"
                />
              </div>

              <div className="w-full text-left">
                <label className="block text-[10px] font-black mb-2 uppercase tracking-widest text-slate-400">Display Name</label>
                <input
                  type="text"
                  value={userProfile?.name || ''}
                  onChange={(e) => userProfile && onProfileUpdate({ ...userProfile, name: e.target.value, isAnonymous: false })}
                  className="w-full bg-slate-50 dark:bg-slate-900 border-none rounded-2xl p-4 font-bold shadow-inner dark:text-white focus:ring-primary"
                  placeholder="E.g. Chef Sanjay"
                />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3">
              {(['male', 'female', 'anonymous'] as const).map(type => (
                <button
                  key={type}
                  onClick={() => userProfile && onProfileUpdate({ ...userProfile, avatar: type, isAnonymous: type === 'anonymous' })}
                  className={`p-4 rounded-3xl border-2 transition-all flex flex-col items-center gap-2 ${userProfile?.avatar === type ? 'border-primary bg-primary/10 text-primary' : 'border-slate-100 dark:border-slate-800 text-slate-400'}`}
                >
                  <div className="w-8 h-8 rounded-full overflow-hidden">
                    <img
                      src={type === 'anonymous' ? 'https://api.dicebear.com/7.x/bottts/svg?seed=anon' : (type === 'male' ? 'https://api.dicebear.com/7.x/thumbs/svg?seed=dog&backgroundColor=ffffff&shapeColor=87CEEB' : 'https://api.dicebear.com/7.x/thumbs/svg?seed=cat&backgroundColor=ffffff&shapeColor=FFB6C1')}
                      className="w-full h-full object-cover"
                      alt={type}
                    />
                  </div>
                  <span className="text-[10px] font-black uppercase tracking-widest">{type}</span>
                </button>
              ))}
            </div>

            <button
              onClick={onClose}
              className="w-full py-5 bg-primary text-background-dark font-black rounded-3xl shadow-xl shadow-primary/20 hover:scale-[1.02] active:scale-[0.98] transition-all"
            >
              Confirm Changes
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileModal;
