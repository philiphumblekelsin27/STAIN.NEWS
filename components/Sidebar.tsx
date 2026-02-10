
import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Sidebar: React.FC<{ isOpen: boolean; onToggle: () => void }> = ({ isOpen, onToggle }) => {
  const location = useLocation();

  const menu = [
    { name: 'TERMINAL', path: '/', icon: '⧉' },
    { name: 'VAULT', path: '/?tab=vault', icon: '📁' },
    { name: 'VOID', path: '/?tab=void', icon: 'ø' },
    { name: 'ADMIN', path: '/admin', icon: '⚙' },
  ];

  return (
    <aside className={`fixed top-0 left-0 h-full bg-black border-r border-zinc-900 transition-all duration-300 z-50 flex flex-col no-print ${isOpen ? 'w-64' : 'w-16'}`}>
      <div className="p-4 border-b border-zinc-900 flex items-center justify-between overflow-hidden">
        {isOpen ? (
          <img 
            src="logo.png" 
            alt="STAIN" 
            className="h-10 w-auto object-contain brightness-0 invert opacity-90" 
          />
        ) : (
          <div className="w-full flex justify-center">
            <img 
              src="logo.png" 
              alt="S" 
              className="h-8 w-auto object-contain brightness-0 invert" 
            />
          </div>
        )}
        {isOpen && (
          <button onClick={onToggle} className="text-zinc-600 hover:text-red-600 transition-colors px-2 font-bold text-xl">
            «
          </button>
        )}
      </div>

      {!isOpen && (
        <button onClick={onToggle} className="w-full py-4 text-zinc-600 hover:text-red-600 transition-colors text-xl">
          »
        </button>
      )}

      <nav className="flex-1 py-6">
        {menu.map((item) => (
          <Link 
            key={item.name}
            to={item.path}
            className={`flex items-center space-x-4 px-6 py-4 transition-all group ${location.pathname === item.path ? 'bg-zinc-900 border-r-4 border-red-600 text-white' : 'hover:bg-zinc-900 text-zinc-500'}`}
          >
            <span className={`text-xl ${location.pathname === item.path ? 'text-red-600' : 'text-zinc-700 group-hover:text-red-600'}`}>
              {item.icon}
            </span>
            {isOpen && (
              <span className="text-[10px] font-bold tracking-widest uppercase group-hover:text-white transition-colors">
                {item.name}
              </span>
            )}
          </Link>
        ))}
      </nav>

      <div className="p-6 border-t border-zinc-900">
        <div className={`flex flex-col space-y-3 ${isOpen ? '' : 'items-center'}`}>
          <div className="w-2 h-2 bg-red-600 rounded-full animate-pulse shadow-[0_0_8px_rgba(255,0,0,0.8)]"></div>
          {isOpen && (
            <div className="flex flex-col">
              <span className="text-[8px] font-mono text-zinc-600 tracking-tighter uppercase">UPLINK_STABLE</span>
              <span className="text-[9px] font-mono text-red-900">PEER_492_SOVEREIGN</span>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
