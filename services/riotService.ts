import { Champion, RiotRegion, MatchData } from '../types';
import { CHAMPION_MAP } from '../constants/champions';

const getMetaRole = (champName: string, spells: number[]): string => {
  if (spells.includes(11)) return "Jungle";
  const supportChamps = ["Yuumi", "Lulu", "Janna", "Soraka", "Nami", "Braum", "Leona", "Alistar", "Thresh", "Blitzcrank", "Rakan", "Pyke", "Milio", "Renata Glasc", "Sona", "Senna"];
  const adcChamps = ["Jinx", "Kai'Sa", "Lucian", "Ezreal", "Vayne", "Caitlyn", "Draven", "Tristana", "Xayah", "Aphelios", "Zeri", "Miss Fortune", "Ashe", "Varus", "Samira"];
  const topChamps = ["Aatrox", "Fiora", "Garen", "Darius", "Jax", "Camille", "Renekton", "Malphite", "Ornn", "K'Sante", "Sion", "Nasus", "Riven", "Gwen"];
  if (supportChamps.includes(champName)) return "Support";
  if (adcChamps.includes(champName)) return "ADC";
  if (topChamps.includes(champName)) return "Top";
  return "Mid";
};

export const fetchLiveMatch = async (gameName: string, tagline: string, region: RiotRegion): Promise<MatchData> => {
  // Utilisation de import.meta.env conformément aux standards Vite pour le déploiement
  const apiKey = (import.meta as any).env.VITE_RIOT_API_KEY; 
  
  if (!apiKey) {
    throw new Error("VITE_RIOT_API_KEY est manquante dans les variables d'environnement.");
  }

  const routing = (['euw1', 'eun1'].includes(region)) ? 'europe' : (['na1', 'br1'].includes(region) ? 'americas' : 'asia');

  try {
    const accountUrl = `https://${routing}.api.riotgames.com/riot/account/v1/accounts/by-riot-id/${encodeURIComponent(gameName)}/${encodeURIComponent(tagline)}?api_key=${apiKey}`;
    const accountRes = await fetch(accountUrl);
    if (!accountRes.ok) throw new Error("Compte Riot non trouvé. Vérifiez Pseudo#Tag.");
    const { puuid } = await accountRes.json();

    const spectatorUrl = `https://${region}.api.riotgames.com/lol/spectator/v5/active-games/by-summoner/${puuid}?api_key=${apiKey}`;
    const spectatorRes = await fetch(spectatorUrl);
    
    if (spectatorRes.status === 404) {
      throw new Error("Aucune partie active détectée pour ce joueur.");
    }
    
    if (!spectatorRes.ok) {
      throw new Error(`Erreur serveur Riot Spectator (${spectatorRes.status}).`);
    }

    const gameData = await spectatorRes.json();

    const blueTeam: Champion[] = [];
    const redTeam: Champion[] = [];
    let playerChampName = "";

    gameData.participants.forEach((p: any) => {
      const champName = CHAMPION_MAP[p.championId] || `Inconnu`;
      if (p.puuid === puuid) playerChampName = champName;
      const team = p.teamId === 100 ? blueTeam : redTeam;
      team.push({
        name: champName,
        role: getMetaRole(champName, [p.spell1Id, p.spell2Id]),
        tier: 'LIVE',
        rank: '',
        winrate: 50,
        summonerName: p.summonerName || p.riotId || 'Player'
      });
    });

    return {
      blueTeam,
      redTeam,
      playerChampion: playerChampName,
      gameDuration: gameData.gameLength || 0
    };
  } catch (error: any) {
    console.error("Riot API Error:", error.message);
    throw error;
  }
};