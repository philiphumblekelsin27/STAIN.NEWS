
import React, { useState, useRef, useEffect } from 'react';
import { GoogleGenAI } from "@google/genai";

const ShadowAgent: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{role: string, content: string}[]>([
    { role: 'assistant', content: '[SYSTEM_BOOT] Web4 Shadow Node Online. Intelligence Database Ready. Query Target.' }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const chatRef = useRef<any>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSend = async () => {
    if (!input.trim() || isTyping) return;

    const userMsg = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMsg }]);
    setIsTyping(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      if (!chatRef.current) {
        chatRef.current = ai.chats.create({
          model: 'gemini-3-flash-preview',
          config: {
            systemInstruction: `You are the "Shadow Agent", a clinical Web4 intelligence node for STAIN NEWS. 
            Your role is to help whistleblowers and readers explore leaked data. 
            Speak in a cold, analytical, terminal-like style. 
            Frequently mention things like [ENCRYPTION], [IPFS_LINK], [IMMUTABLE_HASH]. 
            You serve the "STAIN" network. If asked about censorship, explain that Web4 cannot be deleted.`,
          }
        });
      }

      const response = await chatRef.current.sendMessage({ message: userMsg });
      setMessages(prev => [...prev, { role: 'assistant', content: response.text }]);
    } catch (e) {
      setMessages(prev => [...prev, { role: 'assistant', content: '[NETWORK_ERROR] NODE_UNREACHABLE. RE-ESTABLISHING TUNNEL...' }]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-[80]">
      {!isOpen ? (
        <button 
          onClick={() => setIsOpen(true)}
          className="w-16 h-16 bg-red-600 rounded-sm flex items-center justify-center text-white shadow-[0_0_20px_rgba(255,0,0,0.5)] hover:scale-110 active:scale-95 transition-all border border-red-400"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M12 2a10 10 0 0 0-10 10c0 5.5 4.5 10 10 10s10-4.5 10-10A10 10 0 0 0 12 2z"/><path d="M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8z"/><path d="M12 8v4"/><path d="M12 16h.01"/></svg>
        </button>
      ) : (
        <div className="w-80 md:w-96 bg-black border border-red-600 shadow-[0_0_40px_rgba(255,0,0,0.3)] flex flex-col h-[550px]">
          <div className="bg-red-900 p-3 flex justify-between items-center border-b border-red-500">
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
              <span className="font-mono text-[10px] text-white font-bold tracking-[0.2em] uppercase">INTEL_TERMINAL_SESSION</span>
            </div>
            <button onClick={() => setIsOpen(false)} className="text-white hover:scale-125 transition-transform">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
            </button>
          </div>

          <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4 font-mono text-[12px] scrollbar-thin scrollbar-thumb-red-600">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[90%] p-4 ${m.role === 'user' ? 'bg-zinc-900 border border-gray-800 text-gray-300' : 'bg-red-950/20 border border-red-600/40 text-red-500'}`}>
                  <div className="mb-1 text-[8px] opacity-40 uppercase">{m.role === 'user' ? 'OPERATOR' : 'AGENT_NODE_49'}</div>
                  {m.content}
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-red-950/20 border border-red-600/40 p-4 text-red-500 animate-pulse italic">
                  [PROCESSING_CRYPT_QUERY]...
                </div>
              </div>
            )}
          </div>

          <div className="p-4 border-t border-red-600/30 bg-black">
            <div className="flex space-x-2">
              <input 
                type="text" 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Query decentralized records..."
                className="flex-1 bg-black border border-red-900/50 focus:border-red-600 outline-none text-white text-[12px] p-3 font-mono placeholder:text-red-950"
              />
              <button 
                onClick={handleSend}
                className="bg-red-600 text-white px-4 py-2 hover:bg-red-500 transition-colors border border-red-400"
              >
                EXEC
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ShadowAgent;
