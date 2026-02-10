
import React from 'react';

const InvestigationArchives: React.FC<{ fullWidth?: boolean }> = ({ fullWidth }) => {
  const items = [
    { name: 'CONTRACT_SIGNATURES.RAW', type: 'DOCUMENT', hash: '0xDE...AD', description: 'Handwritten ink signatures for the Abuja Ghost School projects. Forensic analysis confirms mismatch with state records.' },
    { name: 'ACCOUNT_LEDGER_UAE.DAT', type: 'DATA', hash: '0xBE...EF', description: 'Uncensored transfer logs showing the movement of funds to five shell entities registered in the Emirates.' },
  ];

  return (
    <div className={`py-12 ${fullWidth ? 'min-h-screen' : ''}`}>
      <div className="flex justify-between items-end mb-8 border-b-2 border-black pb-4">
        <div>
          <h3 className="text-3xl font-serif font-black uppercase tracking-tight">Investigation Archives</h3>
          <p className="text-[10px] text-gray-400 font-sans font-bold mt-1 uppercase tracking-widest">Immutability Guaranteed Via Decentralized Storage</p>
        </div>
        <div className="text-right hidden md:block">
          <span className="text-[9px] block text-[#7B0000] font-bold">STATUS: ARCHIVED</span>
          <span className="text-[9px] block text-gray-400">INDEX: 12,094 RECORDS</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {items.map((item, i) => (
          <div key={i} className="border-b border-gray-200 pb-10 group">
            <div className="flex items-center space-x-2 mb-4">
              <span className="bg-[#7B0000] text-white text-[8px] px-2 py-0.5 font-bold">SENSITIVE</span>
              <span className="text-[9px] text-gray-400 font-mono">FILE_ID: {item.hash}</span>
            </div>
            
            <h4 className="text-xl font-serif font-bold mb-3 group-hover:text-[#7B0000] transition-colors cursor-pointer uppercase">{item.name}</h4>
            <p className="text-xs text-gray-600 font-sans leading-relaxed mb-6 italic">{item.description}</p>
            
            <div className="flex justify-between items-center">
               <button className="text-[10px] font-bold border border-black px-4 py-2 hover:bg-black hover:text-white transition-all uppercase tracking-widest">
                 Access IPFS Gateway
               </button>
               <span className="text-[9px] font-sans font-bold text-gray-300">TYPE: {item.type}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default InvestigationArchives;
