// Dashboard Page (Protected)
import { useState, useEffect } from 'react'
import { useAuth } from '../context/AuthContext'
import GoogleSignIn from '../components/common/GoogleSignIn'
import SearchBar from '../components/common/SearchBar'
import ConcertCard from '../components/concert/ConcertCard'
import { searchSetlists, getRecentSetlists } from '../services/setlistAPI'

const Dashboard = () => {
  const { user, userProfile } = useAuth()
  const [searchResults, setSearchResults] = useState([])
  const [recentSetlists, setRecentSetlists] = useState([])
  const [isSearching, setIsSearching] = useState(false)
  const [isLoadingRecent, setIsLoadingRecent] = useState(true)
  const [error, setError] = useState(null)
  const [hasSearched, setHasSearched] = useState(false)

  // Load recent setlists on mount
  useEffect(() => {
    const loadRecentSetlists = async () => {
      setIsLoadingRecent(true)
      setError(null)
      try {
        const data = await getRecentSetlists(1)
        if (data.setlist && Array.isArray(data.setlist)) {
          setRecentSetlists(data.setlist.slice(0, 10)) // Show first 10
        }
      } catch (err) {
        console.error('Error loading recent setlists:', err)
        setError('Failed to load recent concerts. Please try again.')
      } finally {
        setIsLoadingRecent(false)
      }
    }

    loadRecentSetlists()
  }, [])

  const handleSearch = async (searchTerm) => {
    if (!searchTerm || searchTerm.trim() === '') {
      setSearchResults([])
      setHasSearched(false)
      return
    }

    setIsSearching(true)
    setError(null)
    setHasSearched(true)

    try {
      const data = await searchSetlists(searchTerm, 1)
      if (data.setlist && Array.isArray(data.setlist)) {
        setSearchResults(data.setlist)
      } else {
        setSearchResults([])
      }
    } catch (err) {
      console.error('Error searching setlists:', err)
      setError('Failed to search concerts. Please check your API key and try again.')
      setSearchResults([])
    } finally {
      setIsSearching(false)
    }
  }

  const handleClearSearch = () => {
    setSearchResults([])
    setHasSearched(false)
    setError(null)
    // Optionally clear the search input by resetting the SearchBar
    // This will be handled by the SearchBar component if we pass a key or reset prop
  }

  const displaySetlists = hasSearched ? searchResults : recentSetlists
  const showEmptyState = !isLoadingRecent && !isSearching && displaySetlists.length === 0

  return (
    <div className="min-h-screen bg-stage-black p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8 gap-4">
          <div>
            <h1 className="text-4xl font-display text-electric-violet mb-2">
              Dashboard
            </h1>
            <p className="text-backstage-gray">
              Welcome back, {userProfile?.display_name || user?.displayName || 'User'}!
            </p>
          </div>
          <GoogleSignIn />
        </div>

        {/* Search Bar */}
        <div className="mb-8">
          <div className="flex flex-col items-center gap-3">
            <SearchBar
              key={hasSearched ? 'search-active' : 'search-inactive'}
              onSearch={handleSearch}
              isLoading={isSearching}
              placeholder="Search for artists or concerts..."
            />
            {hasSearched && (
              <button
                onClick={handleClearSearch}
                className="text-backstage-gray hover:text-setlist-white transition-colors text-sm underline"
              >
                Clear search
              </button>
            )}
          </div>
        </div>

        {/* Error Message */}
        {error && (
          <div className="mb-6 p-4 bg-red-500 bg-opacity-20 border border-red-500 rounded-lg text-red-400">
            {error}
          </div>
        )}

        {/* Loading State */}
        {(isLoadingRecent || isSearching) && (
          <div className="flex justify-center items-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-electric-violet"></div>
          </div>
        )}

        {/* Results */}
        {!isLoadingRecent && !isSearching && (
          <>
            {hasSearched && (
              <div className="mb-6 flex items-center justify-between">
                <h2 className="text-2xl font-display text-setlist-white">
                  Search Results
                  {searchResults.length > 0 && (
                    <span className="text-backstage-gray text-lg ml-2">
                      ({searchResults.length} {searchResults.length === 1 ? 'result' : 'results'})
                    </span>
                  )}
                </h2>
              </div>
            )}

            {!hasSearched && recentSetlists.length > 0 && (
              <div className="mb-6">
                <h2 className="text-2xl font-display text-setlist-white mb-4">
                  Recent Concerts
                </h2>
              </div>
            )}

            {/* Concert Cards Grid */}
            {displaySetlists.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {displaySetlists.map((setlist) => (
                  <ConcertCard key={setlist.id} setlist={setlist} />
                ))}
              </div>
            ) : (
              showEmptyState && (
                <div className="text-center py-12">
                  <p className="text-backstage-gray text-lg mb-4">
                    {hasSearched
                      ? 'No concerts found. Try a different search term.'
                      : 'No recent concerts available.'}
                  </p>
                </div>
              )
            )}
          </>
        )}
      </div>
    </div>
  )
}

export default Dashboard
