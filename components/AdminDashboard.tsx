
import React, { useState, useContext } from 'react';
import { UIContext } from '../App';
import { NewsItem } from '../types';

const AdminDashboard: React.FC = () => {
  const { addInvestigation, investigations } = useContext(UIContext);
  const [form, setForm] = useState({ title: '', summary: '', tag: 'FINANCE', budget: '' });
  const [logs, setLogs] = useState<string[]>(['ADMIN_SESSION_STARTED', 'DATABASE_UPLINK_READY']);

  const handlePost = (e: React.FormEvent) => {
    e.preventDefault();
    
    const newItem: NewsItem = {
      id: `INV-${Date.now()}`,
      title: form.title,
      summary: form.summary,
      category: form.tag,
      tags: [`#${form.tag}`, '#LiveIntel'],
      timestamp: new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
      status: 'VERIFIED',
      hash: `0x${Math.random().toString(16).slice(2, 10).toUpperCase()}${Math.random().toString(16).slice(2, 10).toUpperCase()}`,
      budget: parseFloat(form.budget) || 0
    };

    addInvestigation(newItem);
    setLogs(prev => [`COMMIT_SUCCESS: "${newItem.title}" -> ${newItem.hash}`, ...prev]);
    setForm({ title: '', summary: '', tag: 'FINANCE', budget: '' });
    alert('INVESTIGATION COMMITTED TO THE PUBLIC RECORD');
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8 md:space-y-12 py-4 md:py-10">
      <div className="flex flex-col md:flex-row md:items-center justify-between border-b-4 border-black pb-6 gap-4">
        <h2 className="text-3xl md:text-5xl font-serif font-black uppercase text-black">Operator Control</h2>
        <div className="flex items-center gap-3">
          <span className="bg-[#7B0000] text-white font-bold px-4 py-1 text-[10px] tracking-widest uppercase">Root Access</span>
          <span className="text-[10px] font-mono text-gray-400">SESSION: {Date.now().toString(16).toUpperCase()}</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
        <section className="bg-white space-y-8">
          <h3 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest border-b border-gray-100 pb-2">New Investigation</h3>
          <form onSubmit={handlePost} className="space-y-6">
            <div className="space-y-1">
              <label className="block text-[10px] font-bold text-gray-500 uppercase">Headlines</label>
              <input 
                value={form.title}
                onChange={e => setForm({...form, title: e.target.value})}
                className="w-full bg-gray-50 border-b-2 border-gray-200 p-4 text-sm font-sans focus:border-black outline-none transition-colors" 
                placeholder="Investigation Title..." required
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="block text-[10px] font-bold text-gray-500 uppercase">Category</label>
                <select 
                  value={form.tag}
                  onChange={e => setForm({...form, tag: e.target.value})}
                  className="w-full bg-gray-50 border-b-2 border-gray-200 p-4 text-sm font-sans focus:border-black outline-none transition-colors"
                >
                  <option>FINANCE</option>
                  <option>INFRA</option>
                  <option>POLITICS</option>
                  <option>ENERGY</option>
                  <option>SECURITY</option>
                </select>
              </div>
              <div className="space-y-1">
                <label className="block text-[10px] font-bold text-gray-500 uppercase">Budget Involved (₦)</label>
                <input 
                  type="number"
                  value={form.budget}
                  onChange={e => setForm({...form, budget: e.target.value})}
                  className="w-full bg-gray-50 border-b-2 border-gray-200 p-4 text-sm font-sans focus:border-black outline-none transition-colors" 
                  placeholder="Amount..."
                />
              </div>
            </div>
            <div className="space-y-1">
              <label className="block text-[10px] font-bold text-gray-500 uppercase">Clinical Summary</label>
              <textarea 
                value={form.summary}
                onChange={e => setForm({...form, summary: e.target.value})}
                className="w-full bg-gray-50 border-2 border-gray-100 p-4 text-sm font-sans focus:border-black outline-none h-40 transition-colors leading-relaxed" 
                placeholder="Enter clinical summary for the archives..." required
              />
            </div>
            <button className="w-full bg-black text-white font-black py-5 uppercase tracking-[0.3em] text-xs hover:bg-[#7B0000] transition-all">
              Commit to Archives
            </button>
          </form>
        </section>

        <section className="flex flex-col space-y-8">
          <h3 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest border-b border-gray-100 pb-2">Active Feed Registry</h3>
          <div className="flex-1 bg-zinc-900 p-6 border border-zinc-800 font-mono text-[10px] space-y-3 overflow-y-auto max-h-[500px] text-zinc-400">
            {investigations.length === 0 && <div className="text-zinc-700 italic">No investigations currently committed.</div>}
            {investigations.map((inv) => (
              <div key={inv.id} className="border-b border-zinc-800 pb-2 mb-2">
                <div className="flex justify-between items-center mb-1">
                   <span className="text-[#7B0000] font-bold">{inv.id}</span>
                   <span>{inv.timestamp}</span>
                </div>
                <div className="text-white font-bold truncate">{inv.title}</div>
                <div className="text-[8px] opacity-40 break-all">{inv.hash}</div>
              </div>
            ))}
            <div className="pt-4 border-t border-zinc-800 text-zinc-500">
              {logs.map((log, i) => (
                <div key={i} className="mb-1">[{new Date().toLocaleTimeString()}] > {log}</div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default AdminDashboard;
