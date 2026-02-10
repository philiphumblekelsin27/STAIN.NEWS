
import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { UIContext } from '../App';

interface HeaderProps {
  nodeId: string;
}

const Header: React.FC<HeaderProps> = ({ nodeId }) => {
  const { lowBandwidth, toggleBandwidth = () => {} } = useContext(UIContext) as any;

  return (
    <header className="bg-black border-b border-red-900/40 px-6 py-4 flex flex-col md:flex-row justify-between items-center gap-4 no-print">
      <div className="flex items-center space-x-6">
        <Link to="/" className="group flex items-center gap-4">
           <img 
            src="logo.png" 
            alt="STAIN NEWS" 
            className="h-10 w-auto brightness-0 invert opacity-80 group-hover:opacity-100 transition-opacity" 
           />
           <div className="hidden sm:flex flex-col border-l border-zinc-800 pl-4">
              <h1 className="font-serif text-lg text-white font-black tracking-tighter uppercase leading-none">STAIN <span className="text-red-600">NEWS</span></h1>
              <div className="flex items-center space-x-2 text-[7px] font-mono mt-1">
                 <span className="bg-red-600 text-white px-1 font-bold">SOVEREIGN_INTEL</span>
                 <span className="text-gray-600 tracking-widest">P2P_DNS_ACTIVE</span>
              </div>
           </div>
        </Link>
        <div className="hidden lg:block border-l border-zinc-800 pl-6 h-8 flex flex-col justify-center">
           <span className="text-[8px] text-gray-600 uppercase tracking-widest leading-none">NODE_UPLINK</span>
           <span className="text-[10px] text-red-600 font-bold animate-pulse tracking-tighter">{nodeId}</span>
        </div>
      </div>

      <div className="flex items-center space-x-6">
        <nav className="flex space-x-6">
           <Link to="/?tab=vault" className="text-[10px] font-mono text-gray-500 hover:text-red-600 transition-colors tracking-widest">VAULT</Link>
           <Link to="/?tab=void" className="text-[10px] font-mono text-gray-500 hover:text-red-600 transition-colors tracking-widest">VOID</Link>
        </nav>
        <button 
          onClick={toggleBandwidth}
          className={`text-[8px] font-mono border px-3 py-1 transition-all tracking-widest ${lowBandwidth ? 'bg-red-600 border-red-600 text-white' : 'border-zinc-800 text-gray-600 hover:text-red-600 hover:border-red-600'}`}
        >
          {lowBandwidth ? 'MODE:LOW_BAND' : 'MODE:FULL_TERM'}
        </button>
      </div>
    </header>
  );
};

export default Header;
