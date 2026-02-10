
import React, { useState, useRef, useEffect } from 'react';
import { GoogleGenAI } from "@google/genai";

const TruthSeeker: React.FC = () => {
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<{ cmd: string; out: string }[]>([
    { cmd: 'sys --init', out: 'STAIN_SOVEREIGN_NODE_v10.0.0 READY. SECURE SESSION ESTABLISHED.' }
  ]);
  const [isProcessing, setIsProcessing] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [history, isProcessing]);

  const runCommand = async () => {
    if (!input.trim() || isProcessing) return;

    const cmd = input;
    setInput('');
    setIsProcessing(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3-pro-preview',
        contents: `You are the STAIN NEWS Sovereign Truth-Seeker. A user input the command: "${cmd}". 
        Respond in a minimalist terminal style. If they ask about corruption, contractors, or specific news like "Abuja ghost projects", 
        use your knowledge to provide a "Verified Intel" summary. 
        Format with [INTEL_FOUND] or [SEARCHING_LEDGER]. Be gritty and sovereign.`,
        config: { temperature: 0.1 }
      });
      setHistory(prev => [...prev, { cmd, out: response.text }]);
    } catch (e) {
      setHistory(prev => [...prev, { cmd, out: '[ERROR] UNABLE TO ACCESS DECENTRALIZED DB. REBOOTING NODE.' }]);
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="border border-[#00FF41]/40 bg-black p-6 font-mono text-sm h-[400px] flex flex-col">
      <div className="flex justify-between items-center border-b border-[#00FF41]/20 pb-3 mb-4">
        <h2 className="text-[#FF0000] font-bebas text-2xl tracking-widest red-glow">NEURAL_COMMAND_CONSOLE</h2>
        <span className="text-[10px] opacity-50 uppercase">Session_0x71...f9a</span>
      </div>

      <div ref={scrollRef} className="flex-1 overflow-y-auto space-y-4 mb-4 scrollbar-thin scrollbar-thumb-[#00FF41]/20">
        {history.map((item, i) => (
          <div key={i}>
            <div className="flex space-x-2 text-[#00FF41]/40">
              <span>$</span>
              <span>{item.cmd}</span>
            </div>
            <div className="pl-4 mt-1 text-gray-300 whitespace-pre-wrap border-l border-[#00FF41]/10 ml-1">
              {item.out}
            </div>
          </div>
        ))}
        {isProcessing && (
          <div className="animate-pulse text-[#00FF41] flex items-center">
            <span className="mr-2">&gt;</span> SEEKING_TRUTH_IN_VOID...
          </div>
        )}
      </div>

      <div className="flex items-center space-x-2 border-t border-[#00FF41]/20 pt-4">
        <span className="text-[#00FF41] font-bold">$</span>
        <input 
          type="text" 
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && runCommand()}
          className="flex-1 bg-transparent outline-none text-[#00FF41] caret-[#FF0000]"
          placeholder="ENTER COMMAND (e.g. query --contractors 'abuja')"
          autoFocus
        />
      </div>
    </div>
  );
};

export default TruthSeeker;
