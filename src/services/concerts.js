// Concerts service for Firestore operations
import {
  collection,
  addDoc,
  query,
  where,
  orderBy,
  getDocs,
  doc,
  getDoc,
  updateDoc,
  deleteDoc,
  serverTimestamp,
} from 'firebase/firestore'
import { db } from './firebase'

/**
 * Log a concert (create a new concert entry)
 */
export const logConcert = async (concertData) => {
  try {
    const concertRef = collection(db, 'concerts')
    const newConcert = {
      ...concertData,
      created_at: serverTimestamp(),
      updated_at: serverTimestamp(),
    }
    
    const docRef = await addDoc(concertRef, newConcert)
    return { id: docRef.id, ...newConcert, error: null }
  } catch (error) {
    console.error('Error logging concert:', error)
    return { id: null, error: error.message }
  }
}

/**
 * Get user's logged concerts
 */
export const getUserConcerts = async (userId) => {
  if (!userId) return []

  try {
    const concertsRef = collection(db, 'concerts')
    const q = query(
      concertsRef,
      where('user_id', '==', userId),
      orderBy('event_date', 'desc')
    )
    
    const querySnapshot = await getDocs(q)
    const concerts = []
    
    querySnapshot.forEach((doc) => {
      concerts.push({
        id: doc.id,
        ...doc.data(),
      })
    })
    
    return concerts
  } catch (error) {
    console.error('Error getting user concerts:', error)
    throw error
  }
}

/**
 * Get a single concert by ID
 */
export const getConcert = async (concertId) => {
  if (!concertId) return null

  try {
    const concertRef = doc(db, 'concerts', concertId)
    const concertSnap = await getDoc(concertRef)
    
    if (concertSnap.exists()) {
      return { id: concertSnap.id, ...concertSnap.data() }
    }
    return null
  } catch (error) {
    console.error('Error getting concert:', error)
    throw error
  }
}

/**
 * Update a concert
 */
export const updateConcert = async (concertId, updates) => {
  if (!concertId) return { error: 'Concert ID is required' }

  try {
    const concertRef = doc(db, 'concerts', concertId)
    await updateDoc(concertRef, {
      ...updates,
      updated_at: serverTimestamp(),
    })
    return { error: null }
  } catch (error) {
    console.error('Error updating concert:', error)
    return { error: error.message }
  }
}

/**
 * Delete a concert
 */
export const deleteConcert = async (concertId) => {
  if (!concertId) return { error: 'Concert ID is required' }

  try {
    const concertRef = doc(db, 'concerts', concertId)
    await deleteDoc(concertRef)
    return { error: null }
  } catch (error) {
    console.error('Error deleting concert:', error)
    return { error: error.message }
  }
}

/**
 * Check if user has logged a specific concert by setlistfm_id
 * @param {string} userId - User ID
 * @param {string} setlistfmId - Setlist.fm concert ID
 * @returns {Promise<object|null>} Logged concert data or null if not found
 */
export const getUserLoggedConcert = async (userId, setlistfmId) => {
  if (!userId || !setlistfmId) return null

  try {
    const concertsRef = collection(db, 'concerts')
    const q = query(
      concertsRef,
      where('user_id', '==', userId),
      where('setlistfm_id', '==', setlistfmId)
    )

    const querySnapshot = await getDocs(q)
    
    if (!querySnapshot.empty) {
      // Return the first match (user should only have one log per concert)
      const doc = querySnapshot.docs[0]
      return { id: doc.id, ...doc.data() }
    }
    
    return null
  } catch (error) {
    console.error('Error checking user logged concert:', error)
    throw error
  }
}

