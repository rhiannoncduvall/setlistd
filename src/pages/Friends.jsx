// Friends Page - Manage friends and friend requests
import { useState, useEffect } from 'react'
import { useAuth } from '../context/AuthContext'
import {
  sendFriendRequest,
  acceptFriendRequest,
  getUserFriends,
  getPendingFriendRequests,
  removeFriend,
} from '../services/friends'
import { getUserProfile } from '../services/users'
import NavBar from '../components/common/NavBar'
import UserSearch from '../components/friends/UserSearch'
import FriendsList from '../components/friends/FriendsList'
import UserAvatar from '../components/common/UserAvatar'
import { FaUserFriends, FaUserPlus, FaCheck, FaTimes } from 'react-icons/fa'

const Friends = () => {
  const { user } = useAuth()
  const [friends, setFriends] = useState([])
  const [pendingRequests, setPendingRequests] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [requestProfiles, setRequestProfiles] = useState([])

  useEffect(() => {
    if (!user) {
      setLoading(false)
      return
    }

    loadFriendsData()
  }, [user])

  const loadFriendsData = async () => {
    if (!user) return

    setLoading(true)
    setError(null)

    try {
      const [friendsList, requests] = await Promise.all([
        getUserFriends(user.uid),
        getPendingFriendRequests(user.uid),
      ])

      setFriends(friendsList)
      setPendingRequests(requests)

      // Load profiles for pending requests
      if (requests.length > 0) {
        const profiles = await Promise.all(
          requests.map(async (request) => {
            const profile = await getUserProfile(request.user_id)
            return {
              ...request,
              profile,
            }
          })
        )
        setRequestProfiles(profiles)
      } else {
        setRequestProfiles([])
      }
    } catch (err) {
      console.error('Error loading friends data:', err)
      setError('Failed to load friends. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const handleSendFriendRequest = async (selectedUser) => {
    if (!user || !selectedUser) return

    setError(null)

    try {
      const result = await sendFriendRequest(user.uid, selectedUser.id)

      if (result.error) {
        setError(result.error)
      } else {
        // Reload pending requests
        await loadFriendsData()
      }
    } catch (err) {
      console.error('Error sending friend request:', err)
      setError('Failed to send friend request. Please try again.')
    }
  }

  const handleAcceptRequest = async (requestId) => {
    setError(null)

    try {
      const result = await acceptFriendRequest(requestId)

      if (result.error) {
        setError(result.error)
      } else {
        // Reload friends and requests
        await loadFriendsData()
      }
    } catch (err) {
      console.error('Error accepting friend request:', err)
      setError('Failed to accept friend request. Please try again.')
    }
  }

  const handleDeclineRequest = async (requestId) => {
    setError(null)

    try {
      const result = await removeFriend(requestId)

      if (result.error) {
        setError(result.error)
      } else {
        // Reload requests
        await loadFriendsData()
      }
    } catch (err) {
      console.error('Error declining friend request:', err)
      setError('Failed to decline friend request. Please try again.')
    }
  }

  const handleRemoveFriend = async (friend) => {
    if (!friend?.id) return

    const confirmed = window.confirm(
      `Are you sure you want to remove ${friend.profile?.display_name || 'this friend'}?`
    )

    if (!confirmed) return

    setError(null)

    try {
      const result = await removeFriend(friend.id)

      if (result.error) {
        setError(result.error)
      } else {
        // Reload friends
        await loadFriendsData()
      }
    } catch (err) {
      console.error('Error removing friend:', err)
      setError('Failed to remove friend. Please try again.')
    }
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-setlist-black flex items-center justify-center">
        <div className="text-setlist-white">Please sign in to view your friends.</div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-setlist-black">
      <NavBar />
      <div className="py-8 px-4">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="flex items-center gap-2 mb-8">
            <FaUserFriends className="text-laser-green" />
            <h1 className="text-3xl font-display text-setlist-white">Friends</h1>
          </div>

          {/* Error Message */}
          {error && (
            <div className="mb-6 p-4 bg-red-500 bg-opacity-20 border border-red-500 rounded-lg text-red-400">
              {error}
            </div>
          )}

          {/* Loading State */}
          {loading && (
            <div className="space-y-6">
              <div className="bg-backstage-gray bg-opacity-20 rounded-lg p-6 border border-backstage-gray animate-pulse">
                <div className="h-6 bg-backstage-gray rounded w-1/3 mb-4"></div>
                <div className="h-4 bg-backstage-gray rounded w-1/2"></div>
              </div>
            </div>
          )}

          {!loading && (
            <>
              {/* Pending Friend Requests */}
              {requestProfiles.length > 0 && (
                <div className="mb-8">
                  <div className="flex items-center gap-2 mb-4">
                    <FaUserPlus className="text-electric-violet" />
                    <h2 className="text-xl font-display text-setlist-white">
                      Pending Friend Requests ({requestProfiles.length})
                    </h2>
                  </div>
                  <div className="space-y-3">
                    {requestProfiles.map((request) => {
                      const profile = request.profile
                      if (!profile) return null

                      return (
                        <div
                          key={request.id}
                          className="flex items-center justify-between p-4 bg-backstage-gray bg-opacity-20 rounded-lg border border-backstage-gray"
                        >
                          <div className="flex items-center gap-3">
                            <UserAvatar
                              photoUrl={profile.photo_url}
                              displayName={profile.display_name}
                              size={40}
                            />
                            <div>
                              <p className="text-setlist-white font-medium">
                                {profile.display_name}
                              </p>
                              {profile.email && (
                                <p className="text-backstage-gray text-sm">{profile.email}</p>
                              )}
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => handleAcceptRequest(request.id)}
                              className="flex items-center gap-2 px-4 py-2 bg-laser-green hover:bg-opacity-90 text-setlist-black rounded-lg transition-colors text-sm font-medium"
                            >
                              <FaCheck />
                              Accept
                            </button>
                            <button
                              onClick={() => handleDeclineRequest(request.id)}
                              className="flex items-center gap-2 px-4 py-2 bg-backstage-gray hover:bg-opacity-80 text-setlist-white rounded-lg transition-colors text-sm font-medium"
                            >
                              <FaTimes />
                              Decline
                            </button>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </div>
              )}

              {/* User Search */}
              <div className="mb-8">
                <UserSearch
                  currentUserId={user.uid}
                  onUserSelect={handleSendFriendRequest}
                  existingFriends={friends}
                  pendingRequests={pendingRequests}
                />
              </div>

              {/* Friends List */}
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <FaUserFriends className="text-laser-green" />
                  <h2 className="text-xl font-display text-setlist-white">
                    Your Friends ({friends.length})
                  </h2>
                </div>
                <FriendsList
                  friends={friends}
                  currentUserId={user.uid}
                  onRemoveFriend={handleRemoveFriend}
                />
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  )
}

export default Friends




