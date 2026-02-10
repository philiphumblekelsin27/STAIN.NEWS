
import React, { useState } from 'react';

const IntelStream: React.FC<{ fullHeight?: boolean }> = ({ fullHeight }) => {
  const [filter, setFilter] = useState('ALL');
  
  const feeds = [
    { title: 'YAHAYA BELLO: SPIRITUAL ESCAPE', hash: 'QmX...4v1', time: '14:02', tag: '#GovLies' },
    { title: 'ABUJA SCHOOLS FRAUD MAP', hash: 'QmY...9z2', time: '12:45', tag: '#GhostContractors' },
    { title: 'MINISTRY_LEAK: SHELL_ACCOUNTS', hash: 'QmZ...k03', time: '09:12', tag: '#OilTheft' },
    { title: 'DELTA_BUNKERING_PULSE', hash: 'QmA...m44', time: '07:30', tag: '#OilTheft' },
  ];

  const filtered = filter === 'ALL' ? feeds : feeds.filter(f => f.tag === filter);

  return (
    <div className={`border border-[#00FF41]/20 bg-black p-4 ${fullHeight ? 'min-h-screen' : ''}`}>
      <h3 className="font-bebas text-3xl text-[#FF0000] mb-6 red-glow">INTEL_STREAM</h3>
      
      <div className="flex flex-wrap gap-2 mb-8">
        {['ALL', '#OilTheft', '#GhostContractors', '#GovLies'].map(t => (
          <button 
            key={t}
            onClick={() => setFilter(t)}
            className={`text-[8px] font-bold px-2 py-0.5 border transition-all ${filter === t ? 'bg-[#FF0000] border-[#FF0000] text-black' : 'border-zinc-800 text-gray-500 hover:text-white'}`}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="space-y-8">
        {filtered.map((item, i) => (
          <div key={i} className="group border-b border-[#00FF41]/10 pb-4 animate-in slide-in-from-left duration-300" style={{ animationDelay: `${i * 100}ms` }}>
            <div className="flex justify-between items-center mb-1">
              <span className="text-[10px] opacity-40">{item.time} Z</span>
              <span className="text-[8px] text-[#FF0000] font-bold">{item.tag}</span>
            </div>
            <h4 className="text-sm font-bold uppercase mb-2 group-hover:text-[#FF0000] transition-colors">{item.title}</h4>
            <div className="flex flex-col space-y-1">
              <code className="text-[8px] text-[#00FF41]/40 truncate">HASH: {item.hash}</code>
              <a href="#" className="text-[9px] text-[#FF0000] hover:underline underline-offset-4 font-bold">VERIFY &gt;</a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default IntelStream;
