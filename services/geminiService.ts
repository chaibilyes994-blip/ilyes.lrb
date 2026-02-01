import { GoogleGenAI, Type } from "@google/genai";
import { MatchData, AnalysisReport, GamePhase } from "../types";

export const generateTacticalReport = async (matchData: MatchData): Promise<AnalysisReport> => {
  // Utilisation de import.meta.env pour Vite au lieu de process.env
  const apiKey = (import.meta as any).env.VITE_GEMINI_API_KEY || (import.meta as any).env.VITE_API_KEY;
  const ai = new GoogleGenAI({ apiKey: apiKey });
  
  const durationMin = Math.floor(matchData.gameDuration / 60);
  let currentPhase: GamePhase = 'EARLY';
  if (durationMin >= 10 && durationMin <= 25) currentPhase = 'MID';
  if (durationMin > 25) currentPhase = 'LATE';

  const blueData = matchData.blueTeam.map(c => `${c.role}: ${c.name}`).join(', ');
  const redData = matchData.redTeam.map(c => `${c.role}: ${c.name}`).join(', ');

  const systemInstruction = `
    Tu es EXPERT CHALLENGER, une IA tactique de haut niveau. 
    Ton objectif est de fournir des conseils ultra-spécifiques basés sur la draft adverse. 
    
    RÈGLES CRITIQUES :
    - Interdiction de donner des conseils généraux.
    - Chaque conseil doit cibler une faiblesse ou une menace directe de la composition ennemie.
    - Utilise le jargon : "Weakside", "Draft Gap", "Scaling", "Pressure", "Burst", "CC-chain".
    - Langue : Français, ton sec et professionnel.
  `;

  const prompt = `
    ÉTAT DU MATCH :
    - Temps : ${durationMin} minutes (Phase: ${currentPhase})
    - Joueur : ${matchData.playerChampion}
    - Équipe Allié (Blue) : ${blueData}
    - Équipe Ennemie (Red) : ${redData}

    Génère un rapport JSON tactique pur.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: prompt,
      config: {
        systemInstruction,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            winCondition: { type: Type.STRING },
            dangerPrioritaire: { type: Type.STRING },
            powerSpike: { type: Type.STRING },
            microMatchup: { type: Type.STRING },
            erreurAEviter: { type: Type.STRING },
            maillonFaible: { type: Type.STRING },
          },
          required: ["winCondition", "dangerPrioritaire", "powerSpike", "microMatchup", "erreurAEviter", "maillonFaible"],
        },
      },
    });

    const result = JSON.parse(response.text.trim());
    result.gamePhase = currentPhase;
    return result as AnalysisReport;
  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    throw error;
  }
};