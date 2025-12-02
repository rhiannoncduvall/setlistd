// Log Concert Page
import { useParams, useNavigate } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { useAuth } from '../context/AuthContext'
import { getSetlist } from '../services/setlistAPI'
import { logConcert } from '../services/concerts'
import StarRating from '../components/common/StarRating'
import ReviewForm from '../components/common/ReviewForm'
import { formatDate, parseSetlistDate } from '../utils/helpers'
import { FaArrowLeft, FaMusic, FaMapMarkerAlt, FaCalendarAlt } from 'react-icons/fa'

const LogConcert = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const { user } = useAuth()
  const [setlist, setSetlist] = useState(null)
  const [rating, setRating] = useState(0)
  const [review, setReview] = useState('')
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState(null)
  const [success, setSuccess] = useState(false)

  // Load setlist data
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

  const handleSubmit = async (e) => {
    e.preventDefault()

    // Validate rating
    if (rating === 0) {
      setError('Please provide a rating (1-5 stars)')
      return
    }

    if (!user) {
      setError('You must be signed in to log a concert')
      return
    }

    if (!setlist) {
      setError('Concert data is missing')
      return
    }

    setSaving(true)
    setError(null)

    try {
      // Prepare concert data for Firestore
      // Parse Setlist.fm date format (dd-MM-yyyy) or use current date as fallback
      let eventDate
      if (setlist.eventDate) {
        const parsedDate = parseSetlistDate(setlist.eventDate)
        eventDate = parsedDate || new Date(setlist.eventDate) || new Date()
      } else {
        eventDate = new Date()
      }
      
      const concertData = {
        setlistfm_id: setlist.id,
        user_id: user.uid,
        event_date: eventDate,
        rating: rating,
        review: review.trim() || '',
        // Cache concert data
        artist_name: setlist.artist?.name || 'Unknown Artist',
        artist_mbid: setlist.artist?.mbid || '',
        venue_name: setlist.venue?.name || '',
        venue_city: setlist.venue?.city?.name || '',
        venue_country: setlist.venue?.city?.country?.name || '',
        tour_name: setlist.tour?.name || '',
      }

      const result = await logConcert(concertData)

      if (result.error) {
        setError(result.error)
        setSaving(false)
      } else {
        setSuccess(true)
        // Redirect to profile after 2 seconds
        setTimeout(() => {
          navigate('/profile')
        }, 2000)
      }
    } catch (err) {
      console.error('Error logging concert:', err)
      setError('Failed to save concert. Please try again.')
      setSaving(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-stage-black flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-electric-violet"></div>
      </div>
    )
  }

  if (error && !setlist) {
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

  if (success) {
    return (
      <div className="min-h-screen bg-stage-black p-8">
        <div className="max-w-4xl mx-auto">
          <div className="bg-laser-green bg-opacity-20 border border-laser-green rounded-lg p-8 text-center">
            <h2 className="text-3xl font-display text-laser-green mb-4">
              Concert Logged Successfully!
            </h2>
            <p className="text-setlist-white mb-4">
              Your concert has been saved. Redirecting to your profile...
            </p>
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-laser-green mx-auto"></div>
          </div>
        </div>
      </div>
    )
  }

  const formattedDate = formatDate(setlist?.eventDate)

  return (
    <div className="min-h-screen bg-stage-black p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        {/* Back Button */}
        <button
          onClick={() => navigate(`/concert/${id}`)}
          className="mb-6 flex items-center gap-2 text-backstage-gray hover:text-setlist-white transition-colors"
        >
          <FaArrowLeft />
          Back to Concert
        </button>

        {/* Concert Info */}
        {setlist && (
          <div className="bg-backstage-gray bg-opacity-20 rounded-lg p-6 mb-6">
            <div className="flex items-center gap-2 mb-4">
              <FaMusic className="text-electric-violet text-2xl" />
              <h1 className="text-3xl md:text-4xl font-display text-setlist-white">
                {setlist.artist?.name || 'Unknown Artist'}
              </h1>
            </div>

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

            <div className="flex items-center gap-2 text-backstage-gray mb-4">
              <FaCalendarAlt />
              <span>{formattedDate}</span>
            </div>

            {setlist.tour && (
              <div>
                <span className="text-sm text-electric-violet bg-electric-violet bg-opacity-10 px-3 py-1 rounded">
                  {setlist.tour.name}
                </span>
              </div>
            )}
          </div>
        )}

        {/* Log Concert Form */}
        <form onSubmit={handleSubmit} className="bg-backstage-gray bg-opacity-20 rounded-lg p-6">
          <h2 className="text-2xl font-display text-setlist-white mb-6">
            Log This Concert
          </h2>

          {/* Rating */}
          <div className="mb-6">
            <label className="block text-setlist-white mb-3">
              Rating <span className="text-red-400">*</span>
            </label>
            <StarRating
              rating={rating}
              onRatingChange={setRating}
              disabled={saving}
            />
            {error && rating === 0 && (
              <p className="text-red-400 text-sm mt-2">Rating is required</p>
            )}
          </div>

          {/* Review */}
          <div className="mb-6">
            <ReviewForm
              review={review}
              onReviewChange={setReview}
              disabled={saving}
            />
          </div>

          {/* Error Message */}
          {error && (
            <div className="mb-6 p-4 bg-red-500 bg-opacity-20 border border-red-500 rounded-lg text-red-400">
              {error}
            </div>
          )}

          {/* Submit Button */}
          <div className="flex gap-4">
            <button
              type="submit"
              disabled={saving || rating === 0}
              className="px-8 py-3 bg-electric-violet hover:bg-opacity-90 text-setlist-white rounded-lg font-medium transition-all shadow-lg shadow-electric-violet/50 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {saving ? 'Saving...' : 'Save Concert'}
            </button>
            <button
              type="button"
              onClick={() => navigate(`/concert/${id}`)}
              disabled={saving}
              className="px-8 py-3 bg-backstage-gray hover:bg-opacity-80 text-setlist-white rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default LogConcert

