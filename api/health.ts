import type { VercelRequest, VercelResponse } from '@vercel/node';

export default function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  res.setHeader('Cache-Control', 's-maxage=1, stale-while-revalidate');
  return res.status(200).json({
    status: 'ok',
    service: 'Smart Agriculture IoT & AI Server',
    hasGeminiKey: Boolean(process.env.GEMINI_API_KEY),
    timestamp: new Date().toISOString(),
    platform: 'Vercel Serverless',
  });
}
