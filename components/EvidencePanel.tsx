
import React, { useContext } from 'react';
import { UIContext } from '../App';

const EvidencePanel: React.FC = () => {
  const { activeDossier, setActiveDossier } = useContext(UIContext);

  if (!activeDossier) return null;

  return (
    <div className="fixed inset-0 z-[100] flex justify-end no-print">
      <div className="absolute inset-0 bg-white/60 backdrop-blur-sm" onClick={() => setActiveDossier(null)}></div>
      
      <div className="relative w-full max-w-2xl bg-white border-l-2 border-black h-full shadow-2xl flex flex-col animate-in slide-in-from-right duration-500">
        <div className="p-8 border-b border-gray-100 flex justify-between items-start">
          <div>
            <h2 className="text-5xl font-serif font-black text-black leading-none uppercase mb-2">{activeDossier.name}</h2>
            <p className="text-[#7B0000] font-sans text-[10px] font-bold tracking-widest uppercase">
              Case_ID: {activeDossier.id} // Status: {activeDossier.status}
            </p>
          </div>
          <button onClick={() => setActiveDossier(null)} className="text-gray-300 hover:text-black transition-colors text-4xl leading-none">×</button>
        </div>

        <div className="flex-1 overflow-y-auto p-12 space-y-12">
          <section>
            <h3 className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em] border-b border-gray-100 pb-2 mb-6">Investigative Summary</h3>
            <p className="text-gray-700 text-sm font-sans leading-relaxed italic border-l-4 border-[#7B0000] pl-6 py-2">
              "{activeDossier.summary}"
            </p>
          </section>

          <section>
            <h3 className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em] border-b border-gray-100 pb-2 mb-6">Formal Charges</h3>
            <ul className="space-y-4">
              {activeDossier.charges.map((c, i) => (
                <li key={i} className="flex items-start space-x-3 text-xs font-bold text-gray-600">
                  <span className="text-[#7B0000] mt-1">•</span>
                  <span>{c}</span>
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h3 className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em] border-b border-gray-100 pb-2 mb-6">Uncensorable Archives</h3>
            <div className="grid grid-cols-1 gap-6">
              {activeDossier.files.map((f, i) => (
                <div 
                  key={i} 
                  className="bg-gray-50 border border-gray-100 p-6 flex items-center justify-between group hover:border-[#7B0000] transition-all"
                >
                  <div className="flex flex-col">
                    <span className="text-sm font-serif font-bold text-black uppercase">{f.name}</span>
                    <span className="text-[9px] text-gray-400 font-mono mt-1">IPFS_CID: {f.cid}</span>
                  </div>
                  <button className="text-[10px] font-bold border border-black px-4 py-2 hover:bg-black hover:text-white transition-all uppercase">
                    Fetch
                  </button>
                </div>
              ))}
            </div>
          </section>
        </div>

        <div className="p-8 bg-gray-50 border-t border-gray-100 grid grid-cols-2 gap-4">
          <button onClick={() => window.print()} className="bg-black text-white py-4 font-bold uppercase tracking-widest text-[10px] hover:bg-[#7B0000] transition-all">
            Print Dossier
          </button>
          <button className="border border-black text-black py-4 font-bold uppercase tracking-widest text-[10px] hover:bg-black hover:text-white transition-all">
            Export Evidence
          </button>
        </div>
      </div>
    </div>
  );
};

export default EvidencePanel;
