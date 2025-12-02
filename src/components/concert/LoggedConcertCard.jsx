// Logged Concert Card Component - Displays a user's logged concert
import { Link } from 'react-router-dom'
import { formatDateShort } from '../../utils/helpers'
import StarRating from '../common/StarRating'
import { FaCalendarAlt, FaMapMarkerAlt, FaMusic, FaExternalLinkAlt, FaTrash, FaEdit } from 'react-icons/fa'

const LoggedConcertCard = ({ concert, onDelete, onEdit }) => {
  if (!concert) return null

  const {
    id,
    setlistfm_id,
    event_date,
    artist_name,
    venue_name,
    venue_city,
    venue_country,
    rating,
    review,
  } = concert

  const formattedDate = event_date ? formatDateShort(event_date) : 'Date TBD'

  return (
    <div className="bg-backstage-gray bg-opacity-20 rounded-lg p-5 border border-backstage-gray hover:border-laser-green hover:shadow-lg hover:shadow-laser-green/20 transition-all">
      <div className="flex flex-col gap-3">
        {/* Header with Artist, Link, and Delete Button */}
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-2 flex-1">
            <FaMusic className="text-laser-green" />
            <h3 className="text-lg font-display text-setlist-white">
              {artist_name || 'Unknown Artist'}
            </h3>
          </div>
          <div className="flex items-center gap-3">
            {setlistfm_id && (
              <Link
                to={`/concert/${setlistfm_id}`}
                className="flex items-center gap-1 text-laser-green hover:text-opacity-80 transition-colors text-sm"
              >
                <span>View Setlist</span>
                <FaExternalLinkAlt className="text-xs" />
              </Link>
            )}
            {onEdit && (
              <button
                onClick={() => onEdit(concert)}
                className="flex items-center gap-1 text-laser-green hover:text-opacity-80 transition-colors text-sm"
                title="Edit this concert log"
              >
                <FaEdit className="text-xs" />
                <span className="hidden sm:inline">Edit</span>
              </button>
            )}
            {onDelete && (
              <button
                onClick={() => onDelete(concert)}
                className="flex items-center gap-1 text-red-400 hover:text-red-300 transition-colors text-sm"
                title="Delete this concert"
              >
                <FaTrash className="text-xs" />
                <span className="hidden sm:inline">Delete</span>
              </button>
            )}
          </div>
        </div>

        {/* Venue Info */}
        {(venue_name || venue_city || venue_country) && (
          <div className="flex items-center gap-2 text-backstage-gray">
            <FaMapMarkerAlt className="text-sm" />
            <span className="text-sm">
              {venue_name && venue_name}
              {venue_city && `, ${venue_city}`}
              {venue_country && `, ${venue_country}`}
            </span>
          </div>
        )}

        {/* Date */}
        <div className="flex items-center gap-2 text-backstage-gray">
          <FaCalendarAlt className="text-sm" />
          <span className="text-sm">{formattedDate}</span>
        </div>

        {/* Rating */}
        {rating && (
          <div className="pt-2 border-t border-backstage-gray border-opacity-30">
            <div className="flex items-center gap-2">
              <span className="text-backstage-gray text-sm">Your Rating:</span>
              <StarRating rating={rating} disabled={true} />
            </div>
          </div>
        )}

        {/* Review */}
        {review && (
          <div className="pt-2 border-t border-backstage-gray border-opacity-30">
            <span className="text-backstage-gray text-xs block mb-1">Your Review:</span>
            <p className="text-setlist-white text-sm leading-relaxed line-clamp-3">
              {review}
            </p>
          </div>
        )}
      </div>
    </div>
  )
}

export default LoggedConcertCard

