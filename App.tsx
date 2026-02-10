
import React, { useState, useEffect, createContext } from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import CorruptionClock from './components/CorruptionClock';
import NewsTicker from './components/NewsTicker';
import MainPortal from './components/MainPortal';
import AdminDashboard from './components/AdminDashboard';
import EvidencePanel from './components/EvidencePanel';
import { TargetDossier, NewsItem, LeakSubmission } from './types';

// Storage Keys
const STORAGE_KEY_INVESTIGATIONS = 'stain_investigations';
const STORAGE_KEY_LEAKS = 'stain_leaks';

export const UIContext = createContext({ 
  activeDossier: null as TargetDossier | null,
  setActiveDossier: (d: TargetDossier | null) => {},
  investigations: [] as NewsItem[],
  addInvestigation: (n: NewsItem) => {},
  leaks: [] as LeakSubmission[],
  addLeak: (l: LeakSubmission) => {},
  lowBandwidth: false,
  toggleBandwidth: () => {}
});

const App: React.FC = () => {
  const [activeDossier, setActiveDossier] = useState<TargetDossier | null>(null);
  const [lowBandwidth, setLowBandwidth] = useState(false);
  
  // Load initial data from localStorage
  const [investigations, setInvestigations] = useState<NewsItem[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEY_INVESTIGATIONS);
    return saved ? JSON.parse(saved) : [];
  });

  const [leaks, setLeaks] = useState<LeakSubmission[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEY_LEAKS);
    return saved ? JSON.parse(saved) : [];
  });

  // Persist data whenever it changes
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY_INVESTIGATIONS, JSON.stringify(investigations));
  }, [investigations]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY_LEAKS, JSON.stringify(leaks));
  }, [leaks]);

  const addInvestigation = (n: NewsItem) => {
    setInvestigations(prev => [n, ...prev]);
  };

  const addLeak = (l: LeakSubmission) => {
    setLeaks(prev => [l, ...prev]);
  };

  return (
    <UIContext.Provider value={{ 
      activeDossier, 
      setActiveDossier, 
      investigations,
      addInvestigation,
      leaks,
      addLeak,
      lowBandwidth, 
      toggleBandwidth: () => setLowBandwidth(!lowBandwidth) 
    }}>
      <HashRouter>
        <div className="flex flex-col min-h-screen bg-[#F9F9F9]">
          <NewsTicker />
          <CorruptionClock />
          <Navbar />
          
          <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-4 md:py-10">
            <Routes>
              <Route path="/" element={<MainPortal />} />
              <Route path="/admin" element={<AdminDashboard />} />
            </Routes>
          </main>

          <footer className="bg-white border-t border-gray-200 py-12 md:py-20 px-6 no-print">
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
              <div className="lg:col-span-2">
                 <img src="logo.png" alt="STAIN NEWS" className="h-16 md:h-20 w-auto mb-8 object-contain" />
                 <p className="text-xs text-gray-500 leading-loose font-sans max-w-md">
                   STAIN NEWS is a live-content intelligence agency. This terminal displays investigations published by authorized operators and verified whistleblower leaks.
                 </p>
              </div>
              
              <div className="flex flex-col">
                 <h4 className="text-[10px] font-bold text-black uppercase tracking-[0.3em] mb-6">Network Nodes</h4>
                 <ul className="space-y-3 text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                    <li>Sovereign_Node_Lagos</li>
                    <li>Sovereign_Node_Abuja</li>
                    <li>Sovereign_Node_Port_Harcourt</li>
                    <li>Sovereign_Node_Dubai</li>
                 </ul>
              </div>

              <div className="lg:text-right flex flex-col lg:items-end justify-between">
                 <div className="space-y-1">
                    <p className="font-serif text-[11px] italic text-gray-400">"Where the News Never Stains the Truth."</p>
                    <p className="text-[9px] font-sans font-bold text-[#7B0000] underline tracking-widest uppercase">stain.news.eth</p>
                 </div>
                 <div className="mt-8 lg:mt-0 text-[9px] font-sans text-gray-300 space-y-1 uppercase tracking-tighter">
                    <p>© STAIN INTEL NETWORK // DEPLOYED_FOR_PRODUCTION</p>
                    <p>TOTAL_INVESTIGATIONS: {investigations.length}</p>
                    <p>TOTAL_LEAKS: {leaks.length}</p>
                 </div>
              </div>
            </div>
          </footer>

          <EvidencePanel />
        </div>
      </HashRouter>
    </UIContext.Provider>
  );
};

export default App;
