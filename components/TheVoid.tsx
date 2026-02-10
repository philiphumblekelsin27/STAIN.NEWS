
import React, { useState } from 'react';

const TheVoid: React.FC = () => {
  const [transmitting, setTransmitting] = useState(false);
  const [intel, setIntel] = useState('');
  const [encryptedDisplay, setEncryptedDisplay] = useState('');

  const handleIntelChange = (val: string) => {
    setIntel(val);
    // Visual encryption effect: replace real text with random hex-like chars
    const hex = 'ABCDEF0123456789!@#$%^&*';
    let display = '';
    for (let i = 0; i < val.length; i++) {
      display += hex[Math.floor(Math.random() * hex.length)];
    }
    setEncryptedDisplay(display);
  };

  const handleTransmit = (e: React.FormEvent) => {
    e.preventDefault();
    setTransmitting(true);
    setTimeout(() => {
      setTransmitting(false);
      setIntel('');
      setEncryptedDisplay('');
      alert('THE VOID HAS CONSUMED YOUR DATA. SANITIZATION COMPLETE.');
    }, 5000);
  };

  return (
    <section className="bg-black border-4 border-double border-[#FF0000]/40 p-10 md:p-16 relative overflow-hidden">
      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-16">
        <div>
          <h3 className="font-bebas text-6xl text-[#FF0000] leading-none mb-6">THE_VOID</h3>
          <p className="text-[#00FF41] font-mono text-sm leading-relaxed mb-8">
            Zero-Knowledge submission portal. Real-time encryption active.
            Every keystroke is sanitized and distributed.
          </p>
          <div className="grid grid-cols-2 gap-4 text-[9px] font-mono text-[#00FF41]/40 uppercase">
             <div className="border border-[#00FF41]/20 p-2">ZKP_TUNNEL: [STABLE]</div>
             <div className="border border-[#00FF41]/20 p-2">KEY_ROTATION: 10s</div>
          </div>
        </div>

        <div>
          {transmitting ? (
            <div className="h-full flex flex-col items-center justify-center space-y-4 py-20">
              <div className="text-4xl text-[#FF0000] animate-pulse font-bebas">TRANSMITTING...</div>
              <div className="w-full bg-zinc-900 h-1">
                 <div className="bg-[#FF0000] h-full animate-progress"></div>
              </div>
            </div>
          ) : (
            <form onSubmit={handleTransmit} className="space-y-6">
              <div className="space-y-1">
                 <label className="text-[10px] font-mono text-gray-500 uppercase tracking-widest">SUBMISSION_SUBJECT</label>
                 <input className="w-full bg-transparent border-b border-[#00FF41]/30 p-2 text-white outline-none focus:border-[#FF0000] transition-colors" placeholder="TARGET_ENTITY_ID"/>
              </div>
              <div className="space-y-1 relative">
                 <label className="text-[10px] font-mono text-gray-500 uppercase tracking-widest">RAW_INTEL (AUTO_ENCRYPT)</label>
                 <textarea 
                    rows={4} 
                    value={intel}
                    onChange={e => handleIntelChange(e.target.value)}
                    className="w-full bg-zinc-950 border border-[#00FF41]/20 p-4 text-transparent caret-[#FF0000] outline-none focus:border-[#FF0000] transition-colors font-mono text-xs z-10 relative" 
                    placeholder="ENTER SECRETS..."
                  />
                  <div className="absolute top-8 left-4 right-4 bottom-4 pointer-events-none text-red-600/60 break-words font-mono text-xs z-0">
                    {encryptedDisplay}
                  </div>
              </div>
              <button className="w-full py-4 bg-[#FF0000] text-black font-black uppercase tracking-[0.3em] hover:bg-white hover:text-black transition-all">
                DROP_INTO_VOID
              </button>
            </form>
          )}
        </div>
      </div>
      <style>{`
        @keyframes progress {
          0% { width: 0; }
          100% { width: 100%; }
        }
        .animate-progress { animation: progress 5s linear; }
      `}</style>
    </section>
  );
};

export default TheVoid;
