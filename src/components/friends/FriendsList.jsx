// Friends List Component - Display user's friends
import { useState, useEffect } from 'react'
import { getUserProfile } from '../../services/users'
import UserAvatar from '../common/UserAvatar'
import { Link } from 'react-router-dom'
import { FaUser, FaTrash, FaExternalLinkAlt } from 'react-icons/fa'

const FriendsList = ({ friends, currentUserId, onRemoveFriend }) => {
  const [friendsWithProfiles, setFriendsWithProfiles] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadFriendProfiles = async () => {
      if (!friends || friends.length === 0) {
        setLoading(false)
        return
      }

      setLoading(true)
      try {
        const profiles = await Promise.all(
          friends.map(async (friend) => {
            // Determine which user ID is the friend (not the current user)
            // If user_id is current user, friend is friend_id
            // If friend_id is current user, friend is user_id
            const friendUserId = friend.user_id === currentUserId 
              ? friend.friend_id 
              : friend.user_id
            const profile = await getUserProfile(friendUserId)
            return {
              ...friend,
              profile,
              friendUserId, // Store for easy access
            }
          })
        )
        setFriendsWithProfiles(profiles)
      } catch (error) {
        console.error('Error loading friend profiles:', error)
      } finally {
        setLoading(false)
      }
    }

    loadFriendProfiles()
  }, [friends])

  if (loading) {
    return (
      <div className="space-y-3">
        {[1, 2, 3].map((i) => (
          <div
            key={i}
            className="bg-backstage-gray bg-opacity-20 rounded-lg p-4 border border-backstage-gray animate-pulse"
          >
            <div className="h-4 bg-backstage-gray rounded w-1/3"></div>
          </div>
        ))}
      </div>
    )
  }

  if (friendsWithProfiles.length === 0) {
    return (
      <div className="bg-backstage-gray bg-opacity-20 rounded-lg p-8 border border-backstage-gray text-center">
        <FaUser className="text-backstage-gray text-4xl mx-auto mb-3" />
        <p className="text-backstage-gray">No friends yet. Search for users to add friends!</p>
      </div>
    )
  }

  return (
    <div className="space-y-3">
      {friendsWithProfiles.map((friend) => {
        const profile = friend.profile
        if (!profile) return null

        return (
          <div
            key={friend.id}
            className="flex items-center justify-between p-4 bg-backstage-gray bg-opacity-20 rounded-lg border border-backstage-gray hover:border-laser-green transition-all"
          >
            <div className="flex items-center gap-3 flex-1">
              <UserAvatar
                photoUrl={profile.photo_url}
                displayName={profile.display_name}
                size={40}
              />
              <div className="flex-1">
                <p className="text-setlist-white font-medium">{profile.display_name}</p>
                {profile.email && (
                  <p className="text-backstage-gray text-sm">{profile.email}</p>
                )}
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Link
                to={`/profile/${friend.friendUserId || friend.friend_id || friend.user_id}`}
                className="flex items-center gap-1 text-laser-green hover:text-opacity-80 transition-colors text-sm"
              >
                <span>View Profile</span>
                <FaExternalLinkAlt className="text-xs" />
              </Link>
              {onRemoveFriend && (
                <button
                  onClick={() => onRemoveFriend(friend)}
                  className="flex items-center gap-1 text-red-400 hover:text-red-300 transition-colors text-sm"
                  title="Remove friend"
                >
                  <FaTrash className="text-xs" />
                </button>
              )}
            </div>
          </div>
        )
      })}
    </div>
  )
}

export default FriendsList

