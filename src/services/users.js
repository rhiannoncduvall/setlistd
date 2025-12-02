// User service for Firestore operations
import { doc, setDoc, getDoc, serverTimestamp } from 'firebase/firestore'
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
 * Search users by display name
 */
export const searchUsers = async (searchTerm) => {
  // This will be implemented with Firestore queries
  // For now, placeholder
  console.log('Search users:', searchTerm)
  return []
}

