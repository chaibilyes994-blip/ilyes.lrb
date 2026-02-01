
import React, { useState, useMemo } from 'react';
import { POPULAR_CHAMPIONS } from '../constants';

interface ChampionSelectorProps {
  label: string;
  value: string;
  onChange: (val: string) => void;
  tier?: string;
  rank?: string;
  winrate?: number;
}

const getChampionImageUrl = (name: string) => {
  if (!name || name === "Select Champion...") return '';
  const formattedName = name
    .replace(/\s+/g, '')
    .replace("'", '')
    .replace("&", '')
    .replace(".", '');
  
  let finalName = formattedName;
  if (name === "Nunu & Willump") finalName = "Nunu";
  if (name === "Renata Glasc") finalName = "Renata";
  if (name === "Wukong") finalName = "MonkeyKing";
  
  return `https://ddragon.leagueoflegends.com/cdn/14.3.1/img/champion/${finalName}.png`;
};

export const ChampionSelector: React.FC<ChampionSelectorProps> = ({ label, value, onChange, tier, rank, winrate }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [isOpen, setIsOpen] = useState(false);

  const filteredChampions = useMemo(() => {
    return POPULAR_CHAMPIONS.filter(c => 
      c.toLowerCase().includes(searchTerm.toLowerCase())
    ).slice(0, 8);
  }, [searchTerm]);

  const currentImg = getChampionImageUrl(value);

  return (
    <div className="relative w-full group">
      <div className="flex justify-between items-end mb-1">
        <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest group-hover:text-blue-400 transition-colors">
          {label}
        </label>
        {tier && (
          <span className="text-[9px] font-mono font-bold text-slate-400">
            {tier} {rank} {winrate !== undefined && <span className={winrate > 50 ? 'text-emerald-500' : 'text-rose-500'}>({winrate}%)</span>}
          </span>
        )}
      </div>
      <div 
        onClick={() => setIsOpen(!isOpen)}
        className={`w-full h-12 px-3 bg-slate-900 border ${isOpen ? 'border-blue-500 ring-1 ring-blue-500/50' : 'border-slate-800'} rounded-lg cursor-pointer hover:border-slate-600 transition-all flex items-center gap-3 overflow-hidden shadow-inner`}
      >
        <div className="w-8 h-8 rounded bg-slate-800 overflow-hidden flex-shrink-0 border border-slate-700">
          {currentImg ? (
            <img src={currentImg} alt={value} className="w-full h-full object-cover" />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
                <i className="fas fa-question text-[10px] text-slate-600"></i>
            </div>
          )}
        </div>
        <span className={`flex-1 truncate text-sm font-semibold ${value ? "text-slate-100" : "text-slate-500 italic"}`}>
          {value || "Select..."}
        </span>
        <i className={`fas fa-chevron-down text-[10px] text-slate-600 transition-transform ${isOpen ? 'rotate-180 text-blue-500' : ''}`}></i>
      </div>

      {isOpen && (
        <div className="absolute z-[100] w-full mt-2 bg-slate-900 border border-slate-700 rounded-xl shadow-2xl overflow-hidden animate-fade-in">
          <div className="p-2 bg-slate-950/50 border-b border-slate-800">
            <input
              type="text"
              placeholder="Search Champion..."
              className="w-full bg-slate-900 text-xs text-slate-100 p-2.5 rounded-lg outline-none border border-slate-800 focus:border-blue-500 transition-all"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              autoFocus
            />
          </div>
          <div className="max-h-60 overflow-y-auto custom-scrollbar">
            {filteredChampions.map(c => (
              <div 
                key={c}
                onClick={() => {
                  onChange(c);
                  setIsOpen(false);
                  setSearchTerm('');
                }}
                className="px-3 py-2.5 text-xs text-slate-400 hover:bg-blue-600/20 hover:text-blue-400 cursor-pointer transition-all flex items-center gap-3 border-b border-slate-800/50 last:border-0"
              >
                <img src={getChampionImageUrl(c)} alt={c} className="w-6 h-6 rounded-sm bg-slate-800" />
                <span className="font-bold">{c}</span>
              </div>
            ))}
            {filteredChampions.length === 0 && (
              <div className="px-3 py-4 text-xs text-slate-500 text-center italic">No tactical data</div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
