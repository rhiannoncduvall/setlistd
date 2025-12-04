// Concert Reviews Component - Display all reviews for a concert
import { useState, useEffect } from 'react'
import { getConcertReviews } from '../../services/concerts'
import { getUserProfile } from '../../services/users'
import UserAvatar from '../common/UserAvatar'
import StarRating from '../common/StarRating'
import { formatDateShort } from '../../utils/helpers'
import { FaUser, FaStar } from 'react-icons/fa'

const ConcertReviews = ({ setlistfmId }) => {
  const [reviews, setReviews] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const loadReviews = async () => {
      if (!setlistfmId) {
        setLoading(false)
        return
      }

      setLoading(true)
      setError(null)

      try {
        const concertReviews = await getConcertReviews(setlistfmId)
        
        // Load user profiles for each review
        const reviewsWithProfiles = await Promise.all(
          concertReviews.map(async (review) => {
            const profile = await getUserProfile(review.user_id)
            return {
              ...review,
              userProfile: profile,
            }
          })
        )

        setReviews(reviewsWithProfiles)
      } catch (err) {
        console.error('Error loading concert reviews:', err)
        setError('Failed to load reviews. Please try again.')
      } finally {
        setLoading(false)
      }
    }

    loadReviews()
  }, [setlistfmId])

  if (loading) {
    return (
      <div className="bg-backstage-gray bg-opacity-20 rounded-lg p-6">
        <div className="animate-pulse space-y-4">
          {[1, 2, 3].map((i) => (
            <div key={i}>
              <div className="h-4 bg-backstage-gray rounded w-1/3 mb-2"></div>
              <div className="h-4 bg-backstage-gray rounded w-1/2"></div>
            </div>
          ))}
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="bg-red-500 bg-opacity-20 border border-red-500 rounded-lg p-4 text-red-400">
        {error}
      </div>
    )
  }

  if (reviews.length === 0) {
    return (
      <div className="bg-backstage-gray bg-opacity-20 rounded-lg p-6 text-center">
        <FaStar className="text-backstage-gray text-4xl mx-auto mb-3" />
        <p className="text-backstage-gray">No reviews yet. Be the first to review this concert!</p>
      </div>
    )
  }

  return (
    <div className="bg-backstage-gray bg-opacity-20 rounded-lg p-6">
      <div className="flex items-center gap-2 mb-6">
        <FaStar className="text-laser-green" />
        <h2 className="text-2xl font-display text-setlist-white">
          All Reviews ({reviews.length})
        </h2>
      </div>

      <div className="space-y-6">
        {reviews.map((review) => {
          const userProfile = review.userProfile
          const displayName = userProfile?.display_name || 'Anonymous User'
          const photoUrl = userProfile?.photo_url

          return (
            <div
              key={review.id}
              className="border-b border-backstage-gray border-opacity-30 pb-6 last:border-0 last:pb-0"
            >
              {/* User Info */}
              <div className="flex items-center gap-3 mb-3">
                <UserAvatar
                  photoUrl={photoUrl}
                  displayName={displayName}
                  size={40}
                />
                <div className="flex-1">
                  <p className="text-setlist-white font-medium">{displayName}</p>
                  {review.created_at && (
                    <p className="text-backstage-gray text-xs">
                      {formatDateShort(review.created_at)}
                    </p>
                  )}
                </div>
              </div>

              {/* Rating */}
              {review.rating && (
                <div className="mb-3">
                  <StarRating rating={review.rating} disabled={true} />
                </div>
              )}

              {/* Review Text */}
              {review.review && (
                <p className="text-setlist-white text-sm leading-relaxed whitespace-pre-wrap">
                  {review.review}
                </p>
              )}

              {/* Concert Date (if different from review date) */}
              {review.event_date && (
                <p className="text-backstage-gray text-xs mt-2">
                  Concert date: {formatDateShort(review.event_date)}
                </p>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default ConcertReviews




