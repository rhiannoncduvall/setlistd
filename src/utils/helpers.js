// Helper utility functions

/**
 * Format date to readable string
 */
export const formatDate = (date) => {
  if (!date) return ''
  const d = date instanceof Date ? date : date.toDate()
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
  if (!date) return ''
  
  let d
  if (date instanceof Date) {
    d = date
  } else if (typeof date === 'string') {
    d = new Date(date)
  } else if (date.toDate && typeof date.toDate === 'function') {
    // Firestore timestamp
    d = date.toDate()
  } else {
    d = new Date(date)
  }
  
  if (isNaN(d.getTime())) return 'Invalid Date'
  
  return d.toLocaleDateString('en-US', { 
    year: 'numeric', 
    month: 'short', 
    day: 'numeric' 
  })
}

