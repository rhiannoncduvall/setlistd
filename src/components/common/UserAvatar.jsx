// User Avatar Component with fallback to default
import { getAvatarUrl } from '../../utils/avatar'

const UserAvatar = ({ 
  photoUrl, 
  displayName, 
  size = 40, 
  className = '' 
}) => {
  const avatarUrl = getAvatarUrl(photoUrl, displayName, size)
  const initials = displayName
    ?.split(' ')
    .map(n => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2) || 'U'

  return (
    <img
      src={avatarUrl}
      alt={displayName || 'User'}
      className={`rounded-full ${className}`}
      style={{ width: `${size}px`, height: `${size}px` }}
      onError={(e) => {
        // Fallback to a simple colored circle with initials if image fails to load
        e.target.style.display = 'none'
        const fallback = document.createElement('div')
        fallback.className = `rounded-full flex items-center justify-center text-white font-bold ${className}`
        fallback.style.width = `${size}px`
        fallback.style.height = `${size}px`
        fallback.style.backgroundColor = '#C934E3' // electric-violet
        fallback.style.fontSize = `${size * 0.4}px`
        fallback.textContent = initials
        e.target.parentNode.appendChild(fallback)
      }}
    />
  )
}

export default UserAvatar

