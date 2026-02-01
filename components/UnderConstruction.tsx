
import React from 'react';

interface UnderConstructionProps {
  title: string;
}

export const UnderConstruction: React.FC<UnderConstructionProps> = ({ title }) => {
  return (
    <div className="flex flex-col items-center justify-center py-40 px-6 text-center space-y-8 animate-fade-in">
      <div className="w-24 h-24 bg-blue-600/10 rounded-[2rem] flex items-center justify-center border border-blue-500/20 rotate-12 group-hover:rotate-0 transition-transform">
        <i className="fas fa-tools text-4xl text-blue-500"></i>
      </div>
      <div className="space-y-4">
        <h2 className="text-4xl font-black uppercase italic text-white tracking-tighter">
          {title} <br/> <span className="text-blue-500">En Construction</span>
        </h2>
        <p className="text-slate-500 max-w-md mx-auto font-medium italic">
          Nos ingénieurs Challenger travaillent sur cette fonctionnalité. <br/> Reviens lors du prochain patch.
        </p>
      </div>
      <div className="flex gap-4">
        <div className="px-6 py-2 bg-slate-900 border border-slate-800 rounded-full text-[10px] font-black uppercase tracking-widest text-slate-500">
          Status: Deployment 14.5
        </div>
      </div>
    </div>
  );
};
