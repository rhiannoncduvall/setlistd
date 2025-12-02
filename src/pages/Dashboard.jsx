// Dashboard Page (Protected)
import { useAuth } from '../context/AuthContext'
import GoogleSignIn from '../components/common/GoogleSignIn'

const Dashboard = () => {
  const { user, userProfile } = useAuth()

  return (
    <div className="min-h-screen bg-stage-black p-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-4xl font-display text-electric-violet">
            Dashboard
          </h1>
          <GoogleSignIn />
        </div>

        <div className="bg-backstage-gray bg-opacity-20 rounded-lg p-6">
          <h2 className="text-2xl font-display text-setlist-white mb-4">
            Welcome, {userProfile?.display_name || user?.displayName || 'User'}!
          </h2>
          <p className="text-backstage-gray">
            Your concert dashboard is coming soon. Start by searching for concerts
            you've attended.
          </p>
        </div>
      </div>
    </div>
  )
}

export default Dashboard

