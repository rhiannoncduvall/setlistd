// Concert Card Component
import { Link } from 'react-router-dom'
import { formatDateShort } from '../../utils/helpers'
import { FaCalendarAlt, FaMapMarkerAlt, FaMusic } from 'react-icons/fa'

const ConcertCard = ({ setlist }) => {
  if (!setlist) return null

  const {
    id,
    eventDate,
    artist,
    venue,
    tour,
  } = setlist

  const date = eventDate ? new Date(eventDate) : null
  const formattedDate = date ? formatDateShort(date) : 'Date TBD'

  return (
    <Link
      to={`/concert/${id}`}
      className="block bg-backstage-gray bg-opacity-20 hover:bg-opacity-30 rounded-lg p-6 transition-all border border-backstage-gray hover:border-electric-violet hover:shadow-lg hover:shadow-electric-violet/20"
    >
      <div className="flex flex-col gap-3">
        {/* Artist Name */}
        <div className="flex items-center gap-2">
          <FaMusic className="text-electric-violet" />
          <h3 className="text-xl font-display text-setlist-white">
            {artist?.name || 'Unknown Artist'}
          </h3>
        </div>

        {/* Venue Info */}
        {venue && (
          <div className="flex items-center gap-2 text-backstage-gray">
            <FaMapMarkerAlt className="text-sm" />
            <span className="text-sm">
              {venue.name}
              {venue.city && venue.city.name && `, ${venue.city.name}`}
              {venue.city?.country && `, ${venue.city.country.name}`}
            </span>
          </div>
        )}

        {/* Date */}
        <div className="flex items-center gap-2 text-backstage-gray">
          <FaCalendarAlt className="text-sm" />
          <span className="text-sm">{formattedDate}</span>
        </div>

        {/* Tour Name */}
        {tour && (
          <div className="mt-2">
            <span className="text-xs text-electric-violet bg-electric-violet bg-opacity-10 px-2 py-1 rounded">
              {tour.name}
            </span>
          </div>
        )}
      </div>
    </Link>
  )
}

export default ConcertCard

