import { NextApiRequest, NextApiResponse } from 'next';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  // Use environment variable for API key
  const apiKey = process.env.OPTAREACH_API_KEY;

  if (req.method === 'GET') {
    // Fetch campaigns from OptaReach API
    try {
      const response = await fetch(`https://optareach.com/api/v1/platforms/{platform}/campaigns`, {
        method: 'GET',
        headers: {
          'x-api-key': apiKey
        }
      });

      const data = await response.json();
      if (response.ok) {
        res.status(200).json(data);
      } else {
        res.status(response.status).json(data);
      }
    } catch (error) {
      res.status(500).json({ error: 'Failed to fetch campaigns.' });
    }
  }
}