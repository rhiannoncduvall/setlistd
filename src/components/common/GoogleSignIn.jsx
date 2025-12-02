// Google Sign-In Button Component
import { useState } from 'react'
import { signInWithGoogle, signOutUser } from '../../services/auth'
import { useAuth } from '../../context/AuthContext'
import { FaGoogle } from 'react-icons/fa'

const GoogleSignIn = ({ onSignIn, onSignOut }) => {
  const { user, loading } = useAuth()
  const [signingIn, setSigningIn] = useState(false)
  const [error, setError] = useState(null)

  const handleSignIn = async () => {
    setSigningIn(true)
    setError(null)
    
    const { user, error } = await signInWithGoogle()
    
    if (error) {
      setError(error)
      setSigningIn(false)
    } else if (user) {
      setSigningIn(false)
      if (onSignIn) onSignIn(user)
    }
  }

  const handleSignOut = async () => {
    setError(null)
    const { error } = await signOutUser()
    
    if (error) {
      setError(error)
    } else {
      if (onSignOut) onSignOut()
    }
  }

  if (loading) {
    return (
      <button
        disabled
        className="px-6 py-3 bg-backstage-gray text-setlist-white rounded-lg cursor-not-allowed opacity-50"
      >
        Loading...
      </button>
    )
  }

  if (user) {
    return (
      <div className="flex flex-col items-center gap-2">
        <div className="flex items-center gap-3">
          {user.photoURL && (
            <img
              src={user.photoURL}
              alt={user.displayName || 'User'}
              className="w-10 h-10 rounded-full"
            />
          )}
          <span className="text-setlist-white">
            {user.displayName || user.email}
          </span>
        </div>
        <button
          onClick={handleSignOut}
          className="px-6 py-3 bg-backstage-gray hover:bg-opacity-80 text-setlist-white rounded-lg transition-colors"
        >
          Sign Out
        </button>
        {error && (
          <p className="text-red-500 text-sm mt-2">{error}</p>
        )}
      </div>
    )
  }

  return (
    <div className="flex flex-col items-center gap-2">
      <button
        onClick={handleSignIn}
        disabled={signingIn}
        className="px-6 py-3 bg-electric-violet hover:bg-opacity-90 text-setlist-white rounded-lg font-medium transition-all flex items-center gap-2 shadow-lg shadow-electric-violet/50 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        <FaGoogle className="w-5 h-5" />
        {signingIn ? 'Signing in...' : 'Sign in with Google'}
      </button>
      {error && (
        <p className="text-red-500 text-sm mt-2">{error}</p>
      )}
    </div>
  )
}

export default GoogleSignIn

