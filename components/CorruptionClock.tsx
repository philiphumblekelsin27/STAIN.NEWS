
import React, { useContext, useMemo } from 'react';
import { UIContext } from '../App';

const CorruptionClock: React.FC = () => {
  const { investigations } = useContext(UIContext);

  const totalDiverted = useMemo(() => {
    const baseAmount = 4200000000000; // Historical base
    const currentBudgets = investigations.reduce((sum, inv) => sum + (inv.budget || 0), 0);
    return baseAmount + currentBudgets;
  }, [investigations]);

  return (
    <div className="w-full bg-[#1A1A1A] py-2 overflow-hidden flex items-center no-print">
      <div className="whitespace-nowrap animate-marquee flex items-center">
        {[...Array(5)].map((_, i) => (
          <span key={i} className="mx-16 font-sans text-[10px] font-bold tracking-[0.2em] text-white uppercase flex items-center">
            <span className="w-2 h-2 bg-[#7B0000] rounded-full mr-4 inline-block shadow-[0_0_5px_#7B0000]"></span>
            LIVE AUDIT: <span className="text-white ml-2">₦{totalDiverted.toLocaleString()}</span> &nbsp;
            <span className="mx-6 opacity-20 text-gray-500">|</span> 
            TRACKING {investigations.length} ACTIVE INDICTMENTS
            <span className="mx-6 opacity-20 text-gray-500">|</span> 
            [CRYPTO_LEDGER: STABLE_SYNC]
          </span>
        ))}
      </div>
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 35s linear infinite;
        }
      `}</style>
    </div>
  );
};

export default CorruptionClock;
