
import React, { useState, useEffect, useRef } from 'react';
import { GoogleGenAI } from "@google/genai";

interface SearchOverlayProps {
  isOpen: boolean;
  onClose: () => void;
}

const SearchOverlay: React.FC<SearchOverlayProps> = ({ isOpen, onClose }) => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<string | null>(null);
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const debounceTimer = useRef<number | null>(null);

  useEffect(() => {
    if (isOpen) {
      inputRef.current?.focus();
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
  }, [isOpen]);

  // Lightning-fast suggestions using 2.5 Flash-Lite
  useEffect(() => {
    if (query.length < 3) {
      setSuggestions([]);
      return;
    }

    if (debounceTimer.current) clearTimeout(debounceTimer.current);

    debounceTimer.current = window.setTimeout(async () => {
      try {
        const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
        const response = await ai.models.generateContent({
          model: 'gemini-flash-lite-latest',
          contents: `Provide 3 brief, single-line investigative keywords or targets related to: "${query}". Format as plain list. No intros.`,
          config: { temperature: 0.1 }
        });
        const list = response.text?.split('\n').filter(s => s.trim()).map(s => s.replace(/^\d+\.\s*/, '')) || [];
        setSuggestions(list);
      } catch (e) {
        console.error("Suggestion error", e);
      }
    }, 300);
  }, [query]);

  const handleSearch = async (e?: React.FormEvent, customQuery?: string) => {
    if (e) e.preventDefault();
    const activeQuery = customQuery || query;
    if (!activeQuery.trim()) return;

    setLoading(true);
    setResults(null);
    setSuggestions([]);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `You are the AI interface for STAIN NEWS. Searching: "${activeQuery}". Provide a gritty terminal log style summary of leaks.`,
        config: { temperature: 0.7 }
      });
      setResults(response.text);
    } catch (error) {
      setResults("[ERROR] UNABLE TO ACCESS SHADOW DATABASE.");
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-xl flex flex-col p-6 md:p-20 overflow-y-auto">
      <style>{`
        @keyframes glitch {
          0% { transform: translate(0); }
          20% { transform: translate(-2px, 2px); }
          40% { transform: translate(-2px, -2px); }
          60% { transform: translate(2px, 2px); }
          80% { transform: translate(2px, -2px); }
          100% { transform: translate(0); }
        }
        .glitch-btn:hover {
          animation: glitch 0.2s infinite;
          background-color: #7B0000;
          color: white;
          box-shadow: 2px 2px 0px #ff0000, -2px -2px 0px #00ffff;
          border-color: white;
        }
      `}</style>

      <button 
        onClick={onClose}
        className="absolute top-10 right-10 text-gray-500 hover:text-white transition-colors"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
      </button>

      <div className="max-w-4xl mx-auto w-full">
        <h2 className="text-3xl font-black text-red-600 mb-8 uppercase tracking-tighter">SEARCH_THE_SHADOWS</h2>
        
        <form onSubmit={handleSearch} className="mb-4">
          <div className="relative">
            <input 
              ref={inputRef}
              type="text" 
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="ENTER NAME OR MINISTRY..."
              className="w-full bg-transparent border-b-2 border-red-900 focus:border-red-600 text-3xl md:text-5xl font-mono text-white outline-none py-4 placeholder:text-red-900/30"
            />
          </div>
        </form>

        <div className="flex flex-wrap gap-2 mb-12">
          {suggestions.map((s, idx) => (
            <button 
              key={idx}
              onClick={() => { setQuery(s); handleSearch(undefined, s); }}
              className="glitch-btn text-[10px] font-mono px-3 py-1 bg-red-950/20 border border-red-900/50 text-red-400 transition-all duration-100"
            >
              DETECTED: {s}
            </button>
          ))}
        </div>

        <div className="font-mono text-sm leading-relaxed">
          {loading && (
            <div className="space-y-2 animate-pulse text-red-500">
              <p>&gt; RETRIEVING SHADOW DATA...</p>
            </div>
          )}

          {results && (
            <div className="bg-zinc-900/20 border border-gray-800 p-8 text-gray-300 whitespace-pre-wrap">
              <div className="mb-4 text-red-600 font-bold border-b border-red-900/30 pb-2">
                INTEL_LOG_RESULT: {query.toUpperCase()}
              </div>
              {results}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SearchOverlay;
