// Review Form Component
import { useState } from 'react'

const ReviewForm = ({ review = '', onReviewChange, maxLength = 2000, disabled = false }) => {
  const [charCount, setCharCount] = useState(review.length)

  const handleChange = (e) => {
    const value = e.target.value
    if (value.length <= maxLength) {
      setCharCount(value.length)
      if (onReviewChange) {
        onReviewChange(value)
      }
    }
  }

  return (
    <div className="w-full">
      <label htmlFor="review" className="block text-setlist-white mb-2">
        Review
      </label>
      <textarea
        id="review"
        value={review}
        onChange={handleChange}
        disabled={disabled}
        rows={6}
        placeholder="Share your thoughts about this concert..."
        className="w-full px-4 py-3 bg-backstage-gray bg-opacity-30 border border-backstage-gray rounded-lg text-setlist-white placeholder-backstage-gray focus:outline-none focus:border-electric-violet focus:ring-2 focus:ring-electric-violet focus:ring-opacity-50 disabled:opacity-50 disabled:cursor-not-allowed resize-none"
      />
      <div className="flex justify-between items-center mt-2">
        <span className="text-backstage-gray text-sm">
          Optional - Share your experience, favorite moments, or thoughts about the performance
        </span>
        <span
          className={`text-sm ${
            charCount > maxLength * 0.9
              ? 'text-laser-green'
              : 'text-backstage-gray'
          }`}
        >
          {charCount} / {maxLength}
        </span>
      </div>
    </div>
  )
}

export default ReviewForm




