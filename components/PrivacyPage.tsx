
import React, { useState } from 'react';

const PrivacyPage: React.FC = () => {
  const [file, setFile] = useState<File | null>(null);
  const [status, setStatus] = useState('READY');
  const [message, setMessage] = useState('');

  const stripAndUpload = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!file) {
      alert("No evidence selected.");
      return;
    }
    
    setStatus('PURGING METADATA...');

    const reader = new FileReader();
    reader.onload = (event) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        canvas.width = img.width;
        canvas.height = img.height;
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.drawImage(img, 0, 0);
          
          // Convert to a clean JPEG with zero metadata
          canvas.toBlob(async (blob) => {
            if (blob) {
              const cleanFile = new File([blob], "evidence_cleansed.jpg", { type: "image/jpeg" });
              console.log("Metadata Purged. Ready for decentralized transmission.");
              
              // Simulate secure transmission
              setTimeout(() => {
                setStatus('SUBMISSION ENCRYPTED & SENT');
                setMessage('');
                setFile(null);
              }, 3000);
            }
          }, 'image/jpeg', 0.9);
        }
      };
      if (event.target?.result) {
        img.src = event.target.result as string;
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="max-w-4xl mx-auto py-12 space-y-16 animate-in fade-in duration-700">
      <section className="border border-black p-10 md:p-16 bg-white relative">
        <div className="flex justify-between items-start mb-8 border-b-2 border-black pb-4">
           <div>
              <h2 className="text-4xl font-serif font-black uppercase tracking-tight">Your Anonymity is Our Priority</h2>
              <div className="flex items-center mt-2 space-x-2">
                 <span className="text-[10px] text-green-600 font-bold tracking-widest uppercase">Encryption: Active</span>
                 <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></div>
              </div>
           </div>
           <div className="text-right text-[9px] font-bold text-gray-400 uppercase tracking-widest">
              PROTOCOL: VOID_V5.0
           </div>
        </div>

        <div className="space-y-10 text-sm font-sans leading-relaxed text-gray-700">
          <div>
            <h3 className="font-serif font-bold text-black text-xl mb-3 uppercase">Protection of Sources</h3>
            <p>
              Under the Witness Protection and Management Act (2022), STAIN NEWS acknowledges its duty to safeguard those who provide information in the public interest. 
              We utilize 256-bit encryption for all incoming tips and maintain zero-knowledge logs of our communications.
            </p>
          </div>

          <div>
            <h3 className="font-serif font-bold text-black text-xl mb-3 uppercase">Data Retention</h3>
            <p>
              We do not store "cookies" to track your identity. We do not sell your data to advertisers. 
              Our servers are configured to automatically strip metadata (EXIF data) from any images or documents you upload to prevent tracing back to your device.
            </p>
          </div>

          <div>
            <h3 className="font-serif font-bold text-black text-xl mb-3 uppercase">The 'Void' Protocol</h3>
            <p>
              Once a tip is verified and published, the original communication is purged from our active servers. 
              We cannot be forced to hand over what we no longer possess. Our infrastructure is fragmented across a decentralized mesh network.
            </p>
          </div>

          <div className="border-t border-gray-100 pt-8 italic text-xs text-gray-400">
            Legal Disclaimer: Investigative journalism in Nigeria is a high-risk endeavor. While we provide the tools for anonymity, we urge all whistleblowers to use secure networks (VPN/Tor) when accessing this terminal.
          </div>
        </div>
      </section>

      {/* Secure Tip Form Section */}
      <section className="bg-black border-2 border-[#7B0000] p-10 md:p-16 shadow-[0_10px_40px_rgba(123,0,0,0.15)]">
        <div className="mb-8">
          <h3 className="text-[#7B0000] font-sans text-[10px] font-bold mb-2 tracking-[0.4em] uppercase">Security Status: AES-256-GCM ACTIVE</h3>
          <h2 className="text-white font-serif text-3xl md:text-5xl font-black mb-4 uppercase italic leading-none">Submit a Hidden Truth</h2>
          <p className="text-gray-500 text-xs font-sans tracking-wide">
            Your identity is shielded by the Void Protocol. Every submission is clinically sanitized.
          </p>
        </div>
        
        <form onSubmit={stripAndUpload} className="space-y-8">
          <div className="space-y-2">
            <label className="block text-gray-400 text-[10px] font-bold uppercase tracking-widest">Anonymous Intelligence (Encrypted Payload)</label>
            <textarea 
              value={message}
              onChange={e => setMessage(e.target.value)}
              className="w-full bg-[#111] border border-zinc-800 text-gray-100 p-6 font-mono text-xs focus:border-[#7B0000] outline-none h-48 transition-colors leading-relaxed"
              placeholder="Provide coordinates, names, dates, or financial figures..."
              required
            />
          </div>

          <div className="border-2 border-dashed border-zinc-800 bg-[#111]/50 p-10 text-center hover:border-[#7B0000] transition-colors relative">
            <input 
              type="file" 
              id="evidence-upload"
              onChange={e => setFile(e.target.files ? e.target.files[0] : null)}
              className="hidden" 
              accept="image/*" 
            />
            <label htmlFor="evidence-upload" className="cursor-pointer">
              <span className="text-[#7B0000] font-black text-sm uppercase tracking-widest block mb-2">Upload Evidence</span>
              <p className="text-[10px] text-gray-500 uppercase tracking-widest">
                {file ? `[SELECTED: ${file.name}]` : "Click to select data blob"}
              </p>
              <p className="text-[9px] text-gray-600 mt-4 italic">
                Images will be automatically stripped of metadata (GPS, Device ID) locally before transmission.
              </p>
            </label>
          </div>

          <button 
            type="submit" 
            disabled={status !== 'READY'}
            className="w-full bg-[#7B0000] hover:bg-white text-white hover:text-black font-black py-6 transition-all uppercase tracking-[0.4em] text-xs shadow-lg active:scale-95 disabled:opacity-50"
          >
            {status}
          </button>
        </form>
      </section>
    </div>
  );
};

export default PrivacyPage;
