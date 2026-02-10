
import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar: React.FC = () => {
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const menu = [
    { name: 'HOME', path: '/', tab: 'REPORTS' },
    { name: 'INVESTIGATIONS', path: '/', tab: 'DIGITAL_VAULT' },
    { name: 'GLOBAL INTEL', path: '/', tab: 'REPORTS' },
    { name: 'SUBMIT EVIDENCE', path: '/', tab: 'TIP_OFF' },
    { name: 'ADMIN', path: '/admin' },
  ];

  const getActiveTab = () => {
    const params = new URLSearchParams(location.search);
    return params.get('tab') || 'REPORTS';
  };

  const activeTab = getActiveTab();

  return (
    <nav className="bg-white border-b border-black py-4 md:py-8 no-print sticky top-0 md:relative z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center">
          {/* Logo Section */}
          <Link to="/" className="mb-4 md:mb-8 group">
            <div className="text-center flex flex-col items-center">
              <img 
                src="logo.png" 
                alt="STAIN NEWS" 
                className="h-20 md:h-48 w-auto object-contain transition-transform duration-700 group-hover:scale-105"
              />
              <div className="mt-2 md:mt-4 text-[8px] md:text-[10px] font-sans font-bold tracking-[0.4em] md:tracking-[0.6em] text-gray-400 uppercase">
                Sovereign_Intelligence_Network
              </div>
            </div>
          </Link>
          
          {/* Mobile Menu Toggle */}
          <button 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden flex flex-col items-center justify-center space-y-1.5 py-4 w-full border-t border-gray-100 mt-2"
          >
            <div className={`h-0.5 bg-black transition-all duration-300 ${isMenuOpen ? 'w-6 rotate-45 translate-y-2' : 'w-8'}`}></div>
            <div className={`h-0.5 bg-black transition-all duration-300 ${isMenuOpen ? 'opacity-0' : 'w-8'}`}></div>
            <div className={`h-0.5 bg-black transition-all duration-300 ${isMenuOpen ? 'w-6 -rotate-45 -translate-y-2' : 'w-8'}`}></div>
            <span className="text-[10px] font-black tracking-widest mt-1 uppercase">{isMenuOpen ? 'Close_Gate' : 'Open_Terminal_Menu'}</span>
          </button>

          {/* Navigation Links */}
          <div className={`${isMenuOpen ? 'flex' : 'hidden'} md:flex w-full border-t border-gray-100 pt-4 md:pt-8 flex-col md:flex-row justify-center items-center space-y-4 md:space-y-0 md:space-x-8 lg:space-x-12 pb-4 md:pb-0`}>
            {menu.map((item) => (
              <Link 
                key={item.name}
                to={item.tab ? `${item.path}?tab=${item.tab}` : item.path}
                onClick={() => setIsMenuOpen(false)}
                className={`text-[11px] font-bold tracking-[0.2em] md:tracking-widest uppercase transition-all hover:text-[#7B0000] relative group/link text-center ${
                  (location.pathname === item.path && item.tab === activeTab) || (location.pathname === item.path && !item.tab && !location.search)
                  ? 'text-[#7B0000]' 
                  : 'text-gray-500'
                }`}
              >
                {item.name}
                <span className={`hidden md:block absolute -bottom-1 left-0 w-0 h-0.5 bg-[#7B0000] transition-all duration-300 group-hover/link:w-full ${
                  (location.pathname === item.path && item.tab === activeTab) || (location.pathname === item.path && !item.tab && !location.search)
                  ? 'w-full' 
                  : ''
                }`}></span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
