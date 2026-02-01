
import React, { useState } from 'react';
import { Layout } from './components/Layout';
import { AnalysisCard } from './components/AnalysisCard';
import { UnderConstruction } from './components/UnderConstruction';
import { AppState, NavTab, AnalysisReport, GamePhase } from './types';
import { generateTacticalReport } from './services/geminiService';
import { fetchLiveMatch } from './services/riotService';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<NavTab>('ACCUEIL');
  const [appState, setAppState] = useState<AppState>(AppState.IDLE);
  const [riotId, setRiotId] = useState('');
  const [report, setReport] = useState<AnalysisReport | null>(null);
  const [playerChampion, setPlayerChampion] = useState('');
  const [error, setError] = useState<string | null>(null);

  const handleRiotSync = async () => {
    if (!riotId.includes('#')) {
      setError("Format 'Nom#Tag' requis (ex: Player#EUW).");
      return;
    }
    const [gameName, tagline] = riotId.split('#');
    setAppState(AppState.ANALYZING);
    setError(null);

    try {
      const matchData = await fetchLiveMatch(gameName.trim(), tagline.trim(), 'euw1');
      setPlayerChampion(matchData.playerChampion);
      const rep = await generateTacticalReport(matchData);
      setReport(rep);
      setAppState(AppState.RESULT);
    } catch (err: any) {
      setError(err.message || "Erreur de synchronisation Riot.");
      setAppState(AppState.ERROR);
    }
  };

  const getPhaseStyles = (phase?: GamePhase) => {
    switch (phase) {
      case 'EARLY': return 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30';
      case 'MID': return 'bg-amber-500/20 text-amber-400 border-amber-500/30';
      case 'LATE': return 'bg-rose-500/20 text-rose-400 border-rose-500/30';
      default: return 'bg-blue-500/20 text-blue-400 border-blue-500/30';
    }
  };

  const renderDashboard = () => {
    if (appState === AppState.IDLE || appState === AppState.ERROR) {
      return (
        <div className="py-32 text-center animate-fade-in">
          <div className="inline-block mb-10 p-4 bg-blue-600/10 border border-blue-500/20 rounded-3xl rotate-3">
             <i className="fas fa-microchip text-4xl text-blue-500"></i>
          </div>
          <h2 className="text-7xl font-black uppercase italic text-white mb-6 tracking-tighter">Tactical <span className="text-blue-500">Sync</span></h2>
          <p className="text-slate-500 font-medium italic mb-12 max-w-xl mx-auto">Analyse ta draft en temps réel grâce à l'IA Challenger. Détecte les failles adverses avant le début du match.</p>
          
          <div className="max-w-xl mx-auto p-10 bg-slate-900/50 border border-slate-800 rounded-[3rem] shadow-2xl backdrop-blur-sm">
            <div className="flex flex-col gap-6">
              <input 
                type="text" 
                placeholder="Pseudo#Tag" 
                className="w-full bg-slate-950 border border-slate-800 p-6 rounded-2xl text-white font-bold outline-none focus:border-blue-500 text-xl text-center"
                value={riotId}
                onChange={e => setRiotId(e.target.value)}
              />
              <button onClick={handleRiotSync} className="w-full py-6 bg-blue-600 text-white rounded-2xl font-black uppercase italic tracking-[0.2em] hover:brightness-110 active:scale-95 transition-all text-lg shadow-xl shadow-blue-600/20">
                Lancer l'Analyse Live
              </button>
            </div>
            {error && <p className="mt-6 text-rose-500 font-bold italic text-sm">{error}</p>}
          </div>
        </div>
      );
    }

    if (appState === AppState.ANALYZING) {
      return (
        <div className="py-48 text-center animate-fade-in">
          <div className="relative inline-block w-24 h-24 mb-10">
            <div className="absolute inset-0 border-8 border-blue-500/10 rounded-full"></div>
            <div className="absolute inset-0 border-8 border-t-blue-500 rounded-full animate-spin shadow-[0_0_20px_rgba(59,130,246,0.5)]"></div>
          </div>
          <p className="text-4xl font-black uppercase italic text-white tracking-widest animate-pulse">Scanning Draft...</p>
        </div>
      );
    }

    if (appState === AppState.RESULT && report) {
      return (
        <div className="space-y-12 animate-fade-in-up pb-32">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 border-b border-slate-800 pb-10">
            <div className="text-left">
              <div className="flex items-center gap-4 mb-3">
                <span className="text-[10px] font-black uppercase tracking-[0.4em] text-blue-500">Tactical Co-Pilot</span>
                <div className={`px-4 py-1.5 rounded-full border text-[9px] font-black tracking-widest uppercase ${getPhaseStyles(report.gamePhase)} shadow-lg`}>
                  Phase: {report.gamePhase}
                </div>
              </div>
              <h2 className="text-7xl md:text-9xl font-black uppercase italic text-white tracking-tighter leading-none">
                {playerChampion}
              </h2>
            </div>
            <button onClick={() => setAppState(AppState.IDLE)} className="px-10 py-4 bg-slate-900 border border-slate-800 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] hover:text-blue-500 transition-all">
              Nouvelle Analyse
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnalysisCard title="Win Condition" icon="fa-trophy" content={report.winCondition} colorClass="bg-emerald-500/20 text-emerald-500" />
            <AnalysisCard title="Danger Prioritaire" icon="fa-skull" content={report.dangerPrioritaire} colorClass="bg-rose-500/20 text-rose-500" />
            <AnalysisCard title="Power Spike" icon="fa-bolt" content={report.powerSpike} colorClass="bg-amber-500/20 text-amber-500" />
            <AnalysisCard title="Micro Matchup" icon="fa-fist-raised" content={report.microMatchup} colorClass="bg-blue-500/20 text-blue-500" />
            <AnalysisCard title="Erreur à Éviter" icon="fa-triangle-exclamation" content={report.erreurAEviter} colorClass="bg-orange-500/20 text-orange-500" />
            <AnalysisCard title="Maillon Faible" icon="fa-crosshairs" content={report.maillonFaible} colorClass="bg-slate-500/20 text-slate-300" />
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <Layout activeTab={activeTab} onTabChange={setActiveTab}>
      <div className="w-full max-w-7xl mx-auto px-6">
        {activeTab === 'ACCUEIL' && renderDashboard()}
        {activeTab === 'PROFIL' && <UnderConstruction title="Profil Utilisateur" />}
      </div>
    </Layout>
  );
};

export default App;
