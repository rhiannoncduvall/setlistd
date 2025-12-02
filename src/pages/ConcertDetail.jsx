// Concert Detail Page
import { useParams, useNavigate } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { getSetlist } from '../services/setlistAPI'
import { formatDate } from '../utils/helpers'
import Modal from '../components/common/Modal'
import LogConcertForm from '../components/concert/LogConcertForm'
import { FaCalendarAlt, FaMapMarkerAlt, FaMusic, FaArrowLeft } from 'react-icons/fa'

const ConcertDetail = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [setlist, setSetlist] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [showLogModal, setShowLogModal] = useState(false)
  const [logSuccess, setLogSuccess] = useState(false)

  useEffect(() => {
    const loadSetlist = async () => {
      if (!id) {
        setError('Concert ID is required')
        setLoading(false)
        return
      }

      setLoading(true)
      setError(null)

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
      <div className="min-h-screen bg-stage-black flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-electric-violet"></div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-stage-black p-8">
        <div className="max-w-4xl mx-auto">
          <button
            onClick={() => navigate('/dashboard')}
            className="mb-6 flex items-center gap-2 text-backstage-gray hover:text-setlist-white transition-colors"
          >
            <FaArrowLeft />
            Back to Dashboard
          </button>
          <div className="bg-red-500 bg-opacity-20 border border-red-500 rounded-lg p-6 text-red-400">
            {error}
          </div>
        </div>
      </div>
    )
  }

  if (!setlist) {
    return (
      <div className="min-h-screen bg-stage-black p-8">
        <div className="max-w-4xl mx-auto">
          <button
            onClick={() => navigate('/dashboard')}
            className="mb-6 flex items-center gap-2 text-backstage-gray hover:text-setlist-white transition-colors"
          >
            <FaArrowLeft />
            Back to Dashboard
          </button>
          <div className="text-center py-12">
            <p className="text-backstage-gray text-lg">Concert not found.</p>
          </div>
        </div>
      </div>
    )
  }

  const formattedDate = formatDate(setlist.eventDate)

  return (
    <div className="min-h-screen bg-stage-black p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        {/* Back Button */}
        <button
          onClick={() => navigate('/dashboard')}
          className="mb-6 flex items-center gap-2 text-backstage-gray hover:text-setlist-white transition-colors"
        >
          <FaArrowLeft />
          Back to Dashboard
        </button>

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

        {/* Setlist */}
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

        {/* Log Concert Button */}
        <div className="mt-6">
          {logSuccess ? (
            <div className="p-4 bg-laser-green bg-opacity-20 border border-laser-green rounded-lg">
              <p className="text-laser-green mb-2">Concert logged successfully!</p>
              <button
                onClick={() => navigate('/profile')}
                className="text-laser-green hover:underline text-sm"
              >
                View your logged concerts →
              </button>
            </div>
          ) : (
            <button
              onClick={() => setShowLogModal(true)}
              className="w-full md:w-auto px-8 py-3 bg-electric-violet hover:bg-opacity-90 text-setlist-white rounded-lg font-medium transition-all shadow-lg shadow-electric-violet/50"
            >
              Log This Concert
            </button>
          )}
        </div>
      </div>

      {/* Log Concert Modal */}
      <Modal
        isOpen={showLogModal}
        onClose={() => setShowLogModal(false)}
        title="Log This Concert"
        size="md"
      >
        <LogConcertForm
          setlist={setlist}
          onSuccess={() => {
            setLogSuccess(true)
            setShowLogModal(false)
          }}
          onCancel={() => setShowLogModal(false)}
        />
      </Modal>
    </div>
  )
}

export default ConcertDetail

