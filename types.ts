
// États globaux de l'application
export enum AppState {
  IDLE = 'IDLE',
  ANALYZING = 'ANALYZING',
  RESULT = 'RESULT',
  ERROR = 'ERROR'
}

// Onglets de navigation
export type NavTab = 'ACCUEIL' | 'PROFIL';

export type GamePhase = 'EARLY' | 'MID' | 'LATE';

// Représentation de base d'un champion
export interface Champion {
  name: string;
  role: string;
  tier: string;
  rank: string;
  winrate: number;
  summonerName?: string;
}

// Données de match simplifiées
export interface MatchData {
  blueTeam: Champion[];
  redTeam: Champion[];
  playerChampion: string;
  gameDuration: number; // en secondes
}

// Rapport tactique essentiel
export interface AnalysisReport {
  winCondition: string;
  dangerPrioritaire: string;
  powerSpike: string;
  microMatchup: string;
  erreurAEviter: string;
  maillonFaible: string;
  gamePhase: GamePhase;
}

// Régions Riot supportées
export type RiotRegion = 'euw1' | 'eun1' | 'na1' | 'br1' | 'kr' | 'jp1' | 'la1' | 'la2' | 'oc1' | 'tr1' | 'ru' | 'ph2' | 'sg2' | 'th2' | 'tw2' | 'vn2';

export interface UserProfile {
  gameName: string;
  tagline: string;
  region: RiotRegion;
  email?: string;
  primaryAccount?: {
    gameName: string;
    tagline: string;
    region: RiotRegion;
  };
}
