// Avatar utility functions

/**
 * Generate a default avatar URL using UI Avatars service
 * @param {string} name - User's display name or email
 * @param {string} size - Size of the avatar (default: 200)
 * @returns {string} Avatar URL
 */
export const getDefaultAvatarUrl = (name, size = 200) => {
  if (!name) return getDefaultAvatarUrl('User', size)
  
  // Clean the name for URL
  const cleanName = name.trim().split(' ').slice(0, 2).join(' ')
  
  // Use UI Avatars service with custom colors matching our theme
  const params = new URLSearchParams({
    name: cleanName,
    size: size.toString(),
    background: '0D0C1D', // stage-black
    color: 'C934E3', // electric-violet
    bold: 'true',
    font_size: '0.5',
  })
  
  return `https://ui-avatars.com/api/?${params.toString()}`
}

/**
 * Get avatar URL with fallback to default
 * @param {string|null|undefined} photoUrl - User's photo URL from provider
 * @param {string} displayName - User's display name for fallback
 * @param {number} size - Size of the avatar
 * @returns {string} Avatar URL
 */
export const getAvatarUrl = (photoUrl, displayName, size = 200) => {
  if (photoUrl) {
    return photoUrl
  }
  return getDefaultAvatarUrl(displayName || 'User', size)
}

