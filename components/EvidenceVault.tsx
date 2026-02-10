
import React, { useState, useEffect } from 'react';

const EvidenceVault: React.FC<{ fullWidth?: boolean }> = ({ fullWidth }) => {
  const [loadingStates, setLoadingStates] = useState<Record<string, number>>({});

  const items = [
    { name: 'CONTRACT_SIGNATURES.RAW', type: 'PHOTO', hash: '0xDE...AD', description: 'Verified ink signatures for Abuja ghost projects.' },
    { name: 'ACCOUNT_LEDGER_UAE.DAT', type: 'DATA', hash: '0xBE...EF', description: 'Encrypted transfer logs to shell accounts.' },
  ];

  const handleDownload = (hash: string) => {
    if (loadingStates[hash] !== undefined) return;

    setLoadingStates(prev => ({ ...prev, [hash]: 0 }));
    
    // Simulated progressive retrieval
    const duration = 2500;
    const interval = 50;
    const steps = duration / interval;
    let currentStep = 0;

    const timer = setInterval(() => {
      currentStep++;
      const progress = Math.min(Math.round((currentStep / steps) * 100), 100);
      
      setLoadingStates(prev => ({ ...prev, [hash]: progress }));

      if (progress >= 100) {
        clearInterval(timer);
        setTimeout(() => {
          setLoadingStates(prev => {
            const newState = { ...prev };
            delete newState[hash];
            return newState;
          });
          alert(`FILE_RETRIEVAL_COMPLETE: ${hash}\nData integrity verified via decentralized hash.`);
        }, 3000);
      }
    }, interval);
  };

  return (
    <div className={`border border-[#00FF41]/20 bg-black p-6 ${fullWidth ? 'min-h-screen' : ''} font-mono`}>
      <div className="flex justify-between items-end mb-8 border-b border-[#00FF41]/20 pb-4">
        <div>
          <h3 className="font-serif text-5xl text-white tracking-tighter uppercase font-black">UNCENSORABLE_VAULT</h3>
          <p className="text-[10px] text-[#00FF41]/60 mt-1 uppercase tracking-widest">Immutability Guaranteed By Distributed Ledger Technology</p>
        </div>
        <div className="text-right">
          <span className="text-[9px] block text-[#FF0000] font-bold">STATUS: PROTECTED</span>
          <span className="text-[9px] block text-[#00FF41]/40">TOTAL_RECORDS: 12,094</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {items.map((item, i) => {
          const progress = loadingStates[item.hash];
          const isLoading = progress !== undefined;
          
          return (
            <div key={i} className={`border border-zinc-900 bg-zinc-950 p-6 relative overflow-hidden group transition-all ${isLoading ? 'border-red-600/50' : ''}`}>
              <div className="absolute top-0 right-0 p-2 text-[8px] bg-red-600 text-white font-bold z-10">SENSITIVE</div>
              
              {item.type === 'PHOTO' && (
                <div className="mb-4 bg-gray-900 h-40 flex items-center justify-center overflow-hidden grayscale relative">
                   <div className="absolute inset-0 bg-red-900/10 mix-blend-overlay"></div>
                   <img src="https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?q=80&w=600" className="object-cover w-full h-full opacity-40 group-hover:opacity-60 transition-opacity duration-700" alt="evidence"/>
                   {isLoading && (
                     <div className="absolute inset-0 flex items-center justify-center bg-black/60 backdrop-blur-sm">
                        <div className="text-[#00FF41] text-[10px] font-bold tracking-[0.2em] animate-pulse">
                          DECRYPTING_STREAM... {progress}%
                        </div>
                     </div>
                   )}
                </div>
              )}

              <h4 className="text-sm text-[#00FF41] mb-2">{item.name}</h4>
              <p className="text-[10px] text-gray-500 mb-6 line-clamp-2 leading-relaxed">{item.description}</p>
              
              <div className="flex justify-between items-center text-[9px]">
                 <span className="text-gray-700">HASH: {item.hash}</span>
                 <button 
                  disabled={isLoading}
                  onClick={() => handleDownload(item.hash)}
                  className={`relative border px-6 py-2 transition-all font-bold uppercase tracking-widest overflow-hidden group/btn ${isLoading ? 'text-white border-gray-800 cursor-wait' : 'text-[#FF0000] border-[#FF0000]/30 hover:bg-[#FF0000] hover:text-white'}`}
                 >
                   {isLoading && (
                     <div 
                       className="absolute inset-0 bg-red-600 transition-all duration-75 ease-linear" 
                       style={{ width: `${progress}%`, zIndex: 0 }}
                     ></div>
                   )}
                   <span className="relative z-10">
                     {isLoading ? (progress === 100 ? 'VERIFYING...' : `FETCHING ${progress}%`) : 'DOWNLOAD'}
                   </span>
                 </button>
              </div>

              {isLoading && (
                <div className="absolute bottom-0 left-0 w-full h-0.5 bg-zinc-900">
                  <div 
                    className="h-full bg-red-600 transition-all duration-75 ease-linear"
                    style={{ width: `${progress}%` }}
                  ></div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default EvidenceVault;
