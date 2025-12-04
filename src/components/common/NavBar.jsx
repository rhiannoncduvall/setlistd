// Navigation Bar Component
import { Link, useLocation } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import GoogleSignIn from './GoogleSignIn'
import { FaHome, FaUser, FaMusic, FaUserFriends } from 'react-icons/fa'

const NavBar = () => {
  const { user } = useAuth()
  const location = useLocation()

  if (!user) {
    return null // Don't show nav for unauthenticated users
  }

  const isActive = (path) => location.pathname === path

  return (
    <nav className="bg-backstage-gray bg-opacity-30 border-b border-backstage-gray mb-6">
      <div className="max-w-6xl mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          {/* Logo/Brand */}
          <Link
            to="/dashboard"
            className="flex items-center gap-2 text-electric-violet hover:text-opacity-80 transition-colors"
          >
            <FaMusic />
            <span className="text-xl font-display">Setlistd</span>
          </Link>

          {/* Navigation Links */}
          <div className="flex items-center gap-6">
            <Link
              to="/dashboard"
              className={`flex items-center gap-2 transition-colors ${
                isActive('/dashboard')
                  ? 'text-laser-green'
                  : 'text-backstage-gray hover:text-setlist-white'
              }`}
            >
              <FaHome />
              <span>Dashboard</span>
            </Link>
            <Link
              to="/profile"
              className={`flex items-center gap-2 transition-colors ${
                isActive('/profile')
                  ? 'text-laser-green'
                  : 'text-backstage-gray hover:text-setlist-white'
              }`}
            >
              <FaUser />
              <span>Profile</span>
            </Link>
            <Link
              to="/friends"
              className={`flex items-center gap-2 transition-colors ${
                isActive('/friends')
                  ? 'text-laser-green'
                  : 'text-backstage-gray hover:text-setlist-white'
              }`}
            >
              <FaUserFriends />
              <span>Friends</span>
            </Link>
            <div className="ml-4">
              <GoogleSignIn />
            </div>
          </div>
        </div>
      </div>
    </nav>
  )
}

export default NavBar

