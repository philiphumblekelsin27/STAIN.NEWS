
import React, { useState } from 'react';

const TermsOfService: React.FC = () => {
  const [accepted, setAccepted] = useState(false);

  return (
    <div className="max-w-4xl mx-auto py-12 animate-in fade-in duration-1000">
      <div className="bg-white border-2 border-black p-10 md:p-20 shadow-xl relative">
        <div className="absolute top-0 right-0 p-4 border-l border-b border-black bg-gray-50 text-[10px] font-bold uppercase tracking-tighter">
          LEGAL_ARCH_REF: 2026-NIG-STAIN-001
        </div>

        <header className="mb-16 border-b-4 border-black pb-8">
          <h2 className="text-4xl font-serif font-black uppercase tracking-tighter text-[#1A1A1A] leading-none mb-4">
            Stain News: Terms of Service & Legal Architecture
          </h2>
          <p className="text-[10px] font-sans font-bold text-gray-400 uppercase tracking-widest">
            Governing Protocol for Public Interest Disclosure and Intelligence Consumption
          </p>
        </header>

        <div className="space-y-12 text-sm font-serif leading-loose text-[#1A1A1A] indent-8">
          <section>
            <h3 className="font-bold uppercase text-base mb-4 italic">1. No Warranty of Absolute Accuracy</h3>
            <p>
              The investigative reports on this terminal are compiled from whistleblowers, public records, and data trails. 
              While STAIN NEWS employs rigorous clinical verification protocols, we provide information 'as-is.' 
              We do not guarantee that every 'hidden truth' is a complete legal verdict. 
              Users are advised that data interpretation is subject to forensic scrutiny. Use this information at your own risk.
            </p>
          </section>

          <section>
            <h3 className="font-bold uppercase text-base mb-4 italic">2. Limitation of Liability (The Shield)</h3>
            <p>
              STAIN NEWS, its contributing investigators, and its associates are not liable for any damages—legal, financial, or physical—arising from the use or publication of leaked data. 
              By accessing this site, you acknowledge that you are entering a high-risk information zone. 
              Liability for downstream actions based on this intelligence remains solely with the consumer.
            </p>
          </section>

          <section>
            <h3 className="font-bold uppercase text-base mb-4 italic">3. User-Generated Content & Whistleblowing</h3>
            <p>
              By submitting a tip via the 'Void Protocol,' you affirm that the information is of significant public interest and is submitted without malicious intent. 
              STAIN NEWS does not 'own' your leak; we are merely the conduit for public accountability. 
              Submitters retain full responsibility for the legality of how data was obtained under their respective sovereign jurisdictions.
            </p>
          </section>

          <section>
            <h3 className="font-bold uppercase text-base mb-4 italic">4. The 'Innocent Until Proven Guilty' Clause</h3>
            <p>
              Per Nigerian Law and international standards, every individual named in our dossiers is considered innocent until proven guilty by a competent court of law. 
              Our reporting highlights allegations, discrepancies, and evidence. It does not constitute a final judicial verdict. 
              Any mention of a "Subject of Interest" implies ongoing intelligence analysis, not a conviction.
            </p>
          </section>
        </div>

        <div className="mt-20 pt-12 border-t border-gray-200">
          <div className="bg-gray-50 border border-black p-8 flex flex-col items-center">
            <h4 className="text-[10px] font-bold uppercase tracking-widest text-gray-500 mb-6">Digital Signature Requirement</h4>
            <div className="flex items-center space-x-4 mb-8">
              <input 
                type="checkbox" 
                id="tos-accept" 
                checked={accepted}
                onChange={() => setAccepted(!accepted)}
                className="w-5 h-5 border-2 border-black accent-[#7B0000] cursor-pointer"
              />
              <label htmlFor="tos-accept" className="text-xs font-bold uppercase tracking-widest cursor-pointer">
                By proceeding past this page, you accept the bitter truth of these terms.
              </label>
            </div>
            
            <div className="w-full h-24 border-2 border-dashed border-gray-200 flex items-center justify-center relative bg-white">
              <span className={`font-serif text-3xl italic text-gray-300 transition-opacity duration-500 ${accepted ? 'opacity-100' : 'opacity-20'}`}>
                {accepted ? 'Authenticated_User_Session' : 'Awaiting_Confirmation'}
              </span>
              {accepted && (
                <div className="absolute inset-0 border border-[#7B0000] animate-pulse pointer-events-none"></div>
              )}
            </div>
          </div>
          
          <div className="mt-12 flex justify-between items-end text-[9px] font-bold text-gray-400 uppercase tracking-widest">
            <div>Last Legal Update: Feb 09, 2026</div>
            <div className="text-right">Sovereign Compliance // Nigeria 2026</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TermsOfService;
