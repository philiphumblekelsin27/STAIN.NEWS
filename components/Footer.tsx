
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-gray-200 py-24 px-6 mt-20 no-print">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-16 text-center md:text-left">
          <div className="md:col-span-1">
             <img 
               src="logo.png" 
               alt="STAIN NEWS" 
               className="h-16 w-auto mb-8 mx-auto md:mx-0 object-contain grayscale hover:grayscale-0 transition-all duration-700" 
             />
             <p className="text-[11px] text-gray-500 leading-relaxed font-sans mb-10">
               An independent, decentralized intelligence agency committed to the exposure of public sector corruption via immutable data trails.
             </p>
             <div className="text-[10px] font-bold text-gray-400 uppercase tracking-widest flex items-center justify-center md:justify-start space-x-3">
                <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse shadow-[0_0_5px_rgba(34,197,94,0.5)]"></span>
                <span>Uplink_Node_492: Stable</span>
             </div>
          </div>

          <div className="md:col-span-1">
             <h4 className="text-[10px] font-bold text-black mb-8 uppercase tracking-[0.3em] border-b border-gray-100 pb-3">Intelligence</h4>
             <ul className="space-y-4 text-[11px] font-bold text-gray-400 uppercase tracking-widest">
                <li className="hover:text-[#7B0000] cursor-pointer transition-colors">Verified Archives</li>
                <li className="hover:text-[#7B0000] cursor-pointer transition-colors">Target Dossiers</li>
                <li className="hover:text-[#7B0000] cursor-pointer transition-colors">Regional Grid</li>
                <li className="hover:text-[#7B0000] cursor-pointer transition-colors">Digital Vault</li>
             </ul>
          </div>

          <div className="md:col-span-1">
             <h4 className="text-[10px] font-bold text-black mb-8 uppercase tracking-[0.3em] border-b border-gray-100 pb-3">Institutional</h4>
             <ul className="space-y-4 text-[11px] font-bold text-gray-400 uppercase tracking-widest">
                <li className="hover:text-[#7B0000] cursor-pointer transition-colors">The Mission</li>
                <li className="hover:text-[#7B0000] cursor-pointer transition-colors">Security & Privacy</li>
                <li className="hover:text-[#7B0000] cursor-pointer transition-colors">Legal Framework</li>
                <li className="hover:text-[#7B0000] cursor-pointer transition-colors font-black">Terms of Service</li>
             </ul>
          </div>

          <div className="md:col-span-1 flex flex-col items-center md:items-end">
             <div className="bg-zinc-50 border border-zinc-100 p-6 flex flex-col items-center md:items-end w-full">
               <span className="text-[9px] font-bold text-gray-300 uppercase tracking-[0.4em] mb-4">Sovereign_Hash</span>
               <p className="font-mono text-[9px] text-zinc-400 break-all text-center md:text-right leading-relaxed mb-6">
                 0x82f1a3b4c5d6e7f8g9h0i1j2k3l4m5n6o7p8q9r0
               </p>
               <div className="text-[9px] font-sans font-bold text-zinc-300 uppercase space-y-1 text-center md:text-right">
                  <p>v4.0.0-SOVEREIGN</p>
                  <p className="text-[#7B0000]">stain.news.eth</p>
               </div>
             </div>
          </div>
        </div>

        <div className="mt-24 pt-10 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center text-[10px] font-bold text-gray-300 uppercase tracking-[0.3em] space-y-6 md:space-y-0">
          <div className="flex space-x-12">
            <span className="hover:text-black cursor-pointer transition-colors border-b border-transparent hover:border-black">FOI Act Compliant</span>
            <span className="hover:text-black cursor-pointer transition-colors border-b border-transparent hover:border-black">IPFS Distributed</span>
          </div>
          <p className="text-center md:text-right italic">STAIN INTEL NETWORK // TRUTH_IS_PUBLIC_PROPERTY</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
