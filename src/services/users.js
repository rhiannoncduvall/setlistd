// User service for Firestore operations
import { 
  doc, 
  setDoc, 
  getDoc, 
  serverTimestamp,
  collection,
  query,
  where,
  orderBy,
  limit,
  getDocs,
  startAt,
  endAt
} from 'firebase/firestore'
import { db } from './firebase'
import { getDefaultAvatarUrl } from '../utils/avatar'

/**
 * Create or update user profile in Firestore
 */
export const createUserProfile = async (user) => {
  if (!user) return null

  const userRef = doc(db, 'users', user.uid)
  const userSnap = await getDoc(userRef)

  // If user doesn't exist, create profile
  if (!userSnap.exists()) {
    const displayName = user.displayName || user.email?.split('@')[0] || 'User'
    const userData = {
      email: user.email,
      display_name: displayName,
      photo_url: user.photoURL || getDefaultAvatarUrl(displayName),
      created_at: serverTimestamp(),
    }

    try {
      await setDoc(userRef, userData)
      return userData
    } catch (error) {
      console.error('Error creating user profile:', error)
      throw error
    }
  } else {
    // User exists, return existing data
    return userSnap.data()
  }
}

/**
 * Get user profile by ID
 */
export const getUserProfile = async (userId) => {
  if (!userId) return null

  try {
    const userRef = doc(db, 'users', userId)
    const userSnap = await getDoc(userRef)
    
    if (userSnap.exists()) {
      return { id: userSnap.id, ...userSnap.data() }
    }
    return null
  } catch (error) {
    console.error('Error getting user profile:', error)
    throw error
  }
}

/**
 * Search users by display name (prefix matching)
 * Note: Firestore doesn't support full-text search, so we use prefix matching
 * @param {string} searchTerm - Search term (minimum 2 characters)
 * @param {string} excludeUserId - User ID to exclude from results (current user)
 * @param {number} maxResults - Maximum number of results (default: 20)
 * @returns {Promise<Array>} Array of user profiles
 */
export const searchUsers = async (searchTerm, excludeUserId = null, maxResults = 20) => {
  if (!searchTerm || searchTerm.trim().length < 2) {
    return []
  }

  try {
    const usersRef = collection(db, 'users')
    const searchLower = searchTerm.trim().toLowerCase()
    const searchUpper = searchTerm.trim().toLowerCase() + '\uf8ff' // Unicode character for range query
    
    // Query users where display_name starts with search term (case-insensitive prefix match)
    // Note: This requires display_name to be stored in lowercase for proper matching
    // For MVP, we'll do case-insensitive matching client-side
    let q = query(
      usersRef,
      orderBy('display_name'),
      startAt(searchTerm.trim()),
      endAt(searchUpper),
      limit(maxResults)
    )

    const querySnapshot = await getDocs(q)
    const users = []

    querySnapshot.forEach((doc) => {
      const userData = doc.data()
      const userId = doc.id
      
      // Exclude current user
      if (excludeUserId && userId === excludeUserId) {
        return
      }

      // Case-insensitive filtering (since Firestore queries are case-sensitive)
      const displayName = userData.display_name || ''
      if (displayName.toLowerCase().startsWith(searchLower)) {
        users.push({
          id: userId,
          ...userData,
        })
      }
    })

    return users
  } catch (error) {
    console.error('Error searching users:', error)
    // If index error, try simpler query
    if (error.code === 'failed-precondition' || error.message?.includes('index')) {
      console.warn('Index not available, using fallback search')
      try {
        const usersRef = collection(db, 'users')
        const allUsersQuery = query(usersRef, limit(100)) // Limit for performance
        const querySnapshot = await getDocs(allUsersQuery)
        const users = []
        const searchLower = searchTerm.trim().toLowerCase()

        querySnapshot.forEach((doc) => {
          const userData = doc.data()
          const userId = doc.id
          
          // Exclude current user
          if (excludeUserId && userId === excludeUserId) {
            return
          }

          // Client-side filtering
          const displayName = userData.display_name || ''
          if (displayName.toLowerCase().includes(searchLower)) {
            users.push({
              id: userId,
              ...userData,
            })
          }
        })

        return users.slice(0, maxResults)
      } catch (fallbackError) {
        console.error('Fallback search also failed:', fallbackError)
        throw error
      }
    }
    throw error
  }
}

