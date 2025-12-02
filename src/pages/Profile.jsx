// Profile Page - Display user info and logged concerts
import { useState, useEffect } from 'react'
import { useAuth } from '../context/AuthContext'
import { getUserConcerts, deleteConcert } from '../services/concerts'
import { getSetlist } from '../services/setlistAPI'
import NavBar from '../components/common/NavBar'
import LoggedConcertCard from '../components/concert/LoggedConcertCard'
import Modal from '../components/common/Modal'
import LogConcertForm from '../components/concert/LogConcertForm'
import UserAvatar from '../components/common/UserAvatar'
import { formatDateShort } from '../utils/helpers'
import { FaUser, FaMusic, FaCalendarAlt } from 'react-icons/fa'

const Profile = () => {
  const { user, userProfile } = useAuth()
  const [concerts, setConcerts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [deletingId, setDeletingId] = useState(null)
  const [showEditModal, setShowEditModal] = useState(false)
  const [editingConcert, setEditingConcert] = useState(null)
  const [setlist, setSetlist] = useState(null)
  const [loadingSetlist, setLoadingSetlist] = useState(false)

  useEffect(() => {
    const fetchUserConcerts = async () => {
      if (!user) {
        setLoading(false)
        return
      }

      setLoading(true)
      setError(null)
      try {
        const userConcerts = await getUserConcerts(user.uid)
        setConcerts(userConcerts)
      } catch (err) {
        console.error('Error fetching user concerts:', err)
        setError('Failed to load your concerts. Please try again.')
      } finally {
        setLoading(false)
      }
    }

    fetchUserConcerts()
  }, [user])

  const handleEdit = async (concert) => {
    if (!concert?.setlistfm_id) {
      setError('Cannot edit: Setlist.fm ID is missing')
      return
    }

    setEditingConcert(concert)
    setLoadingSetlist(true)
    setError(null)

    try {
      // Fetch setlist data for the form
      const setlistData = await getSetlist(concert.setlistfm_id)
      setSetlist(setlistData)
      setShowEditModal(true)
    } catch (err) {
      console.error('Error loading setlist for edit:', err)
      setError('Failed to load concert details. Please try again.')
      setEditingConcert(null)
    } finally {
      setLoadingSetlist(false)
    }
  }

  const handleDelete = async (concert) => {
    if (!concert?.id) return

    // Confirm deletion
    const artistName = concert.artist_name || 'this concert'
    const confirmed = window.confirm(
      `Are you sure you want to delete your log for "${artistName}"? This action cannot be undone.`
    )

    if (!confirmed) return

    setDeletingId(concert.id)
    setError(null)

    try {
      const result = await deleteConcert(concert.id)
      
      if (result.error) {
        setError(result.error)
        setDeletingId(null)
      } else {
        // Remove from local state
        setConcerts(prevConcerts => prevConcerts.filter(c => c.id !== concert.id))
        setDeletingId(null)
      }
    } catch (err) {
      console.error('Error deleting concert:', err)
      setError('Failed to delete concert. Please try again.')
      setDeletingId(null)
    }
  }

  const handleEditSuccess = () => {
    // Refresh concerts list after successful edit
    const refreshConcerts = async () => {
      if (!user) return
      try {
        const userConcerts = await getUserConcerts(user.uid)
        setConcerts(userConcerts)
      } catch (err) {
        console.error('Error refreshing concerts:', err)
      }
    }
    refreshConcerts()
    setShowEditModal(false)
    setEditingConcert(null)
    setSetlist(null)
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-setlist-black flex items-center justify-center">
        <div className="text-setlist-white">Please sign in to view your profile.</div>
      </div>
    )
  }

  const displayName = userProfile?.display_name || user.displayName || 'User'
  const email = user.email || ''
  const photoUrl = userProfile?.photo_url || user.photoURL

  return (
    <div className="min-h-screen bg-setlist-black">
      <NavBar />
      <div className="py-8 px-4">
        <div className="max-w-4xl mx-auto">
        {/* User Info Section */}
        <div className="bg-backstage-gray bg-opacity-20 rounded-lg p-6 mb-8 border border-backstage-gray">
          <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
            {/* Avatar */}
            <div className="flex-shrink-0">
              <UserAvatar
                photoUrl={photoUrl}
                displayName={displayName}
                size={120}
                className="border-4 border-laser-green"
              />
            </div>

            {/* User Details */}
            <div className="flex-1 text-center md:text-left">
              <div className="flex items-center gap-2 justify-center md:justify-start mb-2">
                <FaUser className="text-laser-green" />
                <h1 className="text-3xl font-display text-setlist-white">
                  {displayName}
                </h1>
              </div>
              {email && (
                <p className="text-backstage-gray text-sm mb-4">{email}</p>
              )}
              
              {/* Stats */}
              <div className="flex flex-wrap gap-6 justify-center md:justify-start">
                <div className="flex items-center gap-2">
                  <FaMusic className="text-electric-violet" />
                  <span className="text-setlist-white">
                    <span className="font-bold text-laser-green">{concerts.length}</span>{' '}
                    {concerts.length === 1 ? 'Concert' : 'Concerts'} Logged
                  </span>
                </div>
                {concerts.length > 0 && (
                  <div className="flex items-center gap-2">
                    <FaCalendarAlt className="text-electric-violet" />
                    <span className="text-backstage-gray text-sm">
                      First logged: {concerts[concerts.length - 1]?.event_date 
                        ? formatDateShort(concerts[concerts.length - 1].event_date)
                        : 'N/A'}
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Logged Concerts Section */}
        <div>
          <div className="flex items-center gap-2 mb-6">
            <FaMusic className="text-laser-green" />
            <h2 className="text-2xl font-display text-setlist-white">
              Your Logged Concerts
            </h2>
          </div>

          {/* Loading State */}
          {loading && (
            <div className="space-y-4">
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="bg-backstage-gray bg-opacity-20 rounded-lg p-5 border border-backstage-gray animate-pulse"
                >
                  <div className="h-6 bg-backstage-gray rounded w-1/3 mb-3"></div>
                  <div className="h-4 bg-backstage-gray rounded w-1/2 mb-2"></div>
                  <div className="h-4 bg-backstage-gray rounded w-2/3"></div>
                </div>
              ))}
            </div>
          )}

          {/* Error State */}
          {error && !loading && (
            <div className="bg-electric-violet bg-opacity-10 border border-electric-violet rounded-lg p-4 text-center">
              <p className="text-setlist-white">{error}</p>
            </div>
          )}

          {/* Empty State */}
          {!loading && !error && concerts.length === 0 && (
            <div className="bg-backstage-gray bg-opacity-20 rounded-lg p-12 border border-backstage-gray text-center">
              <FaMusic className="text-backstage-gray text-6xl mx-auto mb-4" />
              <h3 className="text-xl font-display text-setlist-white mb-2">
                No concerts logged yet
              </h3>
              <p className="text-backstage-gray mb-6">
                Start tracking your concert experiences by logging your first show!
              </p>
              <a
                href="/dashboard"
                className="inline-block bg-laser-green hover:bg-opacity-90 text-setlist-black font-display px-6 py-3 rounded-lg transition-colors"
              >
                Browse Concerts
              </a>
            </div>
          )}

          {/* Concerts List */}
          {!loading && !error && concerts.length > 0 && (
            <div className="space-y-4">
              {concerts.map((concert) => (
                <LoggedConcertCard
                  key={concert.id}
                  concert={concert}
                  onDelete={handleDelete}
                  onEdit={handleEdit}
                />
              ))}
            </div>
          )}
        </div>
        </div>
      </div>

      {/* Edit Concert Modal */}
      <Modal
        isOpen={showEditModal}
        onClose={() => {
          setShowEditModal(false)
          setEditingConcert(null)
          setSetlist(null)
        }}
        title="Edit Your Concert Log"
        size="md"
      >
        {loadingSetlist ? (
          <div className="text-center py-8">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-electric-violet mx-auto"></div>
            <p className="text-backstage-gray mt-4">Loading concert details...</p>
          </div>
        ) : setlist && editingConcert ? (
          <LogConcertForm
            setlist={setlist}
            existingLog={editingConcert}
            onSuccess={handleEditSuccess}
            onCancel={() => {
              setShowEditModal(false)
              setEditingConcert(null)
              setSetlist(null)
            }}
          />
        ) : (
          <div className="text-center py-8">
            <p className="text-backstage-gray">Unable to load concert details.</p>
          </div>
        )}
      </Modal>
    </div>
  )
}

export default Profile

