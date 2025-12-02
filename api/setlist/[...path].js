// Vercel serverless function to proxy Setlist.fm API requests
// This avoids CORS issues by making requests from the server

export default async function handler(req, res) {
  // Only allow GET requests
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  const API_KEY = process.env.VITE_SETLIST_FM_API_KEY
  if (!API_KEY) {
    return res.status(500).json({ error: 'Setlist.fm API key not configured' })
  }

  // Get the path from the route
  const { path } = req.query
  const apiPath = Array.isArray(path) ? path.join('/') : path

  // Build the Setlist.fm API URL
  const baseUrl = 'https://api.setlist.fm/rest/1.0'
  const queryParams = new URLSearchParams(req.query).toString()
  const url = `${baseUrl}/${apiPath}${queryParams ? `?${queryParams}` : ''}`

  try {
    const response = await fetch(url, {
      method: 'GET',
      headers: {
        'x-api-key': API_KEY,
        'Accept': 'application/json',
      },
    })

    if (!response.ok) {
      const errorText = await response.text()
      return res.status(response.status).json({ 
        error: `API Error: ${response.status}`,
        details: errorText 
      })
    }

    const data = await response.json()
    
    // Set CORS headers
    res.setHeader('Access-Control-Allow-Origin', '*')
    res.setHeader('Access-Control-Allow-Methods', 'GET')
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type')
    
    return res.status(200).json(data)
  } catch (error) {
    console.error('Setlist.fm API proxy error:', error)
    return res.status(500).json({ 
      error: 'Failed to fetch from Setlist.fm API',
      details: error.message 
    })
  }
}

