
import React from 'react';

const MissionPage: React.FC = () => {
  return (
    <div className="max-w-3xl mx-auto py-12 animate-in fade-in duration-700">
      <div className="border border-black p-10 md:p-16 bg-white shadow-sm relative">
        <div className="absolute top-0 right-0 p-4 border-l border-b border-black text-[9px] font-bold uppercase tracking-widest text-gray-400">
          DOC_REF: MISSION_MANIFESTO_01
        </div>
        
        <h2 className="text-5xl font-serif font-black mb-12 uppercase border-b-2 border-black pb-4 text-[#1A1A1A]">
          The Mission of <span className="text-[#7B0000]">Stain News</span>
        </h2>
        
        <div className="space-y-8 text-lg font-sans leading-relaxed text-[#1A1A1A]">
          <p className="font-bold">
            STAIN NEWS is not a media outlet; it is a repository of verified reality.
          </p>
          
          <p>
            In a landscape where the "truth" is often a commodity bought and sold by the highest bidder, we serve as the friction. 
            Our mission is simple: To dig the hidden out. We do not report on rumors; we analyze financial discrepancies, track ghost projects, and name the names that others whisper in fear.
          </p>
          
          <p>
            Stain News operates as a decentralized intelligence collective. We believe that the truth has no masters and should not be tied to a single identifiable figure. Our lead investigators operate behind a perimeter of sovereign anonymity to ensure the survival of the data trail.
          </p>
          
          <div className="bg-[#F9F9F9] border-l-4 border-[#7B0000] p-6 italic text-gray-700 text-base">
            "The Bitter Truth: Most people want to be lied to because the truth is uncomfortable. We are here for the few who are brave enough to be uncomfortable."
          </div>
        </div>
        
        <div className="mt-20 pt-12 border-t border-gray-200">
          <div className="flex flex-col items-end">
            <span className="font-serif text-3xl font-bold italic text-gray-400 mb-2 opacity-50">Sovereign_Node</span>
            <div className="text-[11px] font-bold uppercase tracking-[0.3em] text-[#1A1A1A]">
              Lead Investigator (Redacted)
            </div>
            <div className="text-[9px] text-gray-400 mt-1 uppercase tracking-widest">
              Stain Intel Network // Global Ops
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MissionPage;
