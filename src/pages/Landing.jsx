// Landing Page
import { Link } from 'react-router-dom'
import GoogleSignIn from '../components/common/GoogleSignIn'
import { useAuth } from '../context/AuthContext'

const Landing = () => {
  const { user } = useAuth()

  return (
    <div className="min-h-screen bg-stage-black flex flex-col items-center justify-center px-4">
      <div className="max-w-2xl w-full text-center">
        <h1 className="text-6xl md:text-7xl font-display text-electric-violet mb-4">
          Setlistd
        </h1>
        <p className="text-2xl md:text-3xl text-setlist-white mb-2">
          Letterboxd for concerts
        </p>
        <p className="text-lg text-backstage-gray mb-12">
          Track, rate, and share your concert experiences
        </p>

        {user ? (
          <div className="flex flex-col items-center gap-4">
            <p className="text-setlist-white mb-4">
              Welcome back, {user.displayName || user.email}!
            </p>
            <Link
              to="/dashboard"
              className="px-8 py-4 bg-electric-violet hover:bg-opacity-90 text-setlist-white rounded-lg font-medium transition-all shadow-lg shadow-electric-violet/50"
            >
              Go to Dashboard
            </Link>
            <GoogleSignIn />
          </div>
        ) : (
          <div className="flex flex-col items-center gap-4">
            <GoogleSignIn />
            <p className="text-backstage-gray text-sm mt-4">
              Sign in to start tracking your concerts
            </p>
          </div>
        )}
      </div>
    </div>
  )
}

export default Landing

