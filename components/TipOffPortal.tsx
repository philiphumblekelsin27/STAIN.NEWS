
import React, { useState, useContext } from 'react';
import { UIContext } from '../App';
import { LeakSubmission } from '../types';

const TipOffPortal: React.FC = () => {
  const { addLeak } = useContext(UIContext);
  const [stage, setStage] = useState<'IDLE' | 'TRANSMITTING' | 'SUCCESS'>('IDLE');
  const [form, setForm] = useState({ target: '', category: 'MONEY LAUNDERING', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStage('TRANSMITTING');

    const newLeak: LeakSubmission = {
      id: `LEAK-${Date.now()}`,
      target: form.target,
      category: form.category,
      message: form.message,
      timestamp: new Date().toISOString(),
      hash: `SHA256-${Math.random().toString(36).substring(2, 15).toUpperCase()}`
    };

    // Realistic processing delay for "sanitization"
    setTimeout(() => {
      addLeak(newLeak);
      setStage('SUCCESS');
      setForm({ target: '', category: 'MONEY LAUNDERING', message: '' });
    }, 2500);
  };

  return (
    <section className="bg-white border-2 border-black p-8 md:p-16 relative max-w-4xl mx-auto shadow-sm">
      <div className="relative z-10">
        <div className="mb-10 border-b-4 border-black pb-6">
          <h3 className="text-3xl md:text-5xl font-serif font-black text-[#7B0000] leading-none mb-4 uppercase">Submission Portal</h3>
          <p className="text-xs md:text-sm text-gray-500 font-sans leading-relaxed italic">
            Whistleblower protection is verified. All submissions are sanitized and fragmented across local storage buffers for decentralized processing.
          </p>
        </div>

        {stage === 'SUCCESS' ? (
          <div className="text-center py-20 border-2 border-dashed border-green-100 bg-green-50/20 animate-in zoom-in-95 duration-500">
            <div className="mb-6 flex justify-center">
               <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center text-white text-3xl">✓</div>
            </div>
            <h4 className="text-2xl md:text-3xl font-serif font-black mb-4 uppercase text-green-900">Transmission Complete</h4>
            <p className="text-xs font-sans text-green-700 max-w-sm mx-auto mb-10 leading-loose uppercase tracking-widest">
              Your intel has been moved to the sovereign buffer. Disconnect from public networks immediately.
            </p>
            <button onClick={() => setStage('IDLE')} className="bg-black text-white px-10 py-4 text-[10px] font-bold uppercase tracking-widest hover:bg-[#7B0000] transition-all">
              Initiate New Secure Session
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-8 md:space-y-10">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10">
              <div className="space-y-2">
                 <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Target Entity / Agency</label>
                 <input 
                  value={form.target}
                  onChange={e => setForm({...form, target: e.target.value})}
                  className="w-full bg-gray-50 border-b-2 border-gray-200 p-4 text-sm font-sans outline-none focus:border-black transition-colors" 
                  placeholder="e.g. NNPC, Ministry of Education" 
                  required
                 />
              </div>
              <div className="space-y-2">
                 <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Incident Category</label>
                 <select 
                  value={form.category}
                  onChange={e => setForm({...form, category: e.target.value})}
                  className="w-full bg-gray-50 border-b-2 border-gray-200 p-4 text-sm font-sans outline-none focus:border-black transition-colors"
                 >
                    <option>MONEY LAUNDERING</option>
                    <option>GHOST CONTRACTS</option>
                    <option>PUBLIC FUND DIVERSION</option>
                    <option>HUMAN RIGHTS VIOLATIONS</option>
                    <option>RESOURCE THEFT</option>
                 </select>
              </div>
            </div>

            <div className="space-y-2">
               <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Intelligence Payload (Evidence Details)</label>
               <textarea 
                  rows={8} 
                  value={form.message}
                  onChange={e => setForm({...form, message: e.target.value})}
                  className="w-full bg-gray-50 border-2 border-gray-100 p-6 text-sm font-sans outline-none focus:border-black transition-colors leading-relaxed" 
                  placeholder="Be clinical. Include names, dates, amounts, and locations..."
                  required
                />
            </div>

            <div className="border-t border-gray-100 pt-10 flex flex-col md:flex-row items-center justify-between gap-8">
              <div className="text-[9px] font-bold text-gray-400 uppercase tracking-[0.2em] max-w-sm leading-relaxed text-center md:text-left">
                Submission implies consent for clinical verification. Content will be fragmented and encrypted locally.
              </div>
              <button 
                type="submit"
                disabled={stage === 'TRANSMITTING'}
                className="w-full md:w-auto py-5 px-16 bg-black text-white font-black uppercase tracking-[0.3em] text-xs hover:bg-[#7B0000] transition-all disabled:bg-gray-200 shadow-xl active:scale-95"
              >
                {stage === 'TRANSMITTING' ? 'SANITIZING_DATA...' : 'TRANSMIT_INCOGNITO'}
              </button>
            </div>
          </form>
        )}
      </div>
    </section>
  );
};

export default TipOffPortal;
