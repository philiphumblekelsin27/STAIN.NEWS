
import React, { useContext, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import GlobalIntelFeed from './GlobalIntelFeed';
import NigeriaMap from './NigeriaMap';
import InvestigationArchives from './InvestigationArchives';
import TipOffPortal from './TipOffPortal';
import TargetList from './TargetList';
import MissionPage from './MissionPage';
import PrivacyPage from './PrivacyPage';
import TermsOfService from './TermsOfService';
import { UIContext } from '../App';
import TruthFeed from './TruthFeed';

const MainPortal: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { investigations } = useContext(UIContext);

  const activeTab = searchParams.get('tab') || 'REPORTS';

  const setActiveTab = (tab: string) => {
    setSearchParams({ tab });
  };

  // Scroll to top when tab changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeTab]);

  const leadInv = useMemo(() => investigations[0], [investigations]);

  return (
    <div className="space-y-8 md:space-y-12">
      {/* FOI Act Disclaimer Banner */}
      <div className="bg-[#1A1A1A] text-white py-2 px-4 flex justify-center items-center space-x-4 no-print text-center">
        <span className="text-[9px] font-bold tracking-[0.2em] uppercase text-[#7B0000] hidden sm:inline">Public Notice:</span>
        <p className="text-[9px] font-sans tracking-widest uppercase opacity-80 leading-relaxed">
          Operated in compliance with the Freedom of Information Act (2011) & Whistleblower Protection Directives.
        </p>
      </div>

      {/* Editorial Navigation - Fully Responsive */}
      <div className="flex border-b border-black flex-col lg:flex-row lg:justify-between lg:items-end mb-4 md:mb-8 gap-4 lg:gap-0 bg-white md:bg-transparent sticky top-16 md:relative z-40 py-2 md:py-0">
        <div className="flex space-x-1 overflow-x-auto scrollbar-hide pb-0 lg:pb-0 px-2 md:px-0">
          {['REPORTS', 'TARGETS', 'DIGITAL_VAULT', 'TIP_OFF', 'MISSION', 'TOS'].map(tab => (
            <button 
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`text-[9px] md:text-[11px] font-bold px-3 md:px-6 py-3 transition-all whitespace-nowrap border-b-2 border-transparent ${activeTab === tab ? 'bg-black text-white border-black' : 'text-gray-400 hover:text-black hover:bg-gray-100'}`}
            >
              {tab.replace('_', ' ')}
            </button>
          ))}
        </div>
        <div className="pb-3 text-[10px] font-bold text-gray-400 uppercase tracking-widest hidden lg:block pr-4">
          Intelligence Portal // LIVE_PROD
        </div>
      </div>

      {activeTab === 'REPORTS' && (
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 md:gap-12">
          <div className="lg:col-span-3 space-y-12 md:space-y-16">
            
            {/* Lead Investigation Area */}
            {leadInv ? (
              <section className="animate-in fade-in slide-in-from-bottom-4 duration-700">
                <div className="border-b-2 border-black pb-2 mb-8 flex flex-col md:flex-row justify-between items-start md:items-end gap-2">
                  <h2 className="text-2xl md:text-3xl font-serif font-black uppercase tracking-tight">Lead Investigation</h2>
                  <span className="text-[10px] font-mono text-gray-400">HASH: {leadInv.hash.slice(0, 10)}...</span>
                </div>
                <article className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
                  <div className="bg-zinc-100 aspect-video w-full overflow-hidden border border-gray-100 relative group shadow-sm">
                    <img 
                      src={`https://images.unsplash.com/photo-1555448248-2571daf6344b?q=80&w=1200&auto=format&fit=crop`} 
                      alt="Investigation" 
                      className="w-full h-full object-cover grayscale opacity-80 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700"
                    />
                    <div className="absolute top-4 left-4 bg-[#7B0000] text-white px-2 py-1 text-[8px] font-bold tracking-widest uppercase">Verified</div>
                  </div>
                  <div className="flex flex-col h-full justify-center">
                    <span className="text-[10px] font-bold text-[#7B0000] uppercase tracking-widest mb-3 block">Special Report // {leadInv.category}</span>
                    <h3 className="text-3xl md:text-4xl font-serif font-bold leading-tight mb-4 group-hover:text-[#7B0000] transition-colors">
                      {leadInv.title}
                    </h3>
                    <p className="text-sm text-gray-600 font-sans leading-relaxed mb-6 italic border-l-4 border-gray-200 pl-4">
                      {leadInv.summary}
                    </p>
                    <div className="flex flex-wrap gap-4 mt-auto">
                       <button className="flex-1 md:flex-none text-[10px] font-bold uppercase tracking-widest bg-black text-white px-6 md:px-8 py-4 hover:bg-[#7B0000] transition-all shadow-md active:scale-95">
                        Read Indictment
                      </button>
                      <button className="flex-1 md:flex-none text-[10px] font-bold uppercase tracking-widest border border-gray-200 px-6 md:px-8 py-4 hover:border-black transition-all">
                        Ledger Proof
                      </button>
                    </div>
                  </div>
                </article>
              </section>
            ) : (
              <section className="py-20 text-center border-2 border-dashed border-gray-100">
                 <h2 className="text-2xl font-serif text-gray-300 uppercase tracking-widest italic">Awaiting Operator Publication...</h2>
                 <p className="text-[10px] text-gray-400 mt-2 uppercase tracking-widest">Database records empty</p>
              </section>
            )}

            <section>
              <div className="border-b-2 border-black pb-2 mb-8">
                <h2 className="text-2xl md:text-3xl font-serif font-black uppercase tracking-tight">Regional Grid Analysis</h2>
              </div>
              <NigeriaMap />
            </section>
            
            <section id="intel-feed">
               <div className="border-b-2 border-black pb-2 mb-8">
                  <h2 className="text-2xl md:text-3xl font-serif font-black uppercase tracking-tight">Live Intelligence Feed</h2>
               </div>
               <TruthFeed />
            </section>
          </div>

          <aside className="space-y-12">
            <GlobalIntelFeed />
            
            <div className="bg-black text-white p-6 md:p-8 space-y-6 sticky top-24">
               <h4 className="text-xs font-bold tracking-[0.3em] uppercase border-b border-zinc-800 pb-4">Operator Status</h4>
               <div className="space-y-4">
                  <div className="flex justify-between items-center text-[10px]">
                     <span className="text-zinc-500 uppercase">Uptime</span>
                     <span className="text-[#7B0000] font-bold">100.00%</span>
                  </div>
                  <div className="flex justify-between items-center text-[10px]">
                     <span className="text-zinc-500 uppercase">Latency</span>
                     <span className="text-green-500 font-bold">12ms</span>
                  </div>
                  <div className="flex justify-between items-center text-[10px]">
                     <span className="text-zinc-500 uppercase">Encrypted Nodes</span>
                     <span className="font-bold">1,024</span>
                  </div>
               </div>
               <div className="pt-4 border-t border-zinc-800">
                  <button className="w-full py-3 border border-zinc-800 text-[9px] font-black uppercase tracking-widest hover:bg-zinc-900 transition-colors">
                    Re-Verify Connection
                  </button>
               </div>
            </div>
          </aside>
        </div>
      )}

      {activeTab === 'TARGETS' && <TargetList />}
      {activeTab === 'DIGITAL_VAULT' && <InvestigationArchives fullWidth />}
      {activeTab === 'TIP_OFF' && <TipOffPortal />}
      {activeTab === 'MISSION' && <MissionPage />}
      {activeTab === 'TOS' && <TermsOfService />}
    </div>
  );
};

export default MainPortal;
