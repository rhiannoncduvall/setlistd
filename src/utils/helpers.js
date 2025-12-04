// Helper utility functions

/**
 * Parse Setlist.fm date format (dd-MM-yyyy) to Date object
 * @param {string} dateString - Date string in dd-MM-yyyy format
 * @returns {Date|null} Parsed date or null if invalid
 */
export const parseSetlistDate = (dateString) => {
  if (!dateString || typeof dateString !== 'string') return null
  
  // Setlist.fm uses dd-MM-yyyy format
  const parts = dateString.split('-')
  if (parts.length === 3) {
    const day = parseInt(parts[0], 10)
    const month = parseInt(parts[1], 10) - 1 // Month is 0-indexed
    const year = parseInt(parts[2], 10)
    
    if (!isNaN(day) && !isNaN(month) && !isNaN(year)) {
      const date = new Date(year, month, day)
      if (!isNaN(date.getTime())) {
        return date
      }
    }
  }
  
  // Try standard Date parsing as fallback
  const fallbackDate = new Date(dateString)
  return !isNaN(fallbackDate.getTime()) ? fallbackDate : null
}

/**
 * Format date to readable string
 * @param {Date|string|object} date - Date object, string, or Firestore timestamp
 */
export const formatDate = (date) => {
  if (!date) return 'Date TBD'
  
  let d
  if (date instanceof Date) {
    d = date
  } else if (typeof date === 'string') {
    // Try Setlist.fm format first, then standard parsing
    d = parseSetlistDate(date) || new Date(date)
  } else if (date.toDate && typeof date.toDate === 'function') {
    // Firestore timestamp
    d = date.toDate()
  } else {
    d = new Date(date)
  }
  
  if (!d || isNaN(d.getTime())) return 'Date TBD'
  
  return d.toLocaleDateString('en-US', { 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  })
}

/**
 * Format date to short string
 * @param {Date|string|object} date - Date object, string, or Firestore timestamp
 */
export const formatDateShort = (date) => {
  if (!date) return 'Date TBD'
  
  let d
  if (date instanceof Date) {
    d = date
  } else if (typeof date === 'string') {
    // Try Setlist.fm format first, then standard parsing
    d = parseSetlistDate(date) || new Date(date)
  } else if (date.toDate && typeof date.toDate === 'function') {
    // Firestore timestamp
    d = date.toDate()
  } else {
    d = new Date(date)
  }
  
  if (!d || isNaN(d.getTime())) return 'Date TBD'
  
  return d.toLocaleDateString('en-US', { 
    year: 'numeric', 
    month: 'short', 
    day: 'numeric' 
  })
}

