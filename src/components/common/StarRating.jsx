// Star Rating Component (5 stars)
import { useState } from 'react'
import { FaStar } from 'react-icons/fa'

const StarRating = ({ rating = 0, onRatingChange, disabled = false }) => {
  const [hoverRating, setHoverRating] = useState(0)

  const handleClick = (value) => {
    if (!disabled && onRatingChange) {
      onRatingChange(value)
    }
  }

  const handleMouseEnter = (value) => {
    if (!disabled) {
      setHoverRating(value)
    }
  }

  const handleMouseLeave = () => {
    if (!disabled) {
      setHoverRating(0)
    }
  }

  const displayRating = hoverRating || rating

  return (
    <div className="flex items-center gap-2">
      <div className="flex gap-1">
        {[1, 2, 3, 4, 5].map((value) => (
          <button
            key={value}
            type="button"
            onClick={() => handleClick(value)}
            onMouseEnter={() => handleMouseEnter(value)}
            onMouseLeave={handleMouseLeave}
            disabled={disabled}
            className={`transition-colors ${
              disabled ? 'cursor-not-allowed' : 'cursor-pointer hover:scale-110'
            }`}
            aria-label={`Rate ${value} out of 5 stars`}
          >
            <FaStar
              className={`w-8 h-8 ${
                value <= displayRating
                  ? 'text-laser-green'
                  : 'text-backstage-gray'
              } transition-colors`}
            />
          </button>
        ))}
      </div>
      {rating > 0 && (
        <span className="text-setlist-white text-sm">
          {rating} {rating === 1 ? 'star' : 'stars'}
        </span>
      )}
    </div>
  )
}

export default StarRating




