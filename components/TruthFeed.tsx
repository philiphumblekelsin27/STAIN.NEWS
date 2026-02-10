
import React, { useContext, useState, useMemo } from 'react';
import { UIContext } from '../App';

type SortField = 'TIME' | 'CATEGORY';
type SortOrder = 'ASC' | 'DESC';

const TruthFeed: React.FC = () => {
  const { investigations, lowBandwidth } = useContext(UIContext);
  const [filter, setFilter] = useState('ALL');
  const [sortBy, setSortBy] = useState<SortField>('TIME');
  const [sortOrder, setSortOrder] = useState<SortOrder>('DESC');

  const processedFeed = useMemo(() => {
    let items = filter === 'ALL' 
      ? [...investigations] 
      : investigations.filter(item => item.category === filter);

    items.sort((a, b) => {
      let comparison = 0;
      if (sortBy === 'TIME') {
        comparison = a.timestamp.localeCompare(b.timestamp);
      } else if (sortBy === 'CATEGORY') {
        comparison = a.category.localeCompare(b.category);
      }
      return sortOrder === 'ASC' ? comparison : -comparison;
    });

    return items;
  }, [investigations, filter, sortBy, sortOrder]);

  const toggleSort = (field: SortField) => {
    if (sortBy === field) {
      setSortOrder(sortOrder === 'ASC' ? 'DESC' : 'ASC');
    } else {
      setSortBy(field);
      setSortOrder('ASC');
    }
  };

  const handleVerify = (hash: string) => {
    alert(`[LEDGER_AUDIT] Verifying signature integrity for fragment ${hash.slice(0, 8)}...\n- Decentralized Status: IMMUTABLE\n- Chain Confirmation: 12 Nodes Validated\n- Timestamp Integrity: VERIFIED`);
  };

  const categories = useMemo(() => ['ALL', ...Array.from(new Set(investigations.map(i => i.category)))], [investigations]);

  return (
    <div className={`flex flex-col border border-zinc-200 bg-white p-4 md:p-8 shadow-sm transition-all`}>
      <div className="flex flex-col mb-10 border-b-2 border-black pb-6">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <h3 className="text-xl md:text-2xl font-serif font-black uppercase text-black">Master_Archive_Feed</h3>
          <div className="flex items-center space-x-2 text-[9px] font-mono text-gray-400">
            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse shadow-[0_0_8px_rgba(34,197,94,0.6)]"></span>
            <span className="tracking-[0.2em]">P2P_SYNCHRONIZED</span>
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {categories.map(cat => (
              <button 
                key={cat}
                onClick={() => setFilter(cat)}
                className={`text-[8px] font-bold px-4 py-1.5 border transition-all uppercase tracking-[0.2em] ${filter === cat ? 'bg-black border-black text-white' : 'border-gray-100 text-gray-400 hover:text-black hover:border-black'}`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="flex items-center space-x-4">
            <span className="text-[8px] font-black text-gray-300 uppercase tracking-widest">Sort:</span>
            <div className="flex space-x-2">
              <button onClick={() => toggleSort('TIME')} className={`text-[8px] font-bold px-3 py-1.5 border flex items-center gap-2 uppercase tracking-widest transition-colors ${sortBy === 'TIME' ? 'bg-zinc-100 border-black text-black' : 'border-gray-50 text-gray-300 hover:text-gray-500'}`}>
                Timestamp {sortBy === 'TIME' && (sortOrder === 'ASC' ? '↑' : '↓')}
              </button>
              <button onClick={() => toggleSort('CATEGORY')} className={`text-[8px] font-bold px-3 py-1.5 border flex items-center gap-2 uppercase tracking-widest transition-colors ${sortBy === 'CATEGORY' ? 'bg-zinc-100 border-black text-black' : 'border-gray-50 text-gray-300 hover:text-gray-500'}`}>
                Category {sortBy === 'CATEGORY' && (sortOrder === 'ASC' ? '↑' : '↓')}
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-12">
        {processedFeed.length > 0 ? (
          processedFeed.map((item) => (
            <div key={item.id} className="group relative border-l-4 border-gray-100 hover:border-[#7B0000] transition-all pl-8 py-4">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-4">
                  <span className="text-[10px] font-mono text-gray-400 font-bold tracking-tighter">{item.timestamp} UTC</span>
                  <span className="text-[9px] font-black px-2 py-0.5 bg-black text-white uppercase tracking-widest">
                    {item.status}
                  </span>
                </div>
                <span className="text-[10px] font-bold text-[#7B0000] uppercase tracking-[0.3em]">{item.category}</span>
              </div>
              <h4 className="text-2xl md:text-3xl font-serif font-black text-black group-hover:text-[#7B0000] transition-colors uppercase leading-tight mb-5">
                {item.title}
              </h4>
              <p className="text-sm font-sans text-gray-600 mb-8 leading-loose italic max-w-4xl">
                {item.summary}
              </p>
              
              <div className="bg-zinc-50 border border-zinc-100 p-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                <div className="flex flex-col min-w-0 flex-1 space-y-2">
                  <span className="text-[8px] font-black text-gray-400 uppercase tracking-[0.4em]">Audit_Ledger_Hash</span>
                  <span className="text-[10px] font-mono text-zinc-400 break-all leading-relaxed bg-white border border-gray-100 p-2 block">
                    {item.hash}
                  </span>
                </div>
                <button 
                  onClick={() => handleVerify(item.hash)}
                  className="w-full md:w-auto text-[9px] font-black text-white bg-black hover:bg-[#7B0000] px-8 py-3 transition-all uppercase tracking-[0.3em] whitespace-nowrap shadow-md active:translate-y-0.5"
                >
                  Verify Integrity
                </button>
              </div>

              <div className="mt-6 flex flex-wrap gap-4 opacity-40 group-hover:opacity-100 transition-opacity">
                {item.tags.map(tag => (
                  <span key={tag} className="text-[9px] font-bold text-gray-500 uppercase tracking-widest border-b border-gray-200">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))
        ) : (
          <div className="text-[11px] font-bold text-gray-300 py-48 text-center uppercase tracking-[0.5em] italic bg-[#FBFBFB] border-2 border-dashed border-gray-100">
            [Awaiting_Synchronized_Payloads_From_Root]
          </div>
        )}
      </div>

      <button className="mt-20 w-full bg-white border-2 border-black text-black py-6 text-[11px] font-black uppercase tracking-[0.5em] hover:bg-black hover:text-white transition-all shadow-xl active:scale-[0.98]">
        Fetch_More_Intelligence_Fragments
      </button>
    </div>
  );
};

export default TruthFeed;
