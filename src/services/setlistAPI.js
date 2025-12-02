// Setlist.fm API service
// Uses Vercel serverless function proxy to avoid CORS issues

// Use API proxy in production, or direct API in development if CORS is configured
const USE_PROXY = true // Always use proxy to avoid CORS issues
const PROXY_BASE = '/api/setlist'
const API_BASE = 'https://api.setlist.fm/rest/1.0'

/**
 * Make a request to Setlist.fm API via proxy
 */
const apiRequest = async (endpoint, params = {}) => {
  // Remove leading slash from endpoint if present
  const cleanEndpoint = endpoint.startsWith('/') ? endpoint.slice(1) : endpoint

  // Build URL - use proxy in production/always, or direct API if CORS is configured
  const baseUrl = USE_PROXY ? PROXY_BASE : API_BASE
  const queryParams = new URLSearchParams({
    ...params,
  })

  const url = `${baseUrl}/${cleanEndpoint}${queryParams.toString() ? `?${queryParams.toString()}` : ''}`

  try {
    const response = await fetch(url, {
      method: 'GET',
      headers: {
        'Accept': 'application/json',
      },
    })

    if (!response.ok) {
      let errorData
      try {
        errorData = await response.json()
      } catch {
        const errorText = await response.text()
        errorData = { error: errorText }
      }
      throw new Error(errorData.error || `API Error: ${response.status}`)
    }

    const data = await response.json()
    return data
  } catch (error) {
    console.error('Setlist.fm API request failed:', error)
    throw error
  }
}

/**
 * Search for setlists
 * @param {string} artistName - Artist name to search for
 * @param {number} page - Page number (default: 1)
 * @returns {Promise} Setlist search results
 */
export const searchSetlists = async (artistName, page = 1) => {
  if (!artistName || artistName.trim() === '') {
    return { setlist: [], total: 0, page: 1, itemsPerPage: 20 }
  }

  try {
    const data = await apiRequest('/search/setlists', {
      artistName: artistName.trim(),
      p: page.toString(),
    })
    return data
  } catch (error) {
    console.error('Error searching setlists:', error)
    throw error
  }
}

/**
 * Search for artists
 * @param {string} artistName - Artist name to search for
 * @param {number} page - Page number (default: 1)
 * @returns {Promise} Artist search results
 */
export const searchArtists = async (artistName, page = 1) => {
  if (!artistName || artistName.trim() === '') {
    return { artist: [], total: 0, page: 1, itemsPerPage: 20 }
  }

  try {
    const data = await apiRequest('/search/artists', {
      artistName: artistName.trim(),
      p: page.toString(),
    })
    return data
  } catch (error) {
    console.error('Error searching artists:', error)
    throw error
  }
}

/**
 * Get a specific setlist by ID
 * @param {string} setlistId - Setlist ID
 * @returns {Promise} Setlist details
 */
export const getSetlist = async (setlistId) => {
  if (!setlistId) {
    throw new Error('Setlist ID is required')
  }

  try {
    const data = await apiRequest(`/setlist/${setlistId}`)
    return data
  } catch (error) {
    console.error('Error getting setlist:', error)
    throw error
  }
}

/**
 * Get setlists for a specific artist
 * @param {string} mbid - MusicBrainz ID of the artist
 * @param {number} page - Page number (default: 1)
 * @returns {Promise} Artist setlists
 */
export const getArtistSetlists = async (mbid, page = 1) => {
  if (!mbid) {
    throw new Error('Artist MBID is required')
  }

  try {
    const data = await apiRequest(`/artist/${mbid}/setlists`, {
      p: page.toString(),
    })
    return data
  } catch (error) {
    console.error('Error getting artist setlists:', error)
    throw error
  }
}

/**
 * Get recent setlists (popular/recent tours)
 * Note: Setlist.fm doesn't have a direct "popular" endpoint,
 * so we'll search for recent setlists from popular artists
 * @param {number} page - Page number (default: 1)
 * @returns {Promise} Recent setlists
 */
export const getRecentSetlists = async (page = 1) => {
  try {
    // Search for setlists from a popular artist to show recent concerts
    // Using "Taylor Swift" as she's likely to have recent concerts
    // In a production app, you might want to maintain a list of trending artists
    const data = await apiRequest('/search/setlists', {
      artistName: 'Taylor Swift',
      p: page.toString(),
    })
    return data
  } catch (error) {
    console.error('Error getting recent setlists:', error)
    throw error
  }
}

