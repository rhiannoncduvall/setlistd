// Authentication service
import {
  signInWithPopup,
  signOut,
  onAuthStateChanged,
} from 'firebase/auth'
import { auth, googleProvider } from './firebase'
import { createUserProfile } from './users'

/**
 * Sign in with Google
 */
export const signInWithGoogle = async () => {
  try {
    const result = await signInWithPopup(auth, googleProvider)
    const user = result.user
    
    // Create or update user profile in Firestore
    await createUserProfile(user)
    
    return { user, error: null }
  } catch (error) {
    console.error('Error signing in with Google:', error)
    return { user: null, error: error.message }
  }
}

/**
 * Sign out current user
 */
export const signOutUser = async () => {
  try {
    await signOut(auth)
    return { error: null }
  } catch (error) {
    console.error('Error signing out:', error)
    return { error: error.message }
  }
}

/**
 * Get current user
 */
export const getCurrentUser = () => {
  return auth.currentUser
}

/**
 * Listen to auth state changes
 */
export const onAuthStateChange = (callback) => {
  return onAuthStateChanged(auth, callback)
}

