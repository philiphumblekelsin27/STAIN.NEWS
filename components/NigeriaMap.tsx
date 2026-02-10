
import React, { useState } from 'react';

const STATE_DATA: Record<string, { projects: any[] }> = {
  'LAGOS': { projects: [{ title: 'PORT_LEVY_KICKBACK', budget: '₦800M', status: 'VERIFIED' }] },
  'ABUJA': { projects: [{ title: 'GHOST_SCHOOL_ABUJA_II', budget: '₦2.1B', status: 'ABANDONED' }] },
  'RIVERS': { projects: [{ title: 'BUNKERING_HUB_A1', budget: '₦12B', status: 'PROTECTED' }] },
  'KANO': { projects: [{ title: 'EMPTY_TRAINING_CTR', budget: '₦400M', status: 'FAKE_COMPLETE' }] },
};

const NigeriaMap: React.FC = () => {
  const [selectedState, setSelectedState] = useState<string | null>(null);

  const states = [
    { id: 'ABUJA', d: 'M150 100 L170 90 L180 110 L160 120 Z' },
    { id: 'LAGOS', d: 'M50 250 L70 240 L80 260 L60 270 Z' },
    { id: 'RIVERS', d: 'M150 300 L180 290 L190 310 L160 320 Z' },
    { id: 'KANO', d: 'M180 30 L220 20 L230 40 L190 50 Z' },
  ];

  return (
    <div className="border border-gray-100 bg-white p-8 relative min-h-[400px]">
      <div className="flex flex-col md:flex-row gap-12 h-full">
        <div className="flex-1 relative border-r border-gray-50 pr-12">
           <svg viewBox="0 0 300 350" className="w-full h-full cursor-pointer">
              <path d="M10,10 L290,10 L290,340 L10,340 Z" fill="none" stroke="#F0F0F0" strokeWidth="1" />
              {states.map(s => (
                <path 
                  key={s.id}
                  d={s.d}
                  className={`transition-all duration-300 stroke-black stroke-1 ${selectedState === s.id ? 'fill-[#7B0000]' : 'fill-gray-100 hover:fill-gray-300'}`}
                  onClick={() => setSelectedState(s.id)}
                />
              ))}
              <text x="150" y="180" textAnchor="middle" className="fill-gray-200 font-serif text-3xl font-bold opacity-30 select-none">GRID_PROJECTION</text>
           </svg>
        </div>

        <div className="w-full md:w-80 font-sans">
           {selectedState ? (
             <div className="animate-in fade-in duration-300">
                <div className="text-xl font-serif font-black mb-4 uppercase border-b border-black pb-2">State Intel: {selectedState}</div>
                {STATE_DATA[selectedState]?.projects.map((p, i) => (
                  <div key={i} className="mb-6 space-y-2">
                    <div className="text-sm font-bold text-[#7B0000]">{p.title}</div>
                    <div className="flex justify-between text-[10px] text-gray-500 font-bold"><span>BUDGET:</span> <span>{p.budget}</span></div>
                    <div className="flex justify-between text-[10px] text-gray-500 font-bold"><span>STATUS:</span> <span>{p.status}</span></div>
                  </div>
                ))}
                <button className="w-full mt-6 bg-black text-white py-3 text-[10px] font-bold uppercase tracking-widest hover:bg-[#7B0000] transition-all">
                  Generate Regional Report
                </button>
             </div>
           ) : (
             <div className="flex items-center justify-center h-full text-gray-300 text-[10px] font-bold text-center uppercase leading-loose tracking-[0.2em]">
                Select a coordinate <br/> to access regional <br/> evidence grid
             </div>
           )}
        </div>
      </div>
    </div>
  );
};

export default NigeriaMap;
