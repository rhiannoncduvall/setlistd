// User Concert Log Panel - Shows if user has logged/rated this concert
import { useState, useEffect } from 'react'
import { useAuth } from '../../context/AuthContext'
import { getUserLoggedConcert } from '../../services/concerts'
import StarRating from '../common/StarRating'
import { formatDateShort } from '../../utils/helpers'
import { FaStar, FaEdit } from 'react-icons/fa'

const UserConcertLog = ({ setlistfmId, onEdit, onLogLoaded, onLogNotFound }) => {
  const { user } = useAuth()
  const [loggedConcert, setLoggedConcert] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const checkLoggedConcert = async () => {
      if (!user || !setlistfmId) {
        setLoading(false)
        return
      }

      setLoading(true)
      try {
        const concert = await getUserLoggedConcert(user.uid, setlistfmId)
        setLoggedConcert(concert)
        // Notify parent component of the logged concert or lack thereof
        if (concert) {
          if (onLogLoaded) {
            onLogLoaded(concert)
          }
        } else {
          if (onLogNotFound) {
            onLogNotFound()
          }
        }
      } catch (error) {
        console.error('Error checking logged concert:', error)
        // On error, also notify that no log was found
        if (onLogNotFound) {
          onLogNotFound()
        }
      } finally {
        setLoading(false)
      }
    }

    checkLoggedConcert()
  }, [user, setlistfmId])

  if (loading) {
    return (
      <div className="bg-backstage-gray bg-opacity-20 rounded-lg p-4">
        <div className="animate-pulse">
          <div className="h-4 bg-backstage-gray rounded w-1/3 mb-2"></div>
          <div className="h-4 bg-backstage-gray rounded w-1/2"></div>
        </div>
      </div>
    )
  }

  if (!loggedConcert) {
    return null // Don't show panel if not logged
  }

  const eventDate = loggedConcert.event_date
  const formattedDate = eventDate ? formatDateShort(eventDate) : 'Date TBD'

  return (
    <div className="bg-laser-green bg-opacity-10 border border-laser-green rounded-lg p-4">
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-2">
          <FaStar className="text-laser-green text-sm" />
          <h3 className="text-base font-display text-setlist-white">
            You've logged this concert
          </h3>
        </div>
        {onEdit && (
          <button
            onClick={() => onEdit(loggedConcert)}
            className="flex items-center gap-1 text-laser-green hover:text-opacity-80 transition-colors text-xs"
          >
            <FaEdit className="text-xs" />
            Edit
          </button>
        )}
      </div>

      <div className="space-y-2">
        {/* Rating */}
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-backstage-gray text-xs">Your Rating:</span>
          </div>
          <div className="scale-90 origin-left">
            <StarRating rating={loggedConcert.rating} disabled={true} />
          </div>
        </div>

        {/* Review */}
        {loggedConcert.review && (
          <div>
            <span className="text-backstage-gray text-xs block mb-1">Your Review:</span>
            <p className="text-setlist-white text-xs leading-relaxed">
              {loggedConcert.review}
            </p>
          </div>
        )}

        {/* Concert Date */}
        <div className="pt-2 border-t border-laser-green border-opacity-30">
          <span className="text-backstage-gray text-xs">
            Concert date: {formattedDate}
          </span>
        </div>
      </div>
    </div>
  )
}

export default UserConcertLog

