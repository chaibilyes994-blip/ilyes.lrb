
import React from 'react';
import { UserProfile, NavTab } from '../types';

interface ProfilePageProps {
  user: UserProfile | null;
  onNavigate: (tab: NavTab) => void;
  onGoogleLogin: () => void;
  onRiotLink: () => void;
  onLogout: () => void;
}

export const ProfilePage: React.FC<ProfilePageProps> = ({ user, onNavigate, onGoogleLogin, onRiotLink, onLogout }) => {
  if (!user) {
    return (
      <div className="max-w-4xl mx-auto py-40 px-6 text-center space-y-12 animate-fade-in">
        <h2 className="text-5xl font-black uppercase italic text-white leading-tight">Accès <span className="text-blue-500">Sécurisé</span></h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl mx-auto">
          <button onClick={onGoogleLogin} className="flex items-center justify-center gap-4 py-5 bg-white text-slate-950 font-black uppercase italic tracking-widest rounded-2xl transition-all shadow-xl hover:scale-105 active:scale-95">
            <i className="fab fa-google text-lg"></i> CONTINUER AVEC GOOGLE
          </button>
          <button onClick={onRiotLink} className="flex items-center justify-center gap-4 py-5 bg-[#d32f2f] text-white font-black uppercase italic tracking-widest rounded-2xl transition-all shadow-xl hover:scale-105 active:scale-95">
            <i className="fab fa-riotgames text-lg"></i> LINK RIOT GAMES
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto py-24 px-6 space-y-12 animate-fade-in">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 border-b border-slate-800 pb-12">
        <div className="space-y-2 text-left">
          <h2 className="text-5xl font-black uppercase italic text-white tracking-tighter">Profil <span className="text-blue-500">Tactique</span></h2>
          <p className="text-slate-500 font-medium italic">Terminal personnel Expert Challenger.</p>
        </div>
        <div className="flex gap-4">
          <button onClick={onLogout} className="px-6 py-3 bg-slate-900 border border-slate-800 hover:border-red-500/50 rounded-2xl text-[10px] font-black uppercase tracking-widest text-slate-500 hover:text-red-500 transition-all">Déconnexion</button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-slate-900 border border-slate-800 p-8 rounded-[2rem] space-y-8 shadow-xl text-left">
          <h3 className="text-xs font-black uppercase tracking-[0.3em] text-slate-500">Données Utilisateur</h3>
          <div className="space-y-6">
            <div>
              <label className="text-[10px] font-black uppercase tracking-widest text-blue-500 block mb-1">Nom d'affichage</label>
              <p className="text-xl font-bold text-white italic">{user.gameName}</p>
            </div>
            <div>
              <label className="text-[10px] font-black uppercase tracking-widest text-blue-500 block mb-1">Email</label>
              <p className="text-xl font-bold text-slate-300">{user.email || 'user@lolrb.gg'}</p>
            </div>
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 p-8 rounded-[2rem] space-y-8 shadow-xl text-left">
          <h3 className="text-xs font-black uppercase tracking-[0.3em] text-slate-500">Statut Riot Games</h3>
          {user.primaryAccount ? (
            <div className="space-y-6">
              <div>
                <label className="text-[10px] font-black uppercase tracking-widest text-amber-500 block mb-1">Compte Principal</label>
                <p className="text-xl font-black text-white italic uppercase">{user.primaryAccount.gameName}<span className="text-slate-500">#{user.primaryAccount.tagline}</span></p>
                <p className="text-[10px] text-slate-500 mt-1 uppercase font-bold tracking-widest">{user.primaryAccount.region}</p>
              </div>
              <button onClick={onRiotLink} className="text-[10px] font-black uppercase text-blue-500 underline hover:text-blue-400 transition-all">Changer de compte</button>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-6 space-y-4">
              <p className="text-slate-500 text-sm font-medium italic">Aucun compte Riot lié au profil.</p>
              <button onClick={onRiotLink} className="px-8 py-3 bg-blue-600 rounded-xl text-[10px] font-black uppercase text-white shadow-lg hover:brightness-110 transition-all">Lier un compte</button>
            </div>
          )}
        </div>
      </div>

      <div className="bg-slate-900/50 border border-slate-800 p-10 rounded-[2.5rem] space-y-8 shadow-inner">
        <h3 className="text-xl font-black uppercase italic text-white tracking-tighter text-center">Gestion des Connexions</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <button onClick={() => alert("Google Identity Provider: ChallengerDev active.")} className="flex items-center justify-center gap-4 py-5 bg-white text-slate-950 font-black uppercase italic rounded-2xl transition-all shadow-xl hover:brightness-95">
            <i className="fab fa-google text-lg"></i> GOOGLE ASSOCIÉ
          </button>
          <button onClick={onRiotLink} className="flex items-center justify-center gap-4 py-5 bg-[#d32f2f] text-white font-black uppercase italic rounded-2xl transition-all shadow-xl hover:brightness-110">
            <i className="fab fa-riotgames text-lg"></i> METTRE À JOUR RIOT
          </button>
        </div>
      </div>
    </div>
  );
};
