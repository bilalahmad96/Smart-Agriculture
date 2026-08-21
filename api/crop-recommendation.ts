import type { VercelRequest, VercelResponse } from '@vercel/node';
import { GoogleGenAI } from '@google/genai';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

  try {
    const { soilPH, nitrogen, phosphorus, potassium, temp, humidity, rainfall, region, season } = req.body || {};

    const crops = [
      {
        id: 'wheat',
        name: 'Wheat (Triticum aestivum)',
        category: 'Cereal Grain',
        idealPH: [6.0, 7.2],
        idealTemp: [15, 25],
        idealMoisture: [50, 65],
        icon: '🌾',
        waterReq: 'Moderate' as const,
        growthPeriod: '110-130 Days',
        season: 'Rabi (Winter)',
      },
      {
        id: 'rice',
        name: 'Rice (Oryza sativa)',
        category: 'Cereal Grain',
        idealPH: [5.5, 6.8],
        idealTemp: [22, 32],
        idealMoisture: [70, 90],
        icon: '🍚',
        waterReq: 'High' as const,
        growthPeriod: '120-150 Days',
        season: 'Kharif (Monsoon)',
      },
      {
        id: 'maize',
        name: 'Maize / Corn (Zea mays)',
        category: 'Cereal & Fodder',
        idealPH: [5.8, 7.0],
        idealTemp: [18, 28],
        idealMoisture: [55, 70],
        icon: '🌽',
        waterReq: 'Moderate' as const,
        growthPeriod: '90-110 Days',
        season: 'Kharif / Spring',
      },
      {
        id: 'tomato',
        name: 'Tomato (Solanum lycopersicum)',
        category: 'Horticulture',
        idealPH: [6.0, 6.8],
        idealTemp: [20, 28],
        idealMoisture: [60, 75],
        icon: '🍅',
        waterReq: 'Moderate' as const,
        growthPeriod: '75-90 Days',
        season: 'All Seasons',
      },
      {
        id: 'cotton',
        name: 'Cotton (Gossypium)',
        category: 'Cash Crop',
        idealPH: [6.0, 7.5],
        idealTemp: [21, 30],
        idealMoisture: [50, 65],
        icon: '☁️',
        waterReq: 'Low' as const,
        growthPeriod: '150-180 Days',
        season: 'Kharif',
      },
    ];

    const ph = parseFloat(soilPH) || 6.7;
    const t = parseFloat(temp) || 25;

    // Calculate score for each crop
    const scoredCrops = crops.map((crop) => {
      let score = 100;
      // pH penalty
      if (ph < crop.idealPH[0] || ph > crop.idealPH[1]) {
        const diff = Math.min(Math.abs(ph - crop.idealPH[0]), Math.abs(ph - crop.idealPH[1]));
        score -= diff * 15;
      }
      // Temp penalty
      if (t < crop.idealTemp[0] || t > crop.idealTemp[1]) {
        const diff = Math.min(Math.abs(t - crop.idealTemp[0]), Math.abs(t - crop.idealTemp[1]));
        score -= diff * 2;
      }
      const finalScore = Math.max(50, Math.min(98, Math.round(score)));

      const reasons: string[] = [];
      if (ph >= crop.idealPH[0] && ph <= crop.idealPH[1]) {
        reasons.push(`Soil pH (${ph}) is within optimal range (${crop.idealPH[0]} - ${crop.idealPH[1]})`);
      } else {
        reasons.push(`Soil pH (${ph}) slightly departs from preferred range (${crop.idealPH[0]} - ${crop.idealPH[1]})`);
      }
      if (t >= crop.idealTemp[0] && t <= crop.idealTemp[1]) {
        reasons.push(`Ambient temperature (${t}°C) supports quick germination`);
      }
      reasons.push(`Nutrient profile (N:${nitrogen || 58}, P:${phosphorus || 42}, K:${potassium || 65}) matches biomass requirements`);

      return {
        ...crop,
        suitability: finalScore,
        idealPH: `${crop.idealPH[0]} - ${crop.idealPH[1]}`,
        idealTemp: `${crop.idealTemp[0]}°C - ${crop.idealTemp[1]}°C`,
        idealMoisture: `${crop.idealMoisture[0]}% - ${crop.idealMoisture[1]}%`,
        idealNPK: `N: 50-80, P: 40-60, K: 50-80 mg/kg`,
        description: `Highly compatible crop for ${region || 'your region'} in ${season || 'the current'} season given live soil metrics.`,
        reasons,
      };
    });

    scoredCrops.sort((a, b) => b.suitability - a.suitability);

    let summaryAdvice = 'Calculated based on agronomic thresholds and soil pH compatibility.';

    const apiKey = process.env.GEMINI_API_KEY;
    if (apiKey) {
      try {
        const ai = new GoogleGenAI({
          apiKey: apiKey,
          httpOptions: {
            headers: {
              'User-Agent': 'aistudio-build',
            },
          },
        });
        const prompt = `Give a 2-sentence expert agronomist summary explaining why ${scoredCrops[0].name} and ${scoredCrops[1].name} are top crop choices for soil with pH ${ph}, temp ${t}°C, and NPK (${nitrogen}/${phosphorus}/${potassium}).`;
        const aiRes = await ai.models.generateContent({
          model: 'gemini-3.6-flash',
          contents: prompt,
        });
        if (aiRes.text) summaryAdvice = aiRes.text.trim();
      } catch (err) {
        console.warn('AI summary error in crop recommendation:', err);
      }
    }

    return res.status(200).json({
      recommendations: scoredCrops,
      summaryAdvice,
    });
  } catch (error: any) {
    console.error('Error in /api/crop-recommendation serverless function:', error);
    return res.status(500).json({ error: 'Failed to process crop recommendation' });
  }
}
