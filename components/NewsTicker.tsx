
import React, { useContext } from 'react';
import { UIContext } from '../App';

const NewsTicker: React.FC = () => {
  const { investigations } = useContext(UIContext);

  // If no investigations, show placeholders
  const displayItems = investigations.length > 0 
    ? investigations 
    : [
        { title: 'AWAITING_LEAKS...', hash: 'SYNCING' },
        { title: 'NETWORK_SCAN_ACTIVE', hash: 'SCANNING' }
      ];

  return (
    <div className="w-full bg-black border-b border-red-900/30 py-1 overflow-hidden no-print z-[60]">
      <div className="flex items-center">
        <div className="bg-red-600 text-white text-[8px] font-black px-3 py-1 uppercase tracking-tighter shrink-0 z-10 shadow-[4px_0_10px_rgba(0,0,0,0.5)]">
          LIVE_INTEL
        </div>
        <div className="whitespace-nowrap animate-ticker flex items-center">
          {displayItems.map((item, i) => (
            <div key={i} className="flex items-center mx-8">
              <span className="text-[10px] font-mono text-red-500 font-bold mr-2">[{new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}]</span>
              <span className="text-[10px] font-mono text-gray-300 uppercase tracking-wider group cursor-pointer hover:text-white transition-colors">
                {item.title} 
                <span className="text-gray-600 ml-2 text-[8px]">#ID:{item.hash?.slice(0, 6)}</span>
              </span>
              <span className="mx-6 text-red-900 opacity-30">///</span>
            </div>
          ))}
          {/* Duplicate for seamless loop */}
          {displayItems.map((item, i) => (
            <div key={`dup-${i}`} className="flex items-center mx-8">
              <span className="text-[10px] font-mono text-red-500 font-bold mr-2">[{new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}]</span>
              <span className="text-[10px] font-mono text-gray-300 uppercase tracking-wider group cursor-pointer hover:text-white transition-colors">
                {item.title} 
                <span className="text-gray-600 ml-2 text-[8px]">#ID:{item.hash?.slice(0, 6)}</span>
              </span>
              <span className="mx-6 text-red-900 opacity-30">///</span>
            </div>
          ))}
        </div>
      </div>
      <style>{`
        @keyframes ticker {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-ticker {
          animation: ticker 40s linear infinite;
        }
        .animate-ticker:hover {
          animation-play-state: paused;
        }
      `}</style>
    </div>
  );
};

export default NewsTicker;
