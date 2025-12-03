// User Search Component - Search for users to add as friends
import { useState, useEffect, useRef } from 'react'
import { searchUsers } from '../../services/users'
import UserAvatar from '../common/UserAvatar'
import { FaSearch, FaUserPlus, FaSpinner } from 'react-icons/fa'

const UserSearch = ({ currentUserId, onUserSelect, existingFriends = [], pendingRequests = [] }) => {
  const [searchTerm, setSearchTerm] = useState('')
  const [searchResults, setSearchResults] = useState([])
  const [isSearching, setIsSearching] = useState(false)
  const [error, setError] = useState(null)
  const timeoutRef = useRef(null)

  useEffect(() => {
    // Clear previous timeout
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current)
    }

    // Debounce search
    if (searchTerm.trim().length >= 2) {
      timeoutRef.current = setTimeout(async () => {
        if (!searchTerm || searchTerm.trim().length < 2) {
          setSearchResults([])
          return
        }

        setIsSearching(true)
        setError(null)

        try {
          const users = await searchUsers(searchTerm, currentUserId, 10)
          setSearchResults(users)
        } catch (err) {
          console.error('Error searching users:', err)
          setError('Failed to search users. Please try again.')
          setSearchResults([])
        } finally {
          setIsSearching(false)
        }
      }, 300)
    } else {
      setSearchResults([])
    }

    // Cleanup on unmount or when searchTerm changes
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current)
      }
    }
  }, [searchTerm, currentUserId])

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value)
  }

  const isAlreadyFriend = (userId) => {
    // Check both directions: where user is sender or recipient
    return existingFriends.some(friend => 
      friend.friend_id === userId || friend.user_id === userId
    )
  }

  const hasPendingRequest = (userId) => {
    // Check both directions: where user sent request or received request
    return pendingRequests.some(request => 
      request.friend_id === userId || request.user_id === userId
    )
  }

  const handleAddFriend = (user) => {
    if (onUserSelect) {
      onUserSelect(user)
    }
  }

  return (
    <div className="mb-6">
      <div className="relative">
        <div className="flex items-center gap-2 mb-4">
          <FaSearch className="text-laser-green" />
          <h3 className="text-lg font-display text-setlist-white">Search Users</h3>
        </div>
        <div className="relative">
          <input
            type="text"
            value={searchTerm}
            onChange={handleSearchChange}
            placeholder="Search by display name (min 2 characters)..."
            className="w-full px-4 py-3 bg-backstage-gray bg-opacity-30 border border-backstage-gray rounded-lg text-setlist-white placeholder-backstage-gray focus:outline-none focus:border-laser-green focus:ring-1 focus:ring-laser-green"
          />
          {isSearching && (
            <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
              <FaSpinner className="animate-spin text-laser-green" />
            </div>
          )}
        </div>
      </div>

      {error && (
        <div className="mt-2 p-3 bg-red-500 bg-opacity-20 border border-red-500 rounded-lg text-red-400 text-sm">
          {error}
        </div>
      )}

      {searchResults.length > 0 && (
        <div className="mt-4 space-y-2">
          {searchResults.map((user) => {
            const isFriend = isAlreadyFriend(user.id)
            const hasPending = hasPendingRequest(user.id)

            return (
              <div
                key={user.id}
                className="flex items-center justify-between p-4 bg-backstage-gray bg-opacity-20 rounded-lg border border-backstage-gray hover:border-laser-green transition-all"
              >
                <div className="flex items-center gap-3">
                  <UserAvatar
                    photoUrl={user.photo_url}
                    displayName={user.display_name}
                    size={40}
                  />
                  <div>
                    <p className="text-setlist-white font-medium">{user.display_name}</p>
                    {user.email && (
                      <p className="text-backstage-gray text-sm">{user.email}</p>
                    )}
                  </div>
                </div>
                <div>
                  {isFriend ? (
                    <span className="text-laser-green text-sm">Already friends</span>
                  ) : hasPending ? (
                    <span className="text-backstage-gray text-sm">Request pending</span>
                  ) : (
                    <button
                      onClick={() => handleAddFriend(user)}
                      className="flex items-center gap-2 px-4 py-2 bg-laser-green hover:bg-opacity-90 text-setlist-black rounded-lg transition-colors text-sm font-medium"
                    >
                      <FaUserPlus />
                      Add Friend
                    </button>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      )}

      {searchTerm.length >= 2 && !isSearching && searchResults.length === 0 && (
        <div className="mt-4 p-4 bg-backstage-gray bg-opacity-20 rounded-lg text-center">
          <p className="text-backstage-gray">No users found matching "{searchTerm}"</p>
        </div>
      )}
    </div>
  )
}

export default UserSearch

