// Concert Detail Page
import { useParams, useNavigate } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { getSetlist } from '../services/setlistAPI'
import { formatDate } from '../utils/helpers'
import NavBar from '../components/common/NavBar'
import Modal from '../components/common/Modal'
import LogConcertForm from '../components/concert/LogConcertForm'
import UserConcertLog from '../components/concert/UserConcertLog'
import ConcertReviews from '../components/concert/ConcertReviews'
import { FaCalendarAlt, FaMapMarkerAlt, FaMusic, FaArrowLeft } from 'react-icons/fa'

const ConcertDetail = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [setlist, setSetlist] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [showLogModal, setShowLogModal] = useState(false)
  const [logSuccess, setLogSuccess] = useState(false)
  const [refreshLogKey, setRefreshLogKey] = useState(0) // Trigger refresh of UserConcertLog
  const [existingLog, setExistingLog] = useState(null) // Store existing log for editing
  const [hasCheckedLog, setHasCheckedLog] = useState(false) // Track if we've checked for existing log

  useEffect(() => {
    const loadSetlist = async () => {
      if (!id) {
        setError('Concert ID is required')
        setLoading(false)
        return
      }

      setLoading(true)
      setError(null)
      setHasCheckedLog(false) // Reset check state when concert changes
      setExistingLog(null) // Reset existing log

      try {
        const data = await getSetlist(id)
        setSetlist(data)
      } catch (err) {
        console.error('Error loading setlist:', err)
        setError('Failed to load concert details. Please try again.')
      } finally {
        setLoading(false)
      }
    }

    loadSetlist()
  }, [id])

  if (loading) {
    return (
      <div className="min-h-screen bg-stage-black">
        <NavBar />
        <div className="flex items-center justify-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-electric-violet"></div>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-stage-black">
        <NavBar />
        <div className="p-8">
          <div className="max-w-4xl mx-auto">
            <div className="bg-red-500 bg-opacity-20 border border-red-500 rounded-lg p-6 text-red-400">
              {error}
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (!setlist) {
    return (
      <div className="min-h-screen bg-stage-black">
        <NavBar />
        <div className="p-8">
          <div className="max-w-4xl mx-auto">
            <div className="text-center py-12">
              <p className="text-backstage-gray text-lg">Concert not found.</p>
            </div>
          </div>
        </div>
      </div>
    )
  }

  const formattedDate = formatDate(setlist.eventDate)

  return (
    <div className="min-h-screen bg-stage-black">
      <NavBar />
      <div className="p-4 md:p-8">
        <div className="max-w-4xl mx-auto">
        {/* Back Button */}
        <button
          onClick={() => navigate('/dashboard')}
          className="mb-6 flex items-center gap-2 text-backstage-gray hover:text-setlist-white transition-colors"
        >
          <FaArrowLeft />
          Back to Dashboard
        </button>

        {/* Success Message */}
        {logSuccess && (
          <div className="mb-6 p-4 bg-laser-green bg-opacity-20 border border-laser-green rounded-lg">
            <p className="text-laser-green mb-2">Concert logged successfully!</p>
            <button
              onClick={() => {
                setRefreshLogKey(prev => prev + 1) // Refresh the UserConcertLog panel
                setLogSuccess(false)
                setHasCheckedLog(false) // Reset to allow re-check
              }}
              className="text-laser-green hover:underline text-sm"
            >
              View your log below
            </button>
          </div>
        )}

        {/* Concert Header */}
        <div className="bg-backstage-gray bg-opacity-20 rounded-lg p-6 mb-6">
          <div className="flex items-center gap-2 mb-4">
            <FaMusic className="text-electric-violet text-2xl" />
            <h1 className="text-3xl md:text-4xl font-display text-setlist-white">
              {setlist.artist?.name || 'Unknown Artist'}
            </h1>
          </div>

          {/* Venue */}
          {setlist.venue && (
            <div className="flex items-center gap-2 text-backstage-gray mb-2">
              <FaMapMarkerAlt />
              <span>
                {setlist.venue.name}
                {setlist.venue.city?.name && `, ${setlist.venue.city.name}`}
                {setlist.venue.city?.country?.name && `, ${setlist.venue.city.country.name}`}
              </span>
            </div>
          )}

          {/* Date */}
          <div className="flex items-center gap-2 text-backstage-gray mb-4">
            <FaCalendarAlt />
            <span>{formattedDate}</span>
          </div>

          {/* Tour */}
          {setlist.tour && (
            <div>
              <span className="text-sm text-electric-violet bg-electric-violet bg-opacity-10 px-3 py-1 rounded">
                {setlist.tour.name}
              </span>
            </div>
          )}
        </div>

        {/* Setlist and User Log Side by Side */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
          {/* Setlist - Takes 2 columns on large screens */}
          <div className="lg:col-span-2">
            {setlist.sets && setlist.sets.set && setlist.sets.set.length > 0 ? (
              <div className="bg-backstage-gray bg-opacity-20 rounded-lg p-6">
                <h2 className="text-2xl font-display text-setlist-white mb-4">Setlist</h2>
                {setlist.sets.set.map((set, setIndex) => (
                  <div key={setIndex} className="mb-6">
                    {set.name && (
                      <h3 className="text-lg font-display text-electric-violet mb-2">
                        {set.name}
                      </h3>
                    )}
                    {set.song && (
                      <ol className="list-decimal list-inside space-y-2">
                        {set.song.map((song, songIndex) => (
                          <li key={songIndex} className="text-setlist-white">
                            {song.name}
                            {song.cover && (
                              <span className="text-backstage-gray text-sm ml-2">
                                (Cover: {song.cover.name})
                              </span>
                            )}
                            {song.info && (
                              <span className="text-backstage-gray text-sm ml-2">
                                ({song.info})
                              </span>
                            )}
                          </li>
                        ))}
                      </ol>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <div className="bg-backstage-gray bg-opacity-20 rounded-lg p-6 text-center">
                <p className="text-backstage-gray">Setlist not available for this concert.</p>
              </div>
            )}
          </div>

          {/* User's Logged Concert Panel or Log Button - Takes 1 column on large screens */}
          {setlist && (
            <div className="lg:col-span-1">
              <UserConcertLog
                key={refreshLogKey}
                setlistfmId={setlist.id}
                onEdit={(log) => {
                  setExistingLog(log)
                  setShowLogModal(true)
                }}
                onLogLoaded={(log) => {
                  setExistingLog(log)
                  setHasCheckedLog(true)
                }}
                onLogNotFound={() => {
                  setExistingLog(null)
                  setHasCheckedLog(true)
                }}
              />
              {/* Show Log Button if user hasn't logged this concert and we've checked */}
              {!logSuccess && !existingLog && hasCheckedLog && (
                <div className="bg-backstage-gray bg-opacity-20 rounded-lg p-6 border border-backstage-gray">
                  <button
                    onClick={() => {
                      // Clear existing log when opening modal for new log
                      setExistingLog(null)
                      setShowLogModal(true)
                    }}
                    className="w-full px-6 py-3 bg-electric-violet hover:bg-opacity-90 text-setlist-white rounded-lg font-medium transition-all shadow-lg shadow-electric-violet/50"
                  >
                    Log This Concert
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        {/* All Reviews Section */}
        {setlist && (
          <div className="mt-8">
            <ConcertReviews setlistfmId={setlist.id} />
          </div>
        )}
      </div>

      {/* Log Concert Modal */}
      <Modal
        isOpen={showLogModal}
        onClose={() => {
          setShowLogModal(false)
          setExistingLog(null) // Clear when closing
        }}
        title={existingLog ? "Edit Your Concert Log" : "Log This Concert"}
        size="md"
      >
        <LogConcertForm
          setlist={setlist}
          existingLog={existingLog}
          onSuccess={() => {
            setLogSuccess(true)
            setShowLogModal(false)
            setRefreshLogKey(prev => prev + 1) // Refresh UserConcertLog panel
            setExistingLog(null) // Clear existing log to refetch
            setHasCheckedLog(false) // Reset to allow re-check
          }}
          onCancel={() => {
            setShowLogModal(false)
            setExistingLog(null) // Clear when canceling
          }}
        />
      </Modal>
      </div>
    </div>
  )
}

export default ConcertDetail

