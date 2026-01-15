
import React, { useState, useRef, useEffect } from 'react';
import { getChatbotResponse } from '../services/geminiService';
import { UserProfile } from '../types';

interface Message {
  role: 'user' | 'model';
  text: string;
  followUps?: string[];
}

interface ChatbotOverlayProps {
  userProfile?: UserProfile | null;
  externalPrompt?: string | null;
  onHandled?: () => void;
}

const ChatbotOverlay: React.FC<ChatbotOverlayProps> = ({ userProfile, externalPrompt, onHandled }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { 
      role: 'model', 
      text: `Namaste${userProfile?.name ? `, ${userProfile.name}` : ''}! I am WasteWise AI. How can I help you reduce food waste today?`, 
      followUps: ["Storing ginger in monsoon", "Leftover rice recipes", "Water cost of milk"] 
    }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, loading]);

  useEffect(() => {
    if (externalPrompt) {
      setIsOpen(true);
      handleSend(externalPrompt);
      if (onHandled) onHandled();
    }
  }, [externalPrompt]);

  const handleSend = async (text: string) => {
    if (!text.trim() || loading) return;

    const userMessage: Message = { role: 'user', text };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setLoading(true);

    try {
      const history = messages.map(m => ({ role: m.role, text: m.text }));
      const result = await getChatbotResponse(text, history);
      setMessages(prev => [...prev, { role: 'model', text: result.answer, followUps: result.followUps }]);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={`fixed bottom-24 md:bottom-6 right-6 z-[200] flex flex-col items-end pointer-events-none transition-all duration-300`}>
      {isOpen && (
        <div className="w-[calc(100vw-3rem)] sm:w-96 h-[500px] mb-4 bg-white dark:bg-card-dark rounded-[32px] border border-slate-200 dark:border-slate-800 shadow-2xl flex flex-col overflow-hidden animate-in slide-in-from-bottom-4 fade-in duration-300 pointer-events-auto">
          {/* Header */}
          <div className="p-6 bg-primary text-background-dark flex items-center justify-between shrink-0">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                <span className="material-icons-outlined text-sm">auto_awesome</span>
              </div>
              <div>
                <h3 className="font-black text-sm tracking-tight">WasteWise AI</h3>
                <p className="text-[10px] font-bold opacity-70">Always Helping</p>
              </div>
            </div>
            <button onClick={() => setIsOpen(false)} className="hover:rotate-90 transition-transform p-2">
              <span className="material-icons-outlined">close</span>
            </button>
          </div>

          {/* Messages */}
          <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar bg-slate-50/50 dark:bg-background-dark/30">
            {messages.map((msg, i) => (
              <div key={i} className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}>
                <div className={`max-w-[85%] p-4 rounded-[24px] text-sm leading-relaxed ${
                  msg.role === 'user' 
                    ? 'bg-primary text-background-dark font-bold rounded-tr-none' 
                    : 'bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 shadow-sm border border-slate-100 dark:border-slate-700 rounded-tl-none'
                }`}>
                  {msg.text}
                </div>
                {msg.role === 'model' && msg.followUps && msg.followUps.length > 0 && (
                  <div className="flex flex-wrap gap-2 mt-3">
                    {msg.followUps.map((f, fi) => (
                      <button 
                        key={fi} 
                        onClick={() => handleSend(f)}
                        className="text-[10px] font-black uppercase tracking-wider text-primary border border-primary/30 px-3 py-1.5 rounded-full hover:bg-primary/10 transition-colors bg-white dark:bg-slate-900"
                      >
                        {f}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}
            {loading && (
              <div className="flex items-start gap-2">
                <div className="bg-slate-200 dark:bg-slate-800 p-4 rounded-[24px] rounded-tl-none">
                  <div className="flex gap-1">
                    <div className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce"></div>
                    <div className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                    <div className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Input */}
          <form 
            onSubmit={(e) => { e.preventDefault(); handleSend(input); }}
            className="p-4 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800 flex gap-2 shrink-0"
          >
            <input 
              type="text" 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask anything about food waste..."
              className="flex-1 bg-slate-100 dark:bg-slate-800 border-none rounded-full px-4 py-2 text-sm font-medium focus:ring-primary"
            />
            <button 
              type="submit"
              disabled={loading || !input.trim()}
              className="w-10 h-10 bg-primary text-background-dark rounded-full flex items-center justify-center transition-transform hover:scale-105 active:scale-95 disabled:opacity-50"
            >
              <span className="material-icons-outlined text-sm">send</span>
            </button>
          </form>
        </div>
      )}

      {/* Toggle Button */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-16 h-16 bg-primary text-background-dark rounded-full shadow-2xl flex items-center justify-center transition-all hover:scale-110 active:scale-95 pointer-events-auto group"
      >
        <span className={`material-icons-outlined text-3xl transition-transform duration-300 ${isOpen ? 'rotate-90' : ''}`}>
          {isOpen ? 'close' : 'chat'}
        </span>
      </button>
    </div>
  );
};

export default ChatbotOverlay;
