
import React from 'react';
import { NavTab } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  activeTab: NavTab;
  onTabChange: (tab: NavTab) => void;
}

export const Layout: React.FC<LayoutProps> = ({ children, activeTab, onTabChange }) => {
  return (
    <div className="min-h-screen flex flex-col items-center bg-slate-950 text-slate-100 selection:bg-blue-500 selection:text-white">
      <header className="w-full py-6 px-10 border-b border-white/5 bg-slate-950/80 backdrop-blur-2xl sticky top-0 z-[100]">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-4 cursor-pointer group" onClick={() => onTabChange('ACCUEIL')}>
            <div className="w-12 h-12 rounded-xl border-2 border-blue-500 flex items-center justify-center group-hover:bg-blue-600 transition-all duration-500 shadow-[0_0_15px_rgba(59,130,246,0.3)]">
              <i className="fas fa-robot text-blue-500 group-hover:text-white text-xl"></i>
            </div>
            <div>
              <h1 className="text-2xl font-black tracking-tighter text-white uppercase italic leading-none">
                EXPERT <span className="text-blue-500">CHALLENGER</span>
              </h1>
              <p className="text-[9px] text-slate-500 font-mono font-bold tracking-[0.3em] uppercase mt-1">LoL Tactical Co-pilot</p>
            </div>
          </div>
          
          <nav className="hidden lg:flex gap-10 text-[11px] font-black uppercase tracking-[0.3em] text-slate-400">
            {[
              { id: 'ACCUEIL', label: 'Dashboard' },
              { id: 'PROFIL', label: 'Profil' }
            ].map((tab) => (
              <button 
                key={tab.id}
                onClick={() => onTabChange(tab.id as NavTab)} 
                className={`hover:text-white transition-all relative py-2 ${activeTab === tab.id ? 'text-blue-500' : ''}`}
              >
                {tab.label}
                {activeTab === tab.id && <div className="absolute bottom-0 left-0 w-full h-0.5 bg-blue-500 animate-fade-in shadow-[0_0_10px_rgba(59,130,246,0.5)]"></div>}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-6">
             <div className="hidden xl:flex items-center gap-2 px-4 py-2 bg-emerald-500/10 border border-emerald-500/20 rounded-full">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></div>
                <span className="text-[10px] font-black uppercase tracking-widest text-emerald-500">API Status: Stable</span>
             </div>
             <button className="px-6 py-2.5 rounded-xl bg-blue-600 text-white text-[10px] font-black uppercase tracking-widest hover:brightness-110 transition-all shadow-lg shadow-blue-600/20">
              Challenger Pro
            </button>
          </div>
        </div>
      </header>
      
      <main className="w-full flex-grow">
        {children}
      </main>

      <footer className="w-full py-12 border-t border-white/5 bg-slate-950 text-slate-500 text-center">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-left">
            <h4 className="text-white font-black uppercase italic text-sm mb-1">Expert Challenger</h4>
            <p className="text-[10px] font-medium opacity-50 uppercase tracking-widest">Designed for competition.</p>
          </div>
          <div className="flex gap-8 text-xl">
            <i className="fab fa-discord hover:text-blue-400 cursor-pointer transition-colors"></i>
            <i className="fab fa-twitter hover:text-blue-400 cursor-pointer transition-colors"></i>
            <i className="fab fa-github hover:text-blue-400 cursor-pointer transition-colors"></i>
          </div>
          <div className="text-right">
            <p className="text-[10px] font-bold uppercase tracking-widest">© 2025 LOLRB.GG</p>
            <p className="text-[9px] opacity-30 mt-1 italic max-w-xs ml-auto">Expert Challenger isn't endorsed by Riot Games and doesn't reflect the views or opinions of Riot Games.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};
