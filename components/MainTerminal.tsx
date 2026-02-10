
import React, { useState } from 'react';
import TruthSeeker from './TruthSeeker';
import NigeriaMap from './NigeriaMap';
import IntelStream from './IntelStream';
import EvidenceVault from './EvidenceVault';
import TheVoid from './TheVoid';
import TargetList from './TargetList';

const MainTerminal: React.FC = () => {
  const [activeTab, setActiveTab] = useState('DASHBOARD');

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex space-x-4 border-b border-[#00FF41]/20 pb-2">
        {['DASHBOARD', 'TARGETS', 'VAULT', 'VOID'].map(tab => (
          <button 
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`text-[11px] font-bold px-4 py-1 transition-all ${activeTab === tab ? 'bg-[#FF0000] text-black' : 'text-[#00FF41]/40 hover:text-white'}`}
          >
            {tab}
          </button>
        ))}
      </div>

      {activeTab === 'DASHBOARD' && (
        <>
          <TruthSeeker />
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-8">
               <NigeriaMap />
               <EvidenceVault />
            </div>
            <aside>
               <IntelStream />
            </aside>
          </div>
        </>
      )}

      {activeTab === 'TARGETS' && <TargetList />}
      {activeTab === 'VAULT' && <EvidenceVault fullWidth />}
      {activeTab === 'VOID' && <TheVoid />}
    </div>
  );
};

export default MainTerminal;
