import React, { useState, useEffect } from 'react';
import Terminal from './Terminal';
import IDCard from './IDCard';
import { FULL_NAME, TITLE, USER_NAME, HOST_NAME } from '../constants';

const Layout: React.FC = () => {
  const [time, setTime] = useState<string>("");

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTime(now.toLocaleString());
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="h-screen w-screen flex flex-col bg-black overflow-hidden font-mono text-green-500 selection:bg-green-900 selection:text-white">
      
      {/* Header Bar */}
      <header className="h-16 border-b border-green-900 flex items-center justify-between px-6 bg-black shrink-0 z-20">
        <div>
            <h1 className="text-xl md:text-2xl font-bold text-green-500 text-glow tracking-wide">{FULL_NAME}</h1>
            <p className="text-xs md:text-sm text-gray-500">{TITLE}</p>
        </div>
        <a 
          href="https://github.com/abdirahman" 
          target="_blank" 
          rel="noreferrer"
          className="text-xs md:text-sm text-green-700 hover:text-green-400 border border-green-900 px-3 py-1 rounded transition-colors hidden sm:block"
        >
          View Source ↗
        </a>
      </header>

      {/* Main Grid */}
      <main className="flex-1 flex flex-col md:flex-row overflow-hidden relative">
        
        {/* Left Panel (ID Card) - Hidden on small mobile, visible on larger */}
        <div className="hidden md:block w-[40%] border-r border-green-900/50 relative">
            <IDCard />
        </div>

        {/* Right Panel (Terminal) */}
        <div className="flex-1 h-full bg-black relative">
            <Terminal />
        </div>

      </main>

      {/* Footer Bar */}
      <footer className="h-8 border-t border-green-900 flex items-center justify-between px-4 text-xs bg-black shrink-0 text-green-800">
         <div className="flex gap-4">
             <span>{USER_NAME}@{HOST_NAME}:~$</span>
             <span className="hidden sm:inline">React 18</span>
             <span className="hidden sm:inline">Tailwind</span>
             <span className="hidden sm:inline">Gemini 2.5</span>
         </div>
         <div className="uppercase">
             {time}
         </div>
      </footer>
    </div>
  );
};

export default Layout;