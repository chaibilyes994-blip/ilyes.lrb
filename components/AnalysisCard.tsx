
import React from 'react';

interface AnalysisCardProps {
  title: string;
  icon: string;
  content: string;
  colorClass: string;
}

export const AnalysisCard: React.FC<AnalysisCardProps> = ({ title, icon, content, colorClass }) => {
  // Sécurité : Si le contenu est vide ou non défini, on affiche un message par défaut
  const safeContent = content && content.length > 0 ? content : "Information tactique en attente de traitement...";

  return (
    <div className="group h-full bg-slate-900/40 border border-slate-800/50 rounded-[2.5rem] p-8 hover:border-blue-500/30 hover:bg-slate-900/60 transition-all shadow-xl backdrop-blur-sm relative overflow-hidden ring-1 ring-white/5">
      <div className="flex items-center gap-4 mb-8">
        <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${colorClass} shadow-inner`}>
          <i className={`fas ${icon} text-xl`}></i>
        </div>
        <h3 className="text-xs font-black uppercase tracking-[0.2em] text-slate-500 group-hover:text-white transition-colors">{title}</h3>
      </div>
      
      <p className="text-slate-200 leading-relaxed font-bold text-lg md:text-xl italic tracking-tight min-h-[4rem]">
        {safeContent}
      </p>

      {/* Decorative icon background */}
      <div className="absolute -bottom-4 -right-4 p-4 opacity-[0.03] group-hover:opacity-[0.07] transition-opacity">
        <i className={`fas ${icon} text-9xl`}></i>
      </div>
      
      {/* Hover accent line */}
      <div className="absolute bottom-0 left-0 w-0 h-1 bg-gradient-to-r from-transparent via-blue-500 to-transparent group-hover:w-full transition-all duration-700"></div>
    </div>
  );
};
