
import React, { useContext } from 'react';
import { UIContext } from '../App';

const Hero: React.FC = () => {
  const { lowBandwidth } = useContext(UIContext);

  return (
    <section className="relative w-full overflow-hidden border border-red-900/60 bg-black group min-h-[500px] flex flex-col justify-center">
      {!lowBandwidth && (
        <>
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent z-10"></div>
          <div className="absolute inset-0 opacity-30 z-0 grayscale contrast-150 brightness-50 scale-105 group-hover:scale-100 transition-transform duration-[20s]">
            <img 
              src="https://images.unsplash.com/photo-1555448248-2571daf6344b?q=80&w=1200&auto=format&fit=crop" 
              alt="Investigative Background" 
              className="w-full h-full object-cover"
            />
          </div>
        </>
      )}

      <div className="relative z-20 p-8 md:p-16 lg:p-24 max-w-6xl">
        <div className="inline-flex items-center space-x-2 bg-red-600 text-white px-3 py-1 text-[10px] font-mono font-bold tracking-[0.4em] mb-6">
          <span className="animate-ping">●</span> PROOF_OF_TRUTH_HASH: 0x82f..d29
        </div>
        
        <h2 className="text-6xl md:text-8xl lg:text-[10rem] font-black text-white leading-[0.85] tracking-tighter mb-8 font-bebas red-glow">
          VDM <span className="text-red-600">FILES:</span><br />
          THE GHOST <span className="text-red-600 italic">ACCOUNTS</span>
        </h2>
        
        {!lowBandwidth && (
          <div className="max-w-xl">
            <p className="text-sm md:text-lg font-mono text-gray-300 mb-10 leading-relaxed border-l-2 border-red-900 pl-6 bg-red-950/5 py-4">
              [DECRYPTED] Intelligence indicates ₦4.2 Billion diverted via "Technical Consultancy" shells. Signatures mapped to decentralized wallets in the UAE.
            </p>
            
            <div className="flex flex-wrap gap-4">
              <button className="bg-red-600 hover:bg-red-700 text-white px-10 py-4 font-black uppercase tracking-widest text-sm transition-all border-b-4 border-red-900 active:border-b-0 active:translate-y-1">
                ACCESS_FULL_DOSSIER
              </button>
              <button className="bg-transparent border border-gray-800 hover:border-red-600 text-gray-500 hover:text-white px-10 py-4 font-mono text-sm transition-all">
                IPFS_MIRROR_LINK
              </button>
            </div>
          </div>
        )}

        {lowBandwidth && (
          <div className="font-mono text-red-500 text-sm mt-4 border border-red-900 p-4">
            [SYSTEM_INFO] Images suppressed for bandwidth efficiency. 
            SUMMARY: ₦4.2B Diverted. IPFS Host: QmP...8Xz
          </div>
        )}
      </div>

      <div className="absolute bottom-8 right-8 text-[9px] font-mono text-red-900 rotate-90 origin-right uppercase tracking-[0.5em] opacity-50">
        SECURE_CONNECTION_STABLE
      </div>
    </section>
  );
};

export default Hero;
