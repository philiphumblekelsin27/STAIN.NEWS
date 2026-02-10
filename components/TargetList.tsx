
import React, { useContext, useState } from 'react';
import { UIContext } from '../App';
import { TargetDossier } from '../types';

const TARGETS: (TargetDossier & { category: string })[] = [
  // NIGERIAN POLITICAL GHOSTS
  {
    id: 'T-NIG-YB-01',
    category: 'POLITICAL GHOSTS',
    name: 'YAHAYA BELLO',
    alias: 'THE PILGRIM',
    status: 'FUGITIVE',
    summary: 'Alleged misappropriation of ₦110 Billion. Utilizing high-level political shields and "spiritual intervention" narratives to evade EFCC tracking.',
    charges: ['MONEY LAUNDERING', 'PUBLIC FUND DIVERSION', 'OBSTRUCTION OF JUSTICE'],
    files: [{ name: 'KOGI_AUDIT_2023.RAW', cid: 'Qm...Xz1' }]
  },
  {
    id: 'T-NIG-EFCC-18',
    category: 'POLITICAL GHOSTS',
    name: 'THE 18 GOVERNORS',
    alias: 'THE SECRET PROBE',
    status: 'UNDER_INVESTIGATION',
    summary: 'A collective of 18 former and current state governors currently under secret EFCC probe for misappropriation of public funds (2025/26 Cycle).',
    charges: ['SYSTEMIC LOOTING', 'SHELL COMPANY FORMATION'],
    files: [{ name: 'EFCC_CONFIDENTIAL_LIST.DAT', cid: 'Qm...Ab2' }]
  },
  {
    id: 'T-NIG-MHA-03',
    category: 'POLITICAL GHOSTS',
    name: 'MINISTRY OF HUMANITARIAN AFFAIRS',
    alias: 'THE POVERTY BROKERS',
    status: 'PROBED',
    summary: 'Billion-naira discrepancies in social investment funds. Links to private accounts associated with Betta Edu and predecessors.',
    charges: ['DIVERSION OF SOCIAL AID', 'ACCOUNTING MALPRACTICE'],
    files: [{ name: 'AID_TRAIL_DASHBOARD.XLS', cid: 'Qm...Cc3' }]
  },
  // GLOBAL ENABLERS
  {
    id: 'T-GLO-EPS-26',
    category: 'GLOBAL ENABLERS',
    name: 'EPSTEIN NETWORK (2026)',
    alias: 'THE MANDELSON BRANCH',
    status: 'ACTIVE_LEAK',
    summary: 'New tranches of files linking international political figures to market-sensitive leaks and elite protection circles.',
    charges: ['CONSPIRACY', 'PROTECTION OF EXPLOITATION NETWORKS'],
    files: [{ name: 'FEBRUARY_RECORDS_UNREDACTED.PDF', cid: 'Qm...Yy4' }]
  },
  {
    id: 'T-GLO-META-01',
    category: 'GLOBAL ENABLERS',
    name: 'META (ZUCKERBERG VS FBI)',
    alias: 'THE MARKETPLACE',
    status: 'IN_COURT',
    summary: 'Landmark 2026 trial. Allegations of knowingly creating environments for predators while ignoring internal safety warnings for profit.',
    charges: ['RECKLESS ENDANGERMENT', 'INTENTIONAL NEGLIGENCE'],
    files: [{ name: 'INTERNAL_SAFETY_MEMOS.LOG', cid: 'Qm...Zz5' }]
  },
  // SILENCED VOICES & COLD CASES
  {
    id: 'T-NIG-SE-DIS',
    category: 'SILENCED VOICES',
    name: 'SOUTH-EAST DISAPPEARANCES',
    alias: 'THE VOIDED',
    status: 'CRITICAL',
    summary: 'Mass forced disappearances reported across SE Nigeria. Intelligence suggests involvement of high-profile hit squads and administrative silence.',
    charges: ['FORCED DISAPPEARANCE', 'HUMAN RIGHTS VIOLATIONS'],
    files: [{ name: 'AMNESTY_INTEL_REPORT_2026.RAW', cid: 'Qm...Dd6' }]
  },
  {
    id: 'T-NIG-FG-MAS',
    category: 'SILENCED VOICES',
    name: 'FOREST GUARD MASSACRE',
    alias: 'THE MINING CARTEL',
    status: 'COLD_CASE',
    summary: 'Execution of 12 forest guards in North-Central. Links identified between illegal mining cartels and local political financiers.',
    charges: ['MASS MURDER', 'ILLEGAL RESOURCE EXTRACTION'],
    files: [{ name: 'CARTEL_PAYROLL_LEAK.DAT', cid: 'Qm...Ee7' }]
  }
];

const TargetList: React.FC = () => {
  const { setActiveDossier } = useContext(UIContext);
  const categories = Array.from(new Set(TARGETS.map(t => t.category)));

  return (
    <div className="space-y-16">
      {categories.map(cat => (
        <section key={cat}>
          <div className="border-b-4 border-black mb-10 pb-2">
            <h3 className="text-3xl font-serif font-black uppercase tracking-tighter italic">
              Category: <span className="text-[#7B0000]">{cat}</span>
            </h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {TARGETS.filter(t => t.category === cat).map(t => (
              <div 
                key={t.id}
                onClick={() => setActiveDossier(t)}
                className="bg-white border border-gray-100 p-8 cursor-pointer group transition-all hover:border-[#7B0000] relative overflow-hidden flex flex-col h-full shadow-sm hover:shadow-xl"
              >
                <div className="absolute top-0 right-0 p-3 bg-gray-50 text-[9px] font-bold text-gray-400 group-hover:text-[#7B0000] transition-colors">
                  {t.id}
                </div>
                
                <div className="mb-6">
                  <span className={`text-[9px] font-black px-2 py-1 uppercase tracking-widest ${
                    t.status === 'FUGITIVE' || t.status === 'CRITICAL' ? 'bg-[#7B0000] text-white' : 'bg-black text-white'
                  }`}>
                    {t.status}
                  </span>
                </div>

                <h4 className="text-2xl font-serif font-black mb-1 group-hover:text-[#7B0000] transition-colors leading-tight">
                  {t.name}
                </h4>
                <p className="text-[10px] text-gray-400 font-sans font-bold mb-6 tracking-widest uppercase">
                  Alias: {t.alias}
                </p>

                <p className="text-xs text-gray-500 font-sans leading-relaxed line-clamp-3 mb-8 flex-grow italic">
                  "{t.summary}"
                </p>
                
                <div className="pt-6 border-t border-gray-50 flex justify-between items-center">
                  <span className="text-[9px] font-bold uppercase tracking-widest text-gray-300 group-hover:text-black transition-colors">
                    Access Intel →
                  </span>
                  <span className="text-[8px] font-mono text-gray-300 uppercase">
                    {t.files.length} Fragments Found
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
};

export default TargetList;
