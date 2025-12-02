// Landing Page
import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import GoogleSignIn from '../components/common/GoogleSignIn'
import { useAuth } from '../context/AuthContext'

const Landing = () => {
  const { user, loading } = useAuth()
  const navigate = useNavigate()

  // Automatically redirect to dashboard if user is authenticated
  useEffect(() => {
    if (!loading && user) {
      navigate('/dashboard', { replace: true })
    }
  }, [user, loading, navigate])

  // Show loading state while checking auth
  if (loading) {
    return (
      <div className="min-h-screen bg-stage-black flex flex-col items-center justify-center px-4">
        <div className="text-setlist-white text-lg">Loading...</div>
      </div>
    )
  }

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

        <div className="flex flex-col items-center gap-4">
          <GoogleSignIn />
          <p className="text-backstage-gray text-sm mt-4">
            Sign in to start tracking your concerts
          </p>
        </div>
      </div>
    </div>
  )
}

export default Landing

