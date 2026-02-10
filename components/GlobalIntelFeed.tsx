
import React, { useState, useContext, useMemo } from 'react';
import { UIContext } from '../App';

const GlobalIntelFeed: React.FC = () => {
  const { leaks } = useContext(UIContext);
  const [filter, setFilter] = useState('ALL');
  
  const filtered = useMemo(() => {
    return filter === 'ALL' ? leaks : leaks.filter(f => f.category === filter);
  }, [leaks, filter]);

  const categories = useMemo(() => ['ALL', ...Array.from(new Set(leaks.map(l => l.category)))], [leaks]);

  return (
    <div className="bg-white border-l border-gray-100 pl-8 h-full min-h-[400px]">
      <div className="flex justify-between items-end border-b border-black pb-3 mb-6">
        <h3 className="text-xl font-serif font-black uppercase">Live_Leaks</h3>
        <span className="text-[9px] font-mono text-red-600 animate-pulse">{leaks.length} ACTIVE</span>
      </div>
      
      <div className="flex flex-wrap gap-1 mb-10">
        {categories.map(t => (
          <button 
            key={t}
            onClick={() => setFilter(t)}
            className={`text-[8px] font-bold px-2 py-1 border transition-all uppercase tracking-widest ${filter === t ? 'bg-black text-white border-black' : 'border-gray-200 text-gray-400 hover:text-black hover:border-black'}`}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="space-y-10">
        {filtered.length === 0 ? (
          <div className="text-[10px] text-gray-300 italic uppercase tracking-widest text-center py-20">
            Awaiting Whistleblower Submissions...
          </div>
        ) : (
          filtered.map((item) => (
            <div key={item.id} className="group border-b border-gray-50 pb-6 last:border-0 hover:bg-zinc-50 transition-colors p-2">
              <div className="flex justify-between items-center mb-3">
                <span className="text-[9px] font-black text-[#7B0000] uppercase tracking-widest truncate max-w-[120px]">
                   {item.target}
                </span>
                <span className="text-[8px] text-gray-300 font-mono whitespace-nowrap">
                   {new Date(item.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </span>
              </div>
              <h4 className="text-sm font-serif font-bold leading-tight group-hover:text-[#7B0000] transition-colors cursor-pointer uppercase mb-2">
                {item.category}: Fragment_{item.id.split('-')[1]}
              </h4>
              <p className="text-[10px] text-gray-500 line-clamp-2 italic leading-relaxed">
                "{item.message}"
              </p>
              <div className="mt-3 text-[8px] font-mono text-gray-300 border-t border-gray-50 pt-2 break-all opacity-40 group-hover:opacity-100 transition-opacity">
                 ZKP_PROOF: {item.hash.slice(0, 24)}...
              </div>
            </div>
          ))
        )}
      </div>
      
      {leaks.length > 0 && (
        <button className="w-full mt-12 py-4 border border-zinc-200 text-[10px] font-black uppercase tracking-[0.3em] text-zinc-400 hover:bg-black hover:text-white transition-all shadow-sm">
          Fetch Regional Fragments
        </button>
      )}
    </div>
  );
};

export default GlobalIntelFeed;
