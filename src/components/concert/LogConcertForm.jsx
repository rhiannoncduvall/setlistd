// Log Concert Form Component (for use in modal)
import { useState, useEffect } from 'react'
import { useAuth } from '../../context/AuthContext'
import { logConcert, updateConcert } from '../../services/concerts'
import StarRating from '../common/StarRating'
import ReviewForm from '../common/ReviewForm'
import { formatDate, parseSetlistDate } from '../../utils/helpers'
import { FaMusic, FaMapMarkerAlt, FaCalendarAlt } from 'react-icons/fa'

const LogConcertForm = ({ setlist, onSuccess, onCancel, existingLog = null }) => {
  const { user } = useAuth()
  const [rating, setRating] = useState(existingLog?.rating || 0)
  const [review, setReview] = useState(existingLog?.review || '')
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState(null)

  // Update form when existingLog changes
  useEffect(() => {
    if (existingLog) {
      setRating(existingLog.rating || 0)
      setReview(existingLog.review || '')
    }
  }, [existingLog])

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

      // If editing existing log, update it; otherwise create new
      if (existingLog && existingLog.id) {
        // Update existing concert log
        const updates = {
          rating: rating,
          review: review.trim() || '',
        }
        
        const result = await updateConcert(existingLog.id, updates)
        
        if (result.error) {
          setError(result.error)
          setSaving(false)
        } else {
          // Call success callback
          if (onSuccess) {
            onSuccess()
          }
        }
      } else {
        // Create new concert log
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
          // Call success callback
          if (onSuccess) {
            onSuccess()
          }
        }
      }
    } catch (err) {
      console.error('Error logging concert:', err)
      setError('Failed to save concert. Please try again.')
      setSaving(false)
    }
  }

  if (!setlist) {
    return (
      <div className="text-center py-8">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-electric-violet mx-auto"></div>
      </div>
    )
  }

  const formattedDate = formatDate(setlist.eventDate)

  return (
    <div>
      {/* Concert Info Summary */}
      <div className="bg-backstage-gray bg-opacity-20 rounded-lg p-4 mb-6">
        <div className="flex items-center gap-2 mb-2">
          <FaMusic className="text-electric-violet" />
          <h3 className="text-xl font-display text-setlist-white">
            {setlist.artist?.name || 'Unknown Artist'}
          </h3>
        </div>

        {setlist.venue && (
          <div className="flex items-center gap-2 text-backstage-gray text-sm mb-1">
            <FaMapMarkerAlt />
            <span>
              {setlist.venue.name}
              {setlist.venue.city?.name && `, ${setlist.venue.city.name}`}
            </span>
          </div>
        )}

        <div className="flex items-center gap-2 text-backstage-gray text-sm">
          <FaCalendarAlt />
          <span>{formattedDate}</span>
        </div>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit}>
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

        {/* Submit Buttons */}
        <div className="flex gap-4">
          <button
            type="submit"
            disabled={saving || rating === 0}
            className="px-8 py-3 bg-electric-violet hover:bg-opacity-90 text-setlist-white rounded-lg font-medium transition-all shadow-lg shadow-electric-violet/50 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {saving ? 'Saving...' : existingLog ? 'Update Concert' : 'Save Concert'}
          </button>
          {onCancel && (
            <button
              type="button"
              onClick={onCancel}
              disabled={saving}
              className="px-8 py-3 bg-backstage-gray hover:bg-opacity-80 text-setlist-white rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  )
}

export default LogConcertForm

