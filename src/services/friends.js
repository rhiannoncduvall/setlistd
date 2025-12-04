// Friends service for Firestore operations
import {
  collection,
  addDoc,
  query,
  where,
  getDocs,
  doc,
  updateDoc,
  deleteDoc,
  serverTimestamp,
} from 'firebase/firestore'
import { db } from './firebase'

/**
 * Send a friend request
 */
export const sendFriendRequest = async (userId, friendId) => {
  if (!userId || !friendId) return { error: 'User ID and Friend ID are required' }
  if (userId === friendId) return { error: 'Cannot send friend request to yourself' }

  try {
    // Check if friend relationship already exists
    const friendsRef = collection(db, 'friends')
    const existingQuery = query(
      friendsRef,
      where('user_id', '==', userId),
      where('friend_id', '==', friendId)
    )
    const existingSnapshot = await getDocs(existingQuery)

    if (!existingSnapshot.empty) {
      return { error: 'Friend request already exists' }
    }

    // Create friend request
    const friendRequest = {
      user_id: userId,
      friend_id: friendId,
      status: 'pending',
      created_at: serverTimestamp(),
      updated_at: serverTimestamp(),
    }

    const docRef = await addDoc(friendsRef, friendRequest)
    return { id: docRef.id, ...friendRequest, error: null }
  } catch (error) {
    console.error('Error sending friend request:', error)
    return { id: null, error: error.message }
  }
}

/**
 * Accept a friend request
 */
export const acceptFriendRequest = async (friendRequestId) => {
  if (!friendRequestId) return { error: 'Friend request ID is required' }

  try {
    const friendRef = doc(db, 'friends', friendRequestId)
    await updateDoc(friendRef, {
      status: 'accepted',
      updated_at: serverTimestamp(),
    })
    return { error: null }
  } catch (error) {
    console.error('Error accepting friend request:', error)
    return { error: error.message }
  }
}

/**
 * Get user's friends (both directions - where user sent request and where user received request)
 */
export const getUserFriends = async (userId) => {
  if (!userId) return []

  try {
    const friendsRef = collection(db, 'friends')
    const friends = []

    // Query 1: Friends where user is the sender (user_id == userId)
    const sentQuery = query(
      friendsRef,
      where('user_id', '==', userId),
      where('status', '==', 'accepted')
    )
    const sentSnapshot = await getDocs(sentQuery)
    sentSnapshot.forEach((doc) => {
      friends.push({
        id: doc.id,
        ...doc.data(),
      })
    })

    // Query 2: Friends where user is the recipient (friend_id == userId)
    const receivedQuery = query(
      friendsRef,
      where('friend_id', '==', userId),
      where('status', '==', 'accepted')
    )
    const receivedSnapshot = await getDocs(receivedQuery)
    receivedSnapshot.forEach((doc) => {
      friends.push({
        id: doc.id,
        ...doc.data(),
      })
    })

    return friends
  } catch (error) {
    console.error('Error getting user friends:', error)
    throw error
  }
}

/**
 * Get pending friend requests for a user
 */
export const getPendingFriendRequests = async (userId) => {
  if (!userId) return []

  try {
    const friendsRef = collection(db, 'friends')
    const q = query(
      friendsRef,
      where('friend_id', '==', userId),
      where('status', '==', 'pending')
    )

    const querySnapshot = await getDocs(q)
    const requests = []

    querySnapshot.forEach((doc) => {
      requests.push({
        id: doc.id,
        ...doc.data(),
      })
    })

    return requests
  } catch (error) {
    console.error('Error getting pending friend requests:', error)
    throw error
  }
}

/**
 * Remove/delete a friend relationship
 * Can be used to decline friend requests or unfriend someone
 */
export const removeFriend = async (friendRelationshipId) => {
  if (!friendRelationshipId) return { error: 'Friend relationship ID is required' }

  try {
    const friendRef = doc(db, 'friends', friendRelationshipId)
    await deleteDoc(friendRef)
    return { error: null }
  } catch (error) {
    console.error('Error removing friend:', error)
    return { error: error.message }
  }
}

