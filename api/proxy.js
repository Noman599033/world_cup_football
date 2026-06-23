export default async function handler(req, res) {
  const { path } = req.query;
  if (!path) {
    return res.status(400).json({ error: 'Path is required' });
  }

  const url = `https://api.football-data.org/${path}`;
  // It's best to put this token in Vercel Environment Variables as API_TOKEN
  const API_TOKEN = process.env.API_TOKEN || '4ac095f9a3104f5faf9029514b7ade69';

  try {
    const response = await fetch(url, {
      headers: {
        'X-Auth-Token': API_TOKEN
      }
    });

    const data = await response.json();

    if (!response.ok) {
      return res.status(response.status).json(data);
    }

    // Cache on Vercel Edge for 60 seconds.
    // If a request comes in after 60s, serve stale cache instantly and update cache in the background.
    // This guarantees the upstream API is hit at most once per minute per path.
    res.setHeader('Cache-Control', 's-maxage=60, stale-while-revalidate=86400');
    return res.status(200).json(data);
  } catch (error) {
    console.error('Proxy fetch error:', error);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
}
