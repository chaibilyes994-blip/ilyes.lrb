
import React from 'react';

export const Roadmap: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto py-24 px-6 space-y-20 animate-fade-in">
      <div className="text-center space-y-6">
        <h2 className="text-5xl font-black uppercase italic text-white tracking-tighter">
          Beta <span className="text-blue-500">Libre & Illimitée</span>
        </h2>
        <p className="text-slate-400 text-lg font-medium italic max-w-2xl mx-auto leading-relaxed">
          Expert Challenger est actuellement en phase de test intensif. Pour soutenir la communauté LoL, toutes les fonctionnalités premium sont 100% gratuites pendant la durée de la bêta.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-12">
        <div className="bg-slate-900/50 border border-slate-800 rounded-[2.5rem] p-10 relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
            <i className="fas fa-rocket text-9xl"></i>
          </div>
          <h3 className="text-2xl font-black uppercase italic text-white mb-8">Roadmap de Déploiement</h3>
          <div className="space-y-8">
            <div className="flex gap-6">
              <div className="flex-shrink-0 w-12 h-12 rounded-2xl bg-emerald-500/20 flex items-center justify-center border border-emerald-500/30">
                <i className="fas fa-check text-emerald-500"></i>
              </div>
              <div>
                <h4 className="text-lg font-bold text-white uppercase italic mb-1">Phase 1 : Core Engine (Actuel)</h4>
                <p className="text-slate-400 text-sm">Synchronisation temps réel Riot API, Analyse de draft Gemini 3.0 Pro, Historique tactique illimité.</p>
              </div>
            </div>
            
            <div className="flex gap-6">
              <div className="flex-shrink-0 w-12 h-12 rounded-2xl bg-blue-600/20 flex items-center justify-center border border-blue-500/30">
                <i className="fas fa-clock text-blue-500"></i>
              </div>
              <div>
                <h4 className="text-lg font-bold text-white uppercase italic mb-1">Phase 2 : Overlay & Timings (Bientôt)</h4>
                <p className="text-slate-400 text-sm">Overlay léger in-game pour les power spikes et rappels d'objectifs sans tab-out.</p>
              </div>
            </div>

            <div className="flex gap-6">
              <div className="flex-shrink-0 w-12 h-12 rounded-2xl bg-slate-800 flex items-center justify-center border border-slate-700">
                <i className="fas fa-lock text-slate-500"></i>
              </div>
              <div>
                <h4 className="text-lg font-bold text-slate-500 uppercase italic mb-1">Phase 3 : Coaching IA Dynamique</h4>
                <p className="text-slate-400 text-sm">Analyse post-game approfondie avec détection automatique des erreurs de placement et de tempo.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-blue-600/10 border border-blue-500/20 p-8 rounded-3xl text-center">
          <p className="text-xs font-black uppercase tracking-[0.3em] text-blue-400">Aucune carte bancaire requise. Zéro abonnement.</p>
        </div>
      </div>
    </div>
  );
};
